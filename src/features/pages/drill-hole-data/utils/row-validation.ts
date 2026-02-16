/**
 * Row Validation Utilities
 *
 * Provides row-level validation for grid sections using Zod schemas.
 * Generic row/grid validation functions that work with any Zod schema.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/row-validation.ts
 * - Removed dependency on Migrate types (#src/types/validation)
 * - Self-contained validation types
 * - Pure logic, no data layer dependencies
 *
 * @module drill-hole-data/utils
 */

import type { ZodIssue } from "zod";

// ============================================================================
// Type Definitions
// ============================================================================

export enum ValidationType {
	Database = "database",
	Save = "save",
	Business = "business",
}

export interface ValidationError {
	field: string;
	message: string;
	code: string;
	type: ValidationType;
	severity: "error" | "warning";
	blocking: boolean;
}

export interface RowValidationResult {
	isValid: boolean;
	errors: ValidationError[];
	validationStatus: 0 | 1 | 2;
	validationErrors: string | null;
}

export interface GridValidationResult<T> {
	rows: T[];
	hasErrors: boolean;
	errorCount: number;
	errorRowIndices: number[];
}

export interface CrossRowValidationContext {
	totalDepth?: number | null;
	depthTolerance?: number;
}

export interface CrossRowError {
	rowIndex: number;
	rowId: string;
	message: string;
	field: "DepthFrom" | "DepthTo";
	type: "gap" | "overlap" | "totalDepth";
}

// ============================================================================
// Zod → ValidationError Conversion
// ============================================================================

function zodIssuesToValidationErrors(issues: ZodIssue[]): ValidationError[] {
	return issues.map(issue => ({
		field: issue.path.join("."),
		message: issue.message,
		code: issue.code,
		type: ValidationType.Database,
		severity: "error" as const,
		blocking: true as const,
	}));
}

// ============================================================================
// Generic Row/Grid Validators
// ============================================================================

/**
 * Generic grid row validator for any Zod schema
 */
export function validateGridRow<T>(
	row: T,
	schema: { safeParse: (data: unknown) => { success: boolean; error?: { issues: ZodIssue[] } } },
): RowValidationResult {
	const result = schema.safeParse(row);

	if (result.success) {
		return { isValid: true, errors: [], validationStatus: 1, validationErrors: null };
	}

	const errors = zodIssuesToValidationErrors(result.error!.issues);
	return { isValid: false, errors, validationStatus: 2, validationErrors: JSON.stringify(errors) };
}

/**
 * Generic grid validator for any Zod schema
 */
export function validateGrid<T extends { ActiveInd?: boolean }>(
	rows: T[],
	schema: { safeParse: (data: unknown) => { success: boolean; error?: { issues: ZodIssue[] } } },
	isActiveRow: (row: T) => boolean = row => row.ActiveInd !== false,
): GridValidationResult<T> {
	let errorCount = 0;
	const errorRowIndices: number[] = [];

	const validatedRows = rows.map((row, index) => {
		if (!isActiveRow(row)) return row;

		const validation = validateGridRow(row, schema);

		if (!validation.isValid) {
			errorCount++;
			errorRowIndices.push(index);
		}

		return {
			...row,
			ValidationStatus: validation.validationStatus,
			ValidationErrors: validation.validationErrors,
		} as T;
	});

	return { rows: validatedRows, hasErrors: errorCount > 0, errorCount, errorRowIndices };
}

// ============================================================================
// Cross-Row Validation (Intervals, Gaps, Total Depth)
// ============================================================================

/**
 * Validates depth intervals for gaps, overlaps, and total depth
 * Works with any entity that has DepthFrom, DepthTo, and ActiveInd
 */
export function validateDepthIntervals<T extends {
	DepthFrom?: number;
	DepthTo?: number;
	ActiveInd?: boolean;
	[key: string]: any;
}>(
	rows: T[],
	idField: string,
	context: CrossRowValidationContext = {},
): { errors: CrossRowError[]; hasErrors: boolean } {
	const errors: CrossRowError[] = [];
	const tolerance = context.depthTolerance || 0.001;

	const activeRows = rows
		.filter(r => r.ActiveInd !== false && r[idField])
		.sort((a, b) => (a.DepthFrom || 0) - (b.DepthFrom || 0));

	if (activeRows.length === 0) {
		return { errors: [], hasErrors: false };
	}

	// Check gaps/overlaps
	for (let i = 0; i < activeRows.length - 1; i++) {
		const currentRow = activeRows[i];
		const nextRow = activeRows[i + 1];
		const currentDepthTo = currentRow.DepthTo || 0;
		const nextDepthFrom = nextRow.DepthFrom || 0;
		const diff = nextDepthFrom - currentDepthTo;

		if (Math.abs(diff) > tolerance) {
			errors.push({
				rowIndex: i + 1,
				rowId: nextRow[idField],
				message: diff > 0
					? `Gap: previous ends at ${currentDepthTo.toFixed(2)}m, this starts at ${nextDepthFrom.toFixed(2)}m`
					: `Overlap: previous ends at ${currentDepthTo.toFixed(2)}m, this starts at ${nextDepthFrom.toFixed(2)}m`,
				field: "DepthFrom",
				type: diff > 0 ? "gap" : "overlap",
			});
		}
	}

	// Check final depth
	if (context.totalDepth != null && context.totalDepth > 0) {
		const lastRow = activeRows[activeRows.length - 1];
		const lastDepthTo = lastRow.DepthTo || 0;
		const diff = lastDepthTo - context.totalDepth;

		if (Math.abs(diff) > tolerance) {
			errors.push({
				rowIndex: activeRows.length - 1,
				rowId: lastRow[idField],
				message: `Final depth ${lastDepthTo < context.totalDepth ? "doesn't reach" : "exceeds"} total depth: ${lastDepthTo.toFixed(2)}m vs ${context.totalDepth.toFixed(2)}m`,
				field: "DepthTo",
				type: "totalDepth",
			});
		}
	}

	return { errors, hasErrors: errors.length > 0 };
}

/**
 * Merge cross-row errors into row validation results
 */
export function mergeCrossRowErrors<T extends {
	ValidationStatus?: number;
	ValidationErrors?: string | null;
	[key: string]: any;
}>(
	rows: T[],
	crossRowErrors: CrossRowError[],
	idField: string,
): T[] {
	const errorMap = new Map<string, CrossRowError[]>();
	crossRowErrors.forEach(err => {
		const existing = errorMap.get(err.rowId) || [];
		existing.push(err);
		errorMap.set(err.rowId, existing);
	});

	return rows.map(row => {
		const crossErrors = errorMap.get(row[idField]) || [];
		if (crossErrors.length === 0) return row;

		let existingErrors: ValidationError[] = [];
		if (row.ValidationErrors) {
			try { existingErrors = JSON.parse(row.ValidationErrors); } catch { /* ignore */ }
		}

		const newErrors: ValidationError[] = crossErrors.map(err => ({
			field: err.field,
			message: err.message,
			code: `CROSS_ROW_${err.type.toUpperCase()}`,
			type: ValidationType.Save,
			severity: "warning" as const,
			blocking: false as const,
		}));

		const allErrors = [...existingErrors, ...newErrors];
		const validationStatus = row.ValidationStatus === 2 ? 2 : (newErrors.length > 0 ? 2 : row.ValidationStatus);

		return { ...row, ValidationStatus: validationStatus, ValidationErrors: JSON.stringify(allErrors) };
	});
}
