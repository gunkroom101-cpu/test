/**
 * CycloneCleaningLog Grid Component
 *
 * AG Grid component for cyclone cleaning logging.
 *
 * @module drill-hole-data/sections/grids
 */

import React, { useMemo } from "react";
import { SectionKey, CycloneCleaningLog } from "../../types/data-contracts";

import { DataGrid } from "../../components/DataGrid";
import { cycloneCleaningLogColumns } from "../../column-defs/cycloneCleaningLogColumns";
import { useDrillHoleDataStore } from "../../store";

export const CycloneCleaningLogGrid: React.FC = () => {
	// ========================================================================
	// Store Selectors
	// ========================================================================

	const section = useDrillHoleDataStore(state => state.sections.cycloneCleaningLog);
	const openDrawer = useDrillHoleDataStore(state => state.openDrawer);
	const canEdit = useDrillHoleDataStore(state => state.canEdit(SectionKey.CycloneCleaningLog));

	const rows = section.data || [];
	const rowMetadata = section.rowMetadata || {};

	console.log("[CycloneCleaningLogGrid] 📊 Rendering grid", {
		rowCount: rows.length,
		isReadOnly: !canEdit,
		isDirty: section.isDirty,
	});

	// ========================================================================
	// Row Styling
	// ========================================================================

	const getRowClass = useMemo(() => {
		return (row: CycloneCleaningLog) => {
			const rowId = row.CycloneCleaningLogId;
			const metadata = rowMetadata[rowId];

			if (metadata?.validationStatus === "Invalid") {
				return "bg-red-50 border-l-4 border-red-500";
			}

			if (metadata?.isDirty) {
				return "bg-blue-50 border-l-4 border-blue-500";
			}

			return "";
		};
	}, [rowMetadata]);

	// ========================================================================
	// Event Handlers
	// ========================================================================

	const handleRowClick = (row: CycloneCleaningLog) => {
		console.log("[CycloneCleaningLogGrid] 🖱️ Row clicked:", {
			rowId: row.CycloneCleaningLogId,
			depth: row.Depth,
		});
		openDrawer("cycloneCleaningLog", row);
	};

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<div className="h-full w-full">
			<DataGrid<CycloneCleaningLog>
				columnDefs={cycloneCleaningLogColumns}
				rowData={rows}
				onRowClick={handleRowClick}
				sortColumn="Depth"
				readOnly={!canEdit}
				getRowClass={getRowClass}
			/>
		</div>
	);
};
