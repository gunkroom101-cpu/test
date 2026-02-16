/**
 * Cell Selection Helper
 *
 * Reusable utilities for AG Grid cell range and row selection operations.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/cell-selection-helper.ts
 * No changes needed - pure AG Grid utilities with no data layer dependencies.
 *
 * @module drill-hole-data/utils
 */

import type { GetContextMenuItemsParams } from "ag-grid-enterprise";
import type { AgGridReact } from "ag-grid-react";
import type { RefObject } from "react";

export interface SelectionBounds {
	startIndex: number;
	endIndex: number;
	rowCount: number;
}

/**
 * Extract selection bounds from cell range or clicked row
 */
export function getCellSelectionBounds<T>(
	params: GetContextMenuItemsParams<T>,
	gridRef: RefObject<AgGridReact<T> | null>,
): SelectionBounds {
	const cellRanges = gridRef.current?.api?.getCellRanges?.();

	if (cellRanges && cellRanges.length > 0) {
		const range = cellRanges[0];
		const startRow = range.startRow?.rowIndex ?? 0;
		const endRow = range.endRow?.rowIndex ?? startRow;
		const start = Math.min(startRow, endRow);
		const end = Math.max(startRow, endRow);
		return { startIndex: start, endIndex: end, rowCount: end - start + 1 };
	}

	const rowIndex = params.node?.rowIndex ?? 0;
	return { startIndex: rowIndex, endIndex: rowIndex, rowCount: 1 };
}

/**
 * Get row data objects in a range from the grid
 */
export function getRowsInRange<T>(
	gridRef: RefObject<AgGridReact<T> | null>,
	startIndex: number,
	endIndex: number,
): T[] {
	const api = gridRef.current?.api;
	if (!api) return [];

	const rows: T[] = [];
	for (let i = startIndex; i <= endIndex; i++) {
		const node = api.getDisplayedRowAtIndex(i);
		if (node?.data) {
			rows.push(node.data);
		}
	}
	return rows;
}

/**
 * Select rows in range programmatically
 */
export function selectRowsInRange<T>(
	gridRef: RefObject<AgGridReact<T> | null>,
	startIndex: number,
	endIndex: number,
): void {
	const api = gridRef.current?.api;
	if (!api) return;

	api.deselectAll();

	for (let i = startIndex; i <= endIndex; i++) {
		const node = api.getDisplayedRowAtIndex(i);
		if (node) {
			node.setSelected(true, false);
		}
	}
}

/**
 * Check if any rows in range match a predicate
 */
export function hasRowsMatching<T>(
	gridRef: RefObject<AgGridReact<T> | null>,
	startIndex: number,
	endIndex: number,
	predicate: (row: T) => boolean,
): boolean {
	const rows = getRowsInRange(gridRef, startIndex, endIndex);
	return rows.some(predicate);
}

/**
 * Get a human-readable label for row count
 */
export function getRowLabel(count: number): string {
	return count === 1 ? "Row" : `${count} Rows`;
}
