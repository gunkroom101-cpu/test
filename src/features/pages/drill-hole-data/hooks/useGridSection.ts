/**
 * useGridSection Hook
 *
 * Reusable hook for AG Grid sections that handles frozen immer store data.
 * Provides deep cloning, state management, and edit handlers for AG Grid.
 *
 * Migrated from Migrate/src/pages/drill-hole/hooks/useGridSection.ts
 * - Replaced useDrillHoleStore with useDrillHoleDataStore (ExistingCode)
 * - Uses ExistingCode's SectionKey enum
 *
 * @example
 * const { gridData, gridProps } = useGridSection(SectionKey.GeologyCombinedLog);
 *
 * <AgGridReact
 *   rowData={gridData}
 *   {...gridProps}
 *   {...otherProps}
 * />
 *
 * @module drill-hole-data/hooks
 */

import { useCallback, useEffect, useMemo, useRef } from "react";

import type { GridReadyEvent } from "ag-grid-enterprise";
import { SectionKey } from "../types/data-contracts";
import { useDrillHoleDataStore } from "../store";

export interface UseGridSectionOptions {
	/** Optional callback when data changes */
	onDataChange?: (data: any[]) => void;

	/** Default sort configuration */
	defaultSort?: {
		field: string;
		direction: "asc" | "desc";
	};
}

/**
 * DrillHole context interface for populating new rows
 */
export interface DrillHoleContext {
	/** Current DrillHole ID (drillPlanId in ExistingCode) */
	drillHoleId: string | null;
	/** Current Organization */
	organization: string;
}

/**
 * Get the ID field name for a section
 */
function getIdField(sectionKey: SectionKey): string {
	const idFieldMap: Record<string, string> = {
		[SectionKey.AllSamples]: "SampleId",
		[SectionKey.GeologyCombinedLog]: "GeologyCombinedLogId",
		[SectionKey.ShearLog]: "ShearLogId",
		[SectionKey.StructureLog]: "StructureLogId",
		[SectionKey.CoreRecoveryRunLog]: "CoreRecoveryRunLogId",
		[SectionKey.FractureCountLog]: "FractureCountLogId",
		[SectionKey.MagSusLog]: "MagSusLogId",
		[SectionKey.RockMechanicLog]: "RockMechanicLogId",
		[SectionKey.RockQualityDesignationLog]: "RockQualityDesignationLogId",
		[SectionKey.SpecificGravityPtLog]: "SpecificGravityPtLogId",
		[SectionKey.Survey]: "SurveyLogId",
	};
	return idFieldMap[sectionKey] || "id";
}

export function useGridSection<T = any>(
	sectionKey: SectionKey,
	options: UseGridSectionOptions = {},
) {
	const section = useDrillHoleDataStore(state => (state.sections as any)[sectionKey]);
	const sectionData = useDrillHoleDataStore(state => (state.sections as any)[sectionKey]?.data);
	const updateSectionData = useDrillHoleDataStore(state => state.updateSectionData);

	/**
	 * Optimized deep clone using native structuredClone
	 */
	const deepClone = useCallback(<TData>(data: TData): TData => {
		if (typeof structuredClone !== "undefined") {
			return structuredClone(data);
		}
		if (Array.isArray(data)) {
			return data.map(item => ({ ...item })) as TData;
		}
		return { ...data } as TData;
	}, []);

	/**
	 * Memoize cloned data - only clone when sectionData changes
	 */
	const gridData = useMemo(() => {
		const data = Array.isArray(sectionData) ? sectionData : [];
		console.log(`🔵 [useGridSection] Cloning grid data for ${sectionKey}`, {
			rowCount: data.length,
			isDirty: section?.isDirty,
		});
		return deepClone(data) as T[];
	}, [sectionData, sectionKey, deepClone, section?.isDirty]);

	const isUserEditingRef = useRef(false);

	useEffect(() => {
		if (!section?.isDirty) {
			isUserEditingRef.current = false;
		}
	}, [section?.isDirty, sectionKey]);

	// Handle cell edit requests (required for readOnlyEdit mode)
	const onCellEditRequest = useCallback(async (event: any) => {
		console.log(`✏️ [useGridSection:${sectionKey}] Cell edit request`, {
			field: event.colDef.field,
			oldValue: event.oldValue,
			newValue: event.newValue,
			rowIndex: event.rowIndex,
		});

		isUserEditingRef.current = true;

		const updatedData = gridData.map((row: T, idx: number) => {
			if (idx === event.rowIndex) {
				return { ...row, [event.colDef.field]: event.newValue };
			}
			return row;
		});

		updateSectionData<T[]>(sectionKey, updatedData);

		// Mark specific row as dirty via store
		const editedRow = updatedData[event.rowIndex];
		if (editedRow) {
			const idField = getIdField(sectionKey);
			const rowId = (editedRow as any)[idField];
			if (rowId) {
				const store = useDrillHoleDataStore.getState();
				if (store.updateRow) {
					// Mark row as updated in store metadata
					store.updateRow(sectionKey, String(rowId), { [event.colDef.field]: event.newValue });
				}
			}
		}

		options.onDataChange?.(updatedData);
	}, [gridData, updateSectionData, sectionKey, options]);

	// Manual update for add/delete operations
	const updateGridData = useCallback((newData: T[] | ((prev: T[]) => T[])) => {
		isUserEditingRef.current = true;
		const updatedData = typeof newData === "function" ? newData(gridData) : newData;
		updateSectionData<T[]>(sectionKey, updatedData);
		options.onDataChange?.(updatedData);
	}, [gridData, updateSectionData, sectionKey, options]);

	// Get DrillHole context for populating new rows
	const getDrillHoleContext = useCallback((): DrillHoleContext => {
		const state = useDrillHoleDataStore.getState();
		return {
			drillHoleId: state.drillPlanId,
			organization: state.vwCollar?.Organization || "",
		};
	}, []);

	// Handle grid ready with optional default sort
	const onGridReady = useCallback((params: GridReadyEvent) => {
		if (options.defaultSort) {
			params.api.applyColumnState({
				state: [{
					colId: options.defaultSort.field,
					sort: options.defaultSort.direction,
				}],
				defaultState: { sort: null },
			});
		}
	}, [options.defaultSort]);

	return {
		gridData,
		section,
		gridProps: {
			readOnlyEdit: true,
			onCellEditRequest,
			onGridReady,
			selectionColumnDef: {
				width: 20,
				suppressMovable: true,
				resizable: false,
			},
		},
		updateGridData,
		deepClone,
		getDrillHoleContext,
	};
}
