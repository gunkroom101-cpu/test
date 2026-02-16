/**
 * usePinnedBottomRow Hook
 *
 * Implements the "new row" pattern using AG Grid's pinnedBottomRowData.
 * Pure AG Grid hook - no data layer dependencies.
 *
 * Migrated from Migrate/src/pages/drill-hole/hooks/usePinnedBottomRow.ts
 * - Import path updated for useGridSection
 *
 * @module drill-hole-data/hooks
 */

import { useCallback, useMemo, useState } from "react";
import type { CellValueChangedEvent } from "ag-grid-enterprise";
import type { DrillHoleContext } from "./useGridSection";

export interface UsePinnedBottomRowOptions<T> {
	createEmptyRow: (depthFrom: number, context: DrillHoleContext) => T;
	depthToField?: keyof T;
	depthFromField?: keyof T;
	idField: keyof T;
	getDrillHoleContext: () => DrillHoleContext;
	onRowAdded?: (row: T) => void;
	shouldAddRow?: (updatedRow: T) => boolean;
}

export interface UsePinnedBottomRowReturn<T> {
	pinnedBottomRowData: T[];
	onPinnedCellValueChanged: (event: CellValueChangedEvent<T>) => void;
	onPinnedCellEditRequest: (event: any) => void;
	resetPinnedRow: () => void;
	isPinnedRow: (params: { rowPinned?: string | null }) => boolean;
}

export function usePinnedBottomRow<T>(
	rowData: T[],
	addRow: (row: T) => void,
	options: UsePinnedBottomRowOptions<T>,
): UsePinnedBottomRowReturn<T> {
	const {
		createEmptyRow,
		depthToField = "DepthTo" as keyof T,
		depthFromField = "DepthFrom" as keyof T,
		idField,
		getDrillHoleContext,
		onRowAdded,
		shouldAddRow,
	} = options;

	const [pinnedRowData, setPinnedRowData] = useState<Partial<T>>({});

	const pinnedBottomRowData = useMemo(() => {
		const lastRow = rowData[rowData.length - 1];
		const lastDepthTo = lastRow ? (lastRow[depthToField] as number) : 0;
		const calculatedDepthFrom = typeof lastDepthTo === "number" ? lastDepthTo : 0;

		const context = getDrillHoleContext();
		const emptyRow = createEmptyRow(calculatedDepthFrom, context);

		const pinnedRow = {
			...emptyRow,
			...pinnedRowData,
			[depthFromField]: calculatedDepthFrom,
			isPlaceholder: true,
		} as T;

		return [pinnedRow];
	}, [rowData, depthToField, depthFromField, createEmptyRow, getDrillHoleContext, pinnedRowData]);

	const resetPinnedRow = useCallback(() => setPinnedRowData({}), []);

	const checkShouldAddRow = useCallback(
		(updatedRow: T): boolean => {
			if (shouldAddRow) return shouldAddRow(updatedRow);
			const depthTo = updatedRow[depthToField];
			return depthTo != null && (depthTo as number) > 0;
		},
		[depthToField, shouldAddRow],
	);

	const onPinnedCellValueChanged = useCallback(
		(event: CellValueChangedEvent<T>) => {
			if (event.rowPinned !== "bottom") return;
			const updatedRow = event.data;
			if (!updatedRow) return;

			setPinnedRowData(prev => ({ ...prev, [event.column.getColId()]: event.newValue }));

			if (checkShouldAddRow(updatedRow)) {
				const realRow = { ...updatedRow, [idField]: crypto.randomUUID(), isPlaceholder: undefined } as T;
				addRow(realRow);
				resetPinnedRow();
				onRowAdded?.(realRow);
			}
		},
		[idField, addRow, resetPinnedRow, onRowAdded, checkShouldAddRow],
	);

	const onPinnedCellEditRequest = useCallback(
		(event: any) => {
			if (event.rowPinned !== "bottom") return;

			setPinnedRowData(prev => ({ ...prev, [event.colDef.field]: event.newValue }));

			const currentPinnedRow = pinnedBottomRowData[0];
			const updatedRow = { ...currentPinnedRow, [event.colDef.field]: event.newValue } as T;

			if (checkShouldAddRow(updatedRow)) {
				const realRow = { ...updatedRow, [idField]: crypto.randomUUID(), isPlaceholder: undefined } as T;
				addRow(realRow);
				resetPinnedRow();
				onRowAdded?.(realRow);
			}
		},
		[pinnedBottomRowData, idField, addRow, resetPinnedRow, onRowAdded, checkShouldAddRow],
	);

	const isPinnedRow = useCallback((params: { rowPinned?: string | null }) => params.rowPinned === "bottom", []);

	return { pinnedBottomRowData, onPinnedCellValueChanged, onPinnedCellEditRequest, resetPinnedRow, isPinnedRow };
}
