/**
 * FormDrawer Shared Types
 *
 * Type definitions for the generic FormDrawer system.
 * Used across FormDrawer, FormFieldGroup, useDrawerForm, and all form components.
 *
 * @module shared/components/FormDrawer
 */

import type { SectionKey } from "#src/features/pages/drill-hole-data/types/data-contracts.js";

// ============================================================================
// Drawer Mode
// ============================================================================

/** Whether the drawer is creating a new row or editing an existing one */
export type DrawerMode = "create" | "edit";

// ============================================================================
// FormDrawer Props
// ============================================================================

export interface FormDrawerProps {
	/** Whether the drawer is visible */
	open: boolean;
	/** Called when the drawer should close */
	onClose: () => void;
	/** Called when the user clicks Save */
	onSave: () => void;
	/** Drawer title — plain text, no icons */
	title: string;
	/** Whether the form has unsaved changes */
	isDirty: boolean;
	/** Whether the form passes all validation */
	isValid: boolean;
	/** Whether a save operation is in progress */
	isSaving?: boolean;
	/** Initial drawer width in pixels */
	initialSize?: number;
	/** Form content */
	children: React.ReactNode;
}

// ============================================================================
// FormFieldGroup Props
// ============================================================================

export interface FormFieldGroupProps {
	/** Group title — plain text, no icons */
	title: string;
	/** Number of columns for field layout (1, 2, or 3) */
	columns?: 1 | 2 | 3;
	/** Form.Item children */
	children: React.ReactNode;
}

// ============================================================================
// DrawerForm Props (passed to each section form)
// ============================================================================

export interface DrawerFormProps {
	/** Whether the drawer is open */
	open: boolean;
	/** Row data to edit (null for create mode) */
	rowData: Record<string, any> | null;
	/** Create or edit mode */
	mode: DrawerMode;
}

// ============================================================================
// useDrawerForm Options
// ============================================================================

export interface UseDrawerFormOptions<T extends Record<string, any>> {
	/** Section key for store operations */
	sectionKey: SectionKey;
	/** Name of the primary key field (e.g., "CoreRecoveryRunLogId") */
	idField: string;
	/** Zod schema for form validation (optional) */
	schema?: any;
	/** Factory function to create default values for new rows */
	defaultFactory?: () => Partial<T>;
}
