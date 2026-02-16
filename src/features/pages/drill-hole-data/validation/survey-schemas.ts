/**
 * Survey Validation Schemas
 *
 * Two-tier validation following the drill-hole-data pattern:
 *
 * - **Tier 1 (Database)**: Blocking — prevents saves entirely
 * - **Tier 2 (Save)**:     Warnings — allows save but surfaces issues
 *
 * Additionally provides a collision-level validation check for
 * workflow transitions (submit / approve).
 *
 * @module drill-hole-data/validation/survey-schemas
 */

import type { Survey, SurveyLog } from "../types/data-contracts";
import type { DatabaseValidationError, SaveValidationError } from "../types/data-contracts";
import { detectCollisions, hasUnresolvedCollisions } from "../utils/collision-detector";

// ============================================================================
// Database Validation (Tier 1 — BLOCKS saves)
// ============================================================================

/**
 * Validate a single SurveyLog against database constraints.
 *
 * Rules:
 * - Depth: required, 0 ≤ value ≤ 3500
 * - Dip: optional, -90 ≤ value ≤ 90
 * - AzimuthUTM: optional, 0 ≤ value ≤ 360
 * - DownHoleSurveyMethod: required (non-empty)
 * - SurveyInstrument: required (non-empty)
 * - SurveyOperator: required (non-empty)
 */
export function validateSurveyLogDatabase(log: Partial<SurveyLog>): DatabaseValidationError[] {
	const errors: DatabaseValidationError[] = [];

	// --- Depth ---
	if (log.Depth === undefined || log.Depth === null) {
		errors.push({
			field: "Depth",
			message: "Depth is required",
			code: "SURVEY_DEPTH_REQUIRED",
			type: "Database",
			severity: "error",
			blocking: true,
		});
	} else {
		if (log.Depth < 0) {
			errors.push({
				field: "Depth",
				message: "Depth cannot be negative",
				code: "SURVEY_DEPTH_NEGATIVE",
				type: "Database",
				severity: "error",
				blocking: true,
			});
		}
		if (log.Depth > 3500) {
			errors.push({
				field: "Depth",
				message: "Depth exceeds maximum (3500m)",
				code: "SURVEY_DEPTH_EXCEEDS_MAX",
				type: "Database",
				severity: "error",
				blocking: true,
			});
		}
	}

	// --- Dip ---
	if (log.Dip !== undefined && log.Dip !== null) {
		if (log.Dip < -90 || log.Dip > 90) {
			errors.push({
				field: "Dip",
				message: "Dip must be between -90° and 90°",
				code: "SURVEY_DIP_OUT_OF_RANGE",
				type: "Database",
				severity: "error",
				blocking: true,
			});
		}
	}

	// --- AzimuthUTM ---
	if (log.AzimuthUTM !== undefined && log.AzimuthUTM !== null) {
		if (log.AzimuthUTM < 0 || log.AzimuthUTM > 360) {
			errors.push({
				field: "AzimuthUTM",
				message: "Azimuth (UTM) must be between 0° and 360°",
				code: "SURVEY_AZIMUTH_OUT_OF_RANGE",
				type: "Database",
				severity: "error",
				blocking: true,
			});
		}
	}

	// --- AzimuthMagnetic ---
	if (log.AzimuthMagnetic !== undefined && log.AzimuthMagnetic !== null) {
		if (log.AzimuthMagnetic < 0 || log.AzimuthMagnetic > 360) {
			errors.push({
				field: "AzimuthMagnetic",
				message: "Azimuth (Magnetic) must be between 0° and 360°",
				code: "SURVEY_AZIMUTH_MAG_OUT_OF_RANGE",
				type: "Database",
				severity: "error",
				blocking: true,
			});
		}
	}

	// --- Required lookup fields ---
	if (!log.DownHoleSurveyMethod) {
		errors.push({
			field: "DownHoleSurveyMethod",
			message: "Downhole survey method is required",
			code: "SURVEY_METHOD_REQUIRED",
			type: "Database",
			severity: "error",
			blocking: true,
		});
	}

	if (!log.SurveyInstrument) {
		errors.push({
			field: "SurveyInstrument",
			message: "Survey instrument is required",
			code: "SURVEY_INSTRUMENT_REQUIRED",
			type: "Database",
			severity: "error",
			blocking: true,
		});
	}

	if (!log.SurveyOperator) {
		errors.push({
			field: "SurveyOperator",
			message: "Survey operator is required",
			code: "SURVEY_OPERATOR_REQUIRED",
			type: "Database",
			severity: "error",
			blocking: true,
		});
	}

	return errors;
}

// ============================================================================
// Save Validation (Tier 2 — Warnings only)
// ============================================================================

/**
 * Validate a single SurveyLog against business-rule warnings.
 *
 * These do NOT block saves but surface issues to the geologist:
 * - Positive dip (upward drilling) is unusual
 * - Shallow dip (> -30°) warning
 * - Very shallow depth (< 5m)
 * - Azimuth provided without dip
 * - Near-vertical hole (dip close to -90°) with non-zero azimuth
 */
export function validateSurveyLogSave(log: Partial<SurveyLog>): SaveValidationError[] {
	const warnings: SaveValidationError[] = [];

	// Unusual dip angles
	if (log.Dip !== undefined && log.Dip !== null) {
		if (log.Dip > 0) {
			warnings.push({
				field: "Dip",
				message: "Positive dip (upward drilling) is unusual. Verify this is intentional.",
				code: "SURVEY_DIP_POSITIVE",
				type: "Save",
				severity: "warning",
				blocking: false,
			});
		} else if (log.Dip > -30) {
			warnings.push({
				field: "Dip",
				message: "Shallow dip (< 30°) may have poor target intersection.",
				code: "SURVEY_DIP_SHALLOW",
				type: "Save",
				severity: "warning",
				blocking: false,
			});
		}

		// Near-vertical with azimuth (azimuth is irrelevant when vertical)
		if (log.Dip <= -85 && log.AzimuthUTM !== undefined && log.AzimuthUTM !== 0) {
			warnings.push({
				field: "AzimuthUTM",
				message: "Near-vertical hole — azimuth may be unreliable at this dip.",
				code: "SURVEY_AZIMUTH_NEAR_VERTICAL",
				type: "Save",
				severity: "warning",
				blocking: false,
			});
		}
	}

	// Very shallow depth
	if (log.Depth !== undefined && log.Depth < 5) {
		warnings.push({
			field: "Depth",
			message: "Survey depth < 5m is unusually shallow. Check if correct.",
			code: "SURVEY_DEPTH_SHALLOW",
			type: "Save",
			severity: "warning",
			blocking: false,
		});
	}

	// Azimuth without dip
	if (
		(log.AzimuthUTM !== undefined && log.AzimuthUTM !== null) &&
		(log.Dip === undefined || log.Dip === null)
	) {
		warnings.push({
			field: "Dip",
			message: "Azimuth provided without dip angle. Both are typically required.",
			code: "SURVEY_AZIMUTH_WITHOUT_DIP",
			type: "Save",
			severity: "warning",
			blocking: false,
		});
	}

	return warnings;
}

// ============================================================================
// Collision Validation (Pre-Submit / Pre-Approve)
// ============================================================================

/**
 * Validate that no unresolved collisions exist.
 * Should be called before workflow transitions (submit, approve).
 *
 * @param surveys - All Survey entities for the collar
 * @returns Object with validity flag and error messages
 */
export function validateNoCollisions(
	surveys: Survey[],
): { valid: boolean; errors: string[] } {
	const collisions = detectCollisions(surveys);

	if (!hasUnresolvedCollisions(collisions)) {
		return { valid: true, errors: [] };
	}

	const unresolvedDepths = Object.values(collisions)
		.filter((c) => !c.isResolved)
		.map((c) => `${c.depth}m`);

	return {
		valid: false,
		errors: [
			`Unresolved survey collisions at depths: ${unresolvedDepths.join(", ")}`,
			"Please resolve all collisions before submitting.",
		],
	};
}

// ============================================================================
// Factory Functions (for section-config)
// ============================================================================

/**
 * Create a database validator function compatible with the section-config pattern.
 * Returns a function that takes a SurveyLog and returns DatabaseValidationError[].
 */
export function createSurveyLogDatabaseValidator() {
	return (log: any): DatabaseValidationError[] => validateSurveyLogDatabase(log);
}

/**
 * Create a save validator function compatible with the section-config pattern.
 * Returns a function that takes a SurveyLog and returns SaveValidationError[].
 */
export function createSurveyLogSaveValidator() {
	return (log: any): SaveValidationError[] => validateSurveyLogSave(log);
}

// ============================================================================
// Survey-Level Factory Functions (for section-config with nested data)
// ============================================================================

/**
 * Create a database validator that operates on a **Survey** object.
 *
 * The Survey section stores `Survey[]` — each item is a `Survey` with
 * nested `surveyLogs: SurveyLog[]`. This validator unwraps the nested
 * structure and aggregates all SurveyLog-level database errors.
 *
 * Used by `section-config.ts` because `createArraySectionStore().validate()`
 * iterates `this.data` (which is `Survey[]`) and calls
 * `config.validators.database(row)` where `row` is a `Survey`.
 */
export function createSurveyDatabaseValidator() {
	return (survey: any): DatabaseValidationError[] => {
		const errors: DatabaseValidationError[] = [];
		const logs: any[] = survey?.surveyLogs ?? [];

		logs.forEach((log: any, index: number) => {
			const logErrors = validateSurveyLogDatabase(log);
			// Tag each error with the log index for traceability
			logErrors.forEach((err) => {
				errors.push({
					...err,
					field: `surveyLogs[${index}].${err.field}`,
				});
			});
		});

		return errors;
	};
}

/**
 * Create a save (warning) validator that operates on a **Survey** object.
 *
 * Same unwrapping pattern as `createSurveyDatabaseValidator` but for
 * Tier 2 non-blocking warnings.
 */
export function createSurveySaveValidator() {
	return (survey: any): SaveValidationError[] => {
		const warnings: SaveValidationError[] = [];
		const logs: any[] = survey?.surveyLogs ?? [];

		logs.forEach((log: any, index: number) => {
			const logWarnings = validateSurveyLogSave(log);
			logWarnings.forEach((warn) => {
				warnings.push({
					...warn,
					field: `surveyLogs[${index}].${warn.field}`,
				});
			});
		});

		return warnings;
	};
}

/**
 * Create empty SurveyLog data for new row creation.
 */
export function createEmptySurveyLogData(): Partial<SurveyLog> {
	return {
		Depth: 0,
		ActiveInd: true,
		DownHoleSurveyMethod: "",
		DataSource: "Manual",
		SurveyInstrument: "",
		SurveyOperator: "",
		SurveyCompany: "",
		Grid: "",
		Organization: "",
		LoggingEventId: "",
	};
}

/**
 * Create empty Survey data for new survey creation.
 */
export function createEmptySurveyData(): Partial<Survey> {
	return {
		ActiveInd: true,
		Organization: "",
		SurveyNm: "",
		surveyLogs: [],
	};
}
