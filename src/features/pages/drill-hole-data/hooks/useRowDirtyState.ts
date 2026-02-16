/**
 * useRowDirtyState Hook
 *
 * Tracks and visualizes dirty rows (rows with unsaved changes).
 * Integrates with drill-hole-data store's row metadata tracking.
 *
 * Migrated from Migrate/src/pages/drill-hole/hooks/useRowDirtyState.ts
 * - Replaced useDrillHoleStore with useDrillHoleDataStore
 *
 * @module drill-hole-data/hooks
 */

import { useCallback, useMemo } from "react";
import type { RowClassParams } from "ag-grid-enterprise";
import { SectionKey } from "../types/data-contracts";
import { useDrillHoleDataStore } from "../store";

const EMPTY_ARRAY: string[] = [];

/**
 * Hook for tracking and styling dirty rows
 */
export function useRowDirtyState<T>(
	sectionKey: SectionKey,
	getRowId: (row: T) => string | undefined,
) {
	// Get row metadata from store
	const rowMetadata = useDrillHoleDataStore(
		useCallback(
			(state) => {
				const section = (state.sections as any)[sectionKey];
				return section?.rowMetadata || {};
			},
			[sectionKey],
		),
	);

	// Check if a specific row is dirty
	const isDirtyRow = useCallback(
		(row: T | null | undefined): boolean => {
			if (!row) return false;
			const rowId = getRowId(row);
			if (!rowId) return false;
			return rowMetadata[rowId]?.isDirty === true;
		},
		[getRowId, rowMetadata],
	);

	// Get CSS class for dirty row styling
	const getRowClass = useCallback(
		(row: T | null | undefined): string => {
			return isDirtyRow(row) ? "row-dirty" : "";
		},
		[isDirtyRow],
	);

	return {
		isDirtyRow,
		getRowClass,
		rowMetadata,
	};
}

/**
 * Combined row class rules for AG Grid
 * Merges dirty, deleted, and custom row class rules
 */
export interface CombinedRowClassRulesOptions<T> {
	isDirtyRow: (row: T | null | undefined) => boolean;
	isDeletedRow?: (row: T) => boolean;
	customRules?: Record<string, (params: RowClassParams<T>) => boolean>;
}

export function useCombinedRowClassRules<T>(
	options: CombinedRowClassRulesOptions<T>,
) {
	const { isDirtyRow, isDeletedRow, customRules } = options;

	return useMemo(() => {
		const rules: Record<string, (params: RowClassParams<T>) => boolean> = {
			"row-dirty bg-blue-50 border-l-4 border-blue-500": (params) => isDirtyRow(params.data ?? null),
		};

		if (isDeletedRow) {
			rules["row-deleted opacity-50 line-through"] = (params) => params.data ? isDeletedRow(params.data) : false;
		}

		if (customRules) {
			Object.assign(rules, customRules);
		}

		return rules;
	}, [isDirtyRow, isDeletedRow, customRules]);
}
