/**
 * DrillMethodLog Grid Component
 *
 * AG Grid component for drill method logging.
 *
 * @module drill-hole-data/sections/grids
 */

import React, { useMemo } from "react";
import { SectionKey, DrillMethodLog } from "../../types/data-contracts";

import { DataGrid } from "../../components/DataGrid";
import { drillMethodLogColumns } from "../../column-defs/drillMethodLogColumns";
import { useDrillHoleDataStore } from "../../store";

export const DrillMethodLogGrid: React.FC = () => {
	// ========================================================================
	// Store Selectors
	// ========================================================================

	const section = useDrillHoleDataStore(state => state.sections.drillMethodLog);
	const openDrawer = useDrillHoleDataStore(state => state.openDrawer);
	const canEdit = useDrillHoleDataStore(state => state.canEdit(SectionKey.DrillMethodLog));

	const rows = section.data || [];
	const rowMetadata = section.rowMetadata || {};

	console.log("[DrillMethodLogGrid] 📊 Rendering grid", {
		rowCount: rows.length,
		isReadOnly: !canEdit,
		isDirty: section.isDirty,
	});

	// ========================================================================
	// Row Styling
	// ========================================================================

	const getRowClass = useMemo(() => {
		return (row: DrillMethodLog) => {
			const rowId = row.DrillMethodLogId;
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

	const handleRowClick = (row: DrillMethodLog) => {
		console.log("[DrillMethodLogGrid] 🖱️ Row clicked:", {
			rowId: row.DrillMethodLogId,
			depthFrom: row.DepthFrom,
		});
		openDrawer("drillMethodLog", row);
	};

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<div className="h-full w-full">
			<DataGrid<DrillMethodLog>
				columnDefs={drillMethodLogColumns}
				rowData={rows}
				onRowClick={handleRowClick}
				sortColumn="DepthFrom"
				readOnly={!canEdit}
				getRowClass={getRowClass}
			/>
		</div>
	);
};
