/**
 * MetaDataLog Grid Component
 *
 * AG Grid component for metadata logging.
 *
 * @module drill-hole-data/sections/grids
 */

import React, { useMemo } from "react";
import { SectionKey, MetaDataLog } from "../../types/data-contracts";

import { DataGrid } from "../../components/DataGrid";
import { metaDataLogColumns } from "../../column-defs/metaDataLogColumns";
import { useDrillHoleDataStore } from "../../store";

export const MetaDataLogGrid: React.FC = () => {
	// ========================================================================
	// Store Selectors
	// ========================================================================

	const section = useDrillHoleDataStore(state => state.sections.metaDataLog);
	const openDrawer = useDrillHoleDataStore(state => state.openDrawer);
	const canEdit = useDrillHoleDataStore(state => state.canEdit(SectionKey.MetaDataLog));

	const rows = section.data || [];
	const rowMetadata = section.rowMetadata || {};

	console.log("[MetaDataLogGrid] 📊 Rendering grid", {
		rowCount: rows.length,
		isReadOnly: !canEdit,
		isDirty: section.isDirty,
	});

	// ========================================================================
	// Row Styling
	// ========================================================================

	const getRowClass = useMemo(() => {
		return (row: MetaDataLog) => {
			const rowId = row.MetaDataLogId;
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

	const handleRowClick = (row: MetaDataLog) => {
		console.log("[MetaDataLogGrid] 🖱️ Row clicked:", {
			rowId: row.MetaDataLogId,
			depthFrom: row.DepthFrom,
		});
		openDrawer("metaDataLog", row);
	};

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<div className="h-full w-full">
			<DataGrid<MetaDataLog>
				columnDefs={metaDataLogColumns}
				rowData={rows}
				onRowClick={handleRowClick}
				sortColumn="DepthFrom"
				readOnly={!canEdit}
				getRowClass={getRowClass}
			/>
		</div>
	);
};
