/**
 * CollarCoordinateSurveyLogGrid
 *
 * Grid component for viewing/editing collar coordinate surveys.
 * - Displays array of historical survey readings
 * - Row click opens drawer for editing
 * - No "New Log" button (toolbar manages row creation)
 * - All save operations via toolbar Save button
 *
 * @module drill-hole-data/sections/grids
 */

import React, { useCallback, useMemo } from "react";

import type { CellValueChangedEvent } from "ag-grid-enterprise";
import type { CollarCoordinateSurveyLog } from "../../types/data-contracts";
import { DataGrid } from "../../components/DataGrid";
import { SectionKey } from "../../types/data-contracts";
import { getCollarCoordinateSurveyLogColumns } from "../../column-defs/collarCoordinateSurveyLogColumns";
import { useDrillHoleDataStore } from "../../store";

export const CollarCoordinateSurveyLogGrid: React.FC = () => {
	// Get section data and store operations
	const section = useDrillHoleDataStore(
		(state) => state.sections[SectionKey.CollarCoordinateSurveyLog],
	);

	const updateRow = useDrillHoleDataStore((state) => state.updateRow);
	const openDrawer = useDrillHoleDataStore((state) => state.openDrawer);
	const vwCollar = useDrillHoleDataStore((state) => state.sections.vwCollar?.data);

	// Get columns configuration
	const columns = useMemo(() => {
		return getCollarCoordinateSurveyLogColumns();
	}, []);

	// Get row data
	const rowData = useMemo(() => {
		return Array.isArray(section?.data) ? section.data : [];
	}, [section?.data]);

	// Handle row click to open drawer
	const handleRowClick = useCallback(
		(row: CollarCoordinateSurveyLog) => {
			openDrawer(SectionKey.CollarCoordinateSurveyLog, row, "edit");
		},
		[openDrawer],
	);

	// Handle cell value changes
	const handleCellValueChanged = useCallback(
		(event: CellValueChangedEvent<CollarCoordinateSurveyLog>) => {
			const { data, colDef, newValue } = event;
			const rowId = data.CollarCoordinateSurveyLogId;
			const fieldName = colDef.field as string;

			console.log("[CollarCoordinateSurveyLogGrid] 📝 Cell value changed:", {
				rowId,
				field: fieldName,
				newValue,
			});

			if (rowId) {
				updateRow(SectionKey.CollarCoordinateSurveyLog, rowId, {
					[fieldName]: newValue,
				});
			}
		},
		[updateRow],
	);

	return (
		<div className="h-full flex flex-col">
			<DataGrid<CollarCoordinateSurveyLog>
				columnDefs={columns}
				rowData={rowData}
				onRowClick={handleRowClick}
				onCellValueChanged={handleCellValueChanged}
				readOnly={false}
			/>
		</div>
	);
};
