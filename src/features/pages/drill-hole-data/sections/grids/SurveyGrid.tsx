/**
 * SurveyGrid Component
 *
 * Main AG Grid component for the Survey section.
 * Integrates:
 * - SurveySelector dropdown (Current union / individual survey)
 * - Collision highlighting (amber rows for unresolved conflicts)
 * - Click-to-resolve modal for row-level reconciliation
 * - Survey-level supersede modal for bulk resolution
 * - Unresolved collision alert banner
 *
 * Architecture follows the GeologyCombinedLogGrid pattern:
 * - Uses DataGrid wrapper for AG Grid
 * - Column defs from surveyLogColumns
 * - Hooks for data and collision state
 *
 * @module drill-hole-data/sections/grids/SurveyGrid
 */

import React, { useMemo, useState, useCallback, useRef } from "react";
import { Alert, Button, Space, Tag, message } from "antd";
import { WarningOutlined, CheckCircleOutlined } from "@ant-design/icons";
import type { CellValueChangedEvent, GridApi } from "ag-grid-enterprise";

import { DataGrid } from "../../components/DataGrid";
import { SurveySelector } from "../../components/SurveySelector";
import { CollisionResolutionModal } from "../../components/CollisionResolutionModal";
import { SurveySupersedeModal } from "../../components/SurveySupersedeModal";
import { getSurveyLogColumns } from "../../column-defs/surveyLogColumns";
import { useSurveyData } from "../../hooks/useSurveyData";
import { useSurveyCollisions } from "../../hooks/useSurveyCollisions";
import { useDrillHoleDataStore } from "../../store";
import type { SurveyLog } from "../../types/data-contracts";
import type { CollisionGroup } from "../../types/survey-types";
import { createEmptySurveyLog } from "../../utils/row-actions";

// ============================================================================
// Component
// ============================================================================

export const SurveyGrid: React.FC = () => {
	// ========================================================================
	// State
	// ========================================================================

	const [selectedCollision, setSelectedCollision] = useState<CollisionGroup | null>(null);
	const [showSupersedeModal, setShowSupersedeModal] = useState(false);
	const gridApiRef = useRef<GridApi<SurveyLog> | null>(null);

	// ========================================================================
	// Hooks
	// ========================================================================

	const {
		activeLogs,
		selectedSurveyId,
		isReadOnly,
		isDirty,
		activeSurveyCount,
	} = useSurveyData();

	const updateSurveyLog = useDrillHoleDataStore(
		(state) => (state as any).updateSurveyLog,
	);
	const addSurveyLog = useDrillHoleDataStore(
		(state) => (state as any).addSurveyLog,
	);
	const getTargetSurveyId = useDrillHoleDataStore(
		(state) => (state as any).getTargetSurveyId,
	);
	const getActiveSurveyLogs = useDrillHoleDataStore(
		(state) => (state as any).getActiveSurveyLogs,
	);
	const vwCollar = useDrillHoleDataStore(
		(state) => (state as any).vwCollar,
	);
	const drillPlanId = useDrillHoleDataStore(
		(state) => (state as any).drillPlanId,
	);
	const openDrawer = useDrillHoleDataStore(
		(state) => (state as any).openDrawer,
	);

	const {
		collisions,
		stats,
		hasUnresolved,
		isLogInCollision,
		getCollisionAtDepth,
	} = useSurveyCollisions();

	const isUnionView = selectedSurveyId === "current";

	// ========================================================================
	// Enriched Row Data
	// ========================================================================

	/**
	 * Enrich logs with collision metadata for the grid.
	 * Adds `_hasCollision` and `_surveyName` for cell renderers / value getters.
	 */
	const enrichedRows = useMemo(() => {
		// 🔍 DIAGNOSTIC: Grid data checkpoint
		console.log(`🔍 [SURVEYLOG TRACE] SurveyGrid — enrichedRows input:`, {
			activeLogCount: activeLogs.length,
			sampleLogIds: activeLogs.slice(0, 3).map((l) => l.SurveyLogId),
			selectedSurveyId,
			isReadOnly,
		});

		return activeLogs.map((log) => ({
			...log,
			_hasCollision: isLogInCollision(log),
			_surveyName: (log as any).survey?.SurveyNm
				|| (log as any).SurveyOperator
				|| "",
		}));
	}, [activeLogs, isLogInCollision]);

	// ========================================================================
	// Action Handlers
	// ========================================================================

	const handleAddRow = useCallback(() => {
		const targetSurveyId = getTargetSurveyId();

		if (!targetSurveyId) {
			message.info("No survey exists yet. Create a new survey first.");
			return;
		}

		const currentLogs: SurveyLog[] = getActiveSurveyLogs();
		const lastLog = currentLogs.length > 0
			? currentLogs.reduce((deepest: SurveyLog, log: SurveyLog) =>
				(log.Depth ?? 0) > (deepest.Depth ?? 0) ? log : deepest,
				currentLogs[0],
			)
			: null;
		const nextDepth = lastLog ? (lastLog.Depth ?? 0) + 50 : 0;

		const newLog = createEmptySurveyLog({
			surveyId: targetSurveyId,
			drillPlanId: drillPlanId || "",
			organization: vwCollar?.Organization,
			depthFrom: nextDepth,
		});

		console.log("[SurveyGrid] ➕ Add Survey Interval", {
			targetSurveyId,
			surveyLogId: newLog.SurveyLogId,
			depth: nextDepth,
		});

		addSurveyLog(newLog, targetSurveyId);
		openDrawer("survey", newLog);
	}, [getTargetSurveyId, getActiveSurveyLogs, drillPlanId, vwCollar, addSurveyLog, openDrawer]);

	const handleDeleteSelectedRows = useCallback(
		(selectedRows: SurveyLog[]) => {
			if (!selectedRows || selectedRows.length === 0) {
				message.warning("No rows selected");
				return;
			}

			console.log("[SurveyGrid] 🗑️ Deleting selected rows:", {
				count: selectedRows.length,
				ids: selectedRows.map((r) => r.SurveyLogId),
			});

			selectedRows.forEach((row) => {
				updateSurveyLog(row.SurveyLogId, { ActiveInd: false });
			});

			message.success(`${selectedRows.length} row(s) deleted`);
		},
		[updateSurveyLog],
	);

	// ========================================================================
	// Column Configuration
	// ========================================================================

	const columns = useMemo(() => {
		console.log("[SurveyGrid] 🔧 Building columns:", {
			isUnionView,
			isReadOnly,
			hasHandleAddRow: !!handleAddRow,
			hasHandleDeleteSelectedRows: !!handleDeleteSelectedRows,
		});

		const cols = getSurveyLogColumns({
			showSurveyName: isUnionView, // Only show survey name in union view
			showStatus: true,
			showActions: false,
			actionColumnParams: {
				onAdd: isReadOnly ? undefined : handleAddRow,
				onDelete: isReadOnly ? undefined : handleDeleteSelectedRows,
			},
		});

		console.log("[SurveyGrid] 📋 Column defs built:", {
			totalColumns: cols.length,
			columnIds: cols.map(c => c.colId || c.field || c.headerName),
			hasActionColumn: cols.some(c => c.colId === 'actions'),
			firstColumnId: cols[0]?.colId || cols[0]?.field,
		});

		// Disable editing if read-only
		if (isReadOnly) {
			return cols.map((col) => {
				if (col.colId === 'actions') return col; // Keep action column as-is
				return { ...col, editable: false };
			});
		}

		return cols;
	}, [isUnionView, isReadOnly, handleAddRow, handleDeleteSelectedRows]);

	// ========================================================================
	// Row Styling
	// ========================================================================

	const getRowClass = useCallback(
		(row: SurveyLog) => {
			// Superseded rows: gray out
			if (row.ActiveInd === false) {
				return "bg-gray-100 opacity-50";
			}

			// Collision rows: amber highlight
			if ((row as any)._hasCollision) {
				return "bg-amber-50 border-l-4 border-amber-500 cursor-pointer";
			}

			// Dirty indicator (if row was modified)
			return "";
		},
		[],
	);

	// ========================================================================
	// Row Click Handler
	// ========================================================================

	const handleRowClick = useCallback(
		(row: SurveyLog) => {
			// Only open resolution modal for collision rows in union view
			if (!isUnionView) return;
			if (row.ActiveInd === false) return;

			const collision = getCollisionAtDepth(row.Depth);
			if (collision && collision.activeCount > 1) {
				setSelectedCollision(collision);
			}
		},
		[isUnionView, getCollisionAtDepth],
	);

	// ========================================================================
	// Cell Value Change Handler
	// ========================================================================

	const handleCellValueChanged = useCallback(
		(event: CellValueChangedEvent<SurveyLog>) => {
			const { data, colDef, newValue } = event;
			const rowId = data.SurveyLogId;
			const fieldName = colDef.field as string;

			console.log("[SurveyGrid] 📝 Cell value changed:", {
				rowId,
				field: fieldName,
				newValue,
			});

			if (isReadOnly) {
				console.warn("[SurveyGrid] ⚠️ Cannot edit - data is read-only");
				return;
			}

			// Update the survey log in the store
			updateSurveyLog(rowId, {
				[fieldName]: newValue,
			});
		},
		[isReadOnly, updateSurveyLog],
	);

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<div className="h-full flex flex-col">
			{/* Survey Selector */}
			<SurveySelector
				onSupersedeClick={
					activeSurveyCount > 1
						? () => setShowSupersedeModal(true)
						: undefined
				}
			/>

			{/* Collision Alert Banner */}
			{isUnionView && hasUnresolved && (
				<Alert
					type="warning"
					showIcon
					icon={<WarningOutlined />}
					className="mx-4 mt-2"
					message={
						<Space>
							<span>
								<strong>{stats.unresolved}</strong> unresolved collision{stats.unresolved > 1 ? "s" : ""} detected
							</span>
							{stats.resolved > 0 && (
								<Tag color="success" icon={<CheckCircleOutlined />}>
									{stats.resolved} resolved
								</Tag>
							)}
						</Space>
					}
					description="Click on highlighted rows to resolve conflicts. All collisions must be resolved before submission."
					action={
						activeSurveyCount > 1 ? (
							<Button
								size="small"
								onClick={() => setShowSupersedeModal(true)}
							>
								Bulk Resolve via Survey Supersede
							</Button>
						) : undefined
					}
				/>
			)}

			{/* All Resolved Banner */}
			{isUnionView && !hasUnresolved && stats.total > 0 && (
				<Alert
					type="success"
					showIcon
					icon={<CheckCircleOutlined />}
					className="mx-4 mt-2"
					message={`All ${stats.total} collision${stats.total > 1 ? "s" : ""} resolved`}
					closable
				/>
			)}

			{/* Grid */}
				<div className="flex-1 min-h-0">
					<DataGrid<SurveyLog>
						columnDefs={columns}
						rowData={enrichedRows}
						onRowClick={handleRowClick}
						onCellValueChanged={handleCellValueChanged}
						sortColumn="Depth"
						readOnly={isReadOnly}
						getRowClass={getRowClass}
						rowSelection={{ mode: "multiRow", headerCheckbox: false }}
						onGridReady={(api) => {
							gridApiRef.current = api;
						}}
					/>
				</div>

			{/* Collision Resolution Modal (row-level) */}
			{selectedCollision && (
				<CollisionResolutionModal
					collision={selectedCollision}
					visible={true}
					onClose={() => setSelectedCollision(null)}
				/>
			)}

			{/* Survey Supersede Modal (survey-level) */}
			<SurveySupersedeModal
				visible={showSupersedeModal}
				onClose={() => setShowSupersedeModal(false)}
			/>
		</div>
	);
};
