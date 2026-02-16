/**
 * useDrawerForm Hook
 *
 * Bridges the Zustand store drawer state with React Hook Form.
 * Provides form control, dirty tracking, validation helpers,
 * and save/cancel actions for any section's drawer form.
 *
 * Follows the RigSetupFormView pattern:
 * - Golden dirty border (#f1ba05)
 * - AntD status="error" / "warning" on controls
 * - Controller + Form.Item integration
 *
 * @module shared/components/FormDrawer
 */

import { useCallback, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { message } from "antd";

import { useDrillHoleDataStore } from "#src/features/pages/drill-hole-data/store/index.js";
import type { UseDrawerFormOptions, DrawerMode } from "./FormDrawer.types";

// ============================================================================
// Constants
// ============================================================================

/** Golden border for dirty (modified) fields */
const DIRTY_BORDER = "2px solid #f1ba05";

// ============================================================================
// Hook
// ============================================================================

export function useDrawerForm<T extends Record<string, any>>(
	options: UseDrawerFormOptions<T>,
) {
	const { sectionKey, idField, schema, defaultFactory } = options;

	// ========================================================================
	// Store State
	// ========================================================================

	const isOpen = useDrillHoleDataStore((state) => state.isDrawerOpen);
	const selectedRow = useDrillHoleDataStore((state) => state.selectedRow);
	const selectedSection = useDrillHoleDataStore((state) => state.selectedSection);
	const drawerMode = useDrillHoleDataStore((state) => (state as any).drawerMode ?? "edit") as DrawerMode;
	const closeDrawer = useDrillHoleDataStore((state) => state.closeDrawer);
	const updateRow = useDrillHoleDataStore((state) => state.updateRow);
	const addRow = useDrillHoleDataStore((state) => state.addRow);

	// Only active when this section's drawer is open
	const isActive = isOpen && selectedSection === sectionKey;

	// ========================================================================
	// Default Values
	// ========================================================================

	const defaultValues = useMemo(() => {
		if (drawerMode === "create" && defaultFactory) {
			return defaultFactory() as T;
		}
		return (selectedRow || {}) as T;
	}, [selectedRow, drawerMode, defaultFactory]);

	// ========================================================================
	// React Hook Form
	// ========================================================================

	const resolverOption = schema ? { resolver: zodResolver(schema) } : {};

	const {
		control,
		formState: { errors, dirtyFields, isDirty, isValid },
		handleSubmit,
		reset,
		getValues,
		setValue,
		watch,
	} = useForm<T>({
		defaultValues: defaultValues as any,
		mode: "onChange",
		...resolverOption,
	});

	// Reset form when row data changes (new drawer open)
	useEffect(() => {
		if (isActive && selectedRow) {
			reset(selectedRow as T);
		} else if (isActive && drawerMode === "create" && defaultFactory) {
			reset(defaultFactory() as T);
		}
	}, [isActive, selectedRow, drawerMode, defaultFactory, reset]);

	// ========================================================================
	// Dirty Fields Set (for fast lookups)
	// ========================================================================

	const dirtyFieldsSet = useMemo(() => {
		const set = new Set<string>();
		const walk = (obj: any, prefix = "") => {
			Object.keys(obj || {}).forEach((key) => {
				const fullKey = prefix ? `${prefix}.${key}` : key;
				if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
					walk(obj[key], fullKey);
				} else {
					set.add(fullKey);
				}
			});
		};
		walk(dirtyFields);
		return set;
	}, [dirtyFields]);

	// ========================================================================
	// Helper Functions (match RigSetupFormView pattern)
	// ========================================================================

	/** Check if a field has been modified */
	const isFieldDirty = useCallback(
		(name: string): boolean => dirtyFieldsSet.has(name),
		[dirtyFieldsSet],
	);

	/** Check if a field has a validation error */
	const hasError = useCallback(
		(name: string): boolean => !!(errors as any)[name],
		[errors],
	);

	/** Get the error message for a field */
	const getError = useCallback(
		(name: string): string | undefined => (errors as any)[name]?.message,
		[errors],
	);

	/**
	 * Get style props for a Form.Item wrapper.
	 * Dirty fields get a golden border.
	 */
	const fieldItemStyle = useCallback(
		(name: string): React.CSSProperties => {
			if (!isFieldDirty(name)) return {};
			return {
				border: DIRTY_BORDER,
				padding: "8px",
				borderRadius: "4px",
			};
		},
		[isFieldDirty],
	);

	/**
	 * Get AntD input status for a control.
	 * Error = red, dirty = warning/golden, otherwise undefined.
	 */
	const inputStatus = useCallback(
		(name: string): "error" | "warning" | undefined => {
			if (hasError(name)) return "error";
			if (isFieldDirty(name)) return "warning";
			return undefined;
		},
		[hasError, isFieldDirty],
	);

	// ========================================================================
	// Actions
	// ========================================================================

	/**
	 * Save the form data to the store.
	 *
	 * When a Zod schema is provided, validates required (DB-level) fields first.
	 * If validation fails, shows error message and keeps the drawer open.
	 * If no schema, saves directly (legacy behavior).
	 *
	 * Merges with the original row to preserve fields not registered as Controllers.
	 */
	const performSave = useCallback((formData: T) => {
		// Merge: original row fields first, then form overrides on top
		const mergedData = { ...(selectedRow || {}), ...formData };

		console.log("[useDrawerForm] 💾 Saving:", {
			sectionKey,
			mode: drawerMode,
			idField,
			rowId: (selectedRow as any)?.[idField],
			formFieldCount: Object.keys(formData).length,
			mergedFieldCount: Object.keys(mergedData).length,
		});

		if (drawerMode === "edit") {
			const rowId = (selectedRow as any)?.[idField] || (mergedData as any)[idField];
			if (rowId) {
				updateRow(sectionKey as any, String(rowId), mergedData);
			} else {
				console.warn("[useDrawerForm] Cannot save: no row ID found", { idField, sectionKey });
			}
		} else {
			addRow(sectionKey as any, mergedData);
		}
		closeDrawer();
	}, [drawerMode, selectedRow, idField, updateRow, addRow, sectionKey, closeDrawer]);

	const onSave = useCallback(() => {
		if (schema) {
			// When schema exists, use handleSubmit to trigger Zod validation.
			// If validation fails, react-hook-form will set errors and block the save.
			handleSubmit(
				// onValid: validation passed → save and close
				(validData) => {
					performSave(validData);
				},
				// onInvalid: validation failed → show error, keep drawer open
				(validationErrors) => {
					const errorCount = Object.keys(validationErrors).length;
					const firstError = Object.values(validationErrors)[0];
					const firstMessage = firstError?.message || "Validation failed";
					console.warn("[useDrawerForm] ❌ DB validation failed:", {
						sectionKey,
						errorCount,
						errors: Object.entries(validationErrors).map(([k, v]) => `${k}: ${(v as any)?.message}`),
					});
					message.error(`Cannot save: ${firstMessage} (${errorCount} error${errorCount > 1 ? "s" : ""})`);
				},
			)();
		} else {
			// No schema — save directly (legacy behavior)
			performSave(getValues());
		}
	}, [schema, handleSubmit, performSave, getValues, sectionKey]);

	/** Cancel editing and close the drawer */
	const onCancel = useCallback(() => {
		reset(defaultValues as any);
		closeDrawer();
	}, [reset, defaultValues, closeDrawer]);

	// ========================================================================
	// Return
	// ========================================================================

	return {
		// Form control
		control,
		errors,
		dirtyFields,
		isDirty,
		isValid,
		handleSubmit,
		getValues,
		setValue,
		watch,
		reset,

		// Drawer state
		isOpen: isActive,
		mode: drawerMode,

		// Actions
		onSave,
		onCancel,

		// Helpers
		isFieldDirty,
		hasError,
		getError,
		fieldItemStyle,
		inputStatus,
	};
}

export default useDrawerForm;
