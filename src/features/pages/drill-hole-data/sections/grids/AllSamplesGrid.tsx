/**
 * AllSamples Grid Component
 *
 * Full-featured AG Grid for sample management with QAQC integration.
 * Uses AG Grid Enterprise for inline editing of depth-based sample records.
 *
 * Migrated from Migrate/src/pages/drill-hole/sections/SampleSection.tsx
 *
 * FEATURES:
 * - Pinned bottom row for quick new entry (phantom row pattern)
 * - Context menu with QAQC operations (Insert BLK, STD, DUP, FDUP)
 * - Cell range selection with fill handle
 * - Row operations: insert, delete, undelete, resample
 * - QAQC statistics panel
 * - Sample generation from total depth
 * - Renumbering by depth order
 * - Dirty row tracking with visual indicators
 * - Row class rules (dirty, deleted, QAQC rows)
 * - QAQC rule dialog integration
 *
 * REFACTORED:
 * - LookupResolver → useLookups hook (ExistingCode data layer)
 * - useDrillHoleStore → useDrillHoleDataStore (ExistingCode store)
 * - All data access through dataLayer (dbService.ts)
 *
 * @module drill-hole-data/sections/grids
 */

import { App, Button, Card, Space, Statistic } from "antd";
import {
	CheckCircleOutlined,
	DeleteOutlined,
	PlusOutlined,
	SettingOutlined,
	SyncOutlined,
	ThunderboltOutlined,
} from "@ant-design/icons";
import type { GetContextMenuItemsParams, MenuItemDef } from "ag-grid-enterprise";
import React, { useCallback, useMemo, useRef, useState } from "react";

import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-enterprise";

import type { AllSamples } from "../../types/data-contracts";
import { SectionKey } from "../../types/data-contracts";
import { useDrillHoleDataStore } from "../../store";
import { useLookups } from "../../../../../data-access/hooks/useLookups";
import { useSectionActions } from "../../hooks";
import { useSampleGridOperations } from "../../hooks/useSampleGridOperations";
import { qaqcConfigService } from "../../../../../data-access/domain/qaqc-config";
import type { QaqcInsertionRule } from "../../utils/sampleIdGenerator";
import { QaqcRuleDialog } from "../../components/QaqcRuleDialog";

// ============================================================================
// Helper: isQaqcSample - detect QAQC classification
// ============================================================================

function isQaqcSample(data: AllSamples | null | undefined): boolean {
	if (!data) return false;
	const classification = (data as any).SampleClassification || (data as any).QCClassification || "";
	return ["BLK", "STD", "PREPDUP", "FDUP", "DUP"].includes(classification);
}

// ============================================================================
// Helper: Cell selection bounds from AG Grid params
// ============================================================================

function getCellSelectionBounds(
	params: GetContextMenuItemsParams<AllSamples>,
	gridRef: React.RefObject<AgGridReact<AllSamples> | null>,
): { startIndex: number; endIndex: number; rowCount: number } {
	const api = gridRef.current?.api;
	if (!api) return { startIndex: 0, endIndex: 0, rowCount: 1 };

	// Try to get cell ranges first (AG Grid Enterprise)
	const cellRanges = api.getCellRanges?.();
	if (cellRanges && cellRanges.length > 0) {
		const range = cellRanges[0];
		const startRow = range.startRow?.rowIndex ?? 0;
		const endRow = range.endRow?.rowIndex ?? startRow;
		const start = Math.min(startRow, endRow);
		const end = Math.max(startRow, endRow);
		return { startIndex: start, endIndex: end, rowCount: end - start + 1 };
	}

	// Fallback to clicked row
	const rowIndex = params.node?.rowIndex ?? 0;
	return { startIndex: rowIndex, endIndex: rowIndex, rowCount: 1 };
}

function getRowLabel(count: number): string {
	return count === 1 ? "Row" : `${count} Rows`;
}

// ============================================================================
// AllSamplesGrid Component
// ============================================================================

export const AllSamplesGrid: React.FC = () => {
	const gridRef = useRef<AgGridReact<AllSamples>>(null);
	const [showQaqcDialog, setShowQaqcDialog] = useState(false);
	const [qcInsertionRule, setQcInsertionRule] = useState<QaqcInsertionRule | null>(null);
	const { message } = App.useApp();

	// ============================================================================
	// Store Integration (ExistingCode drill-hole-data-store)
	// ============================================================================

	const drillPlanId = useDrillHoleDataStore(state => state.drillPlanId);
	const vwCollar = useDrillHoleDataStore(state => state.vwCollar);
	const vwDrillPlan = useDrillHoleDataStore(state => state.vwDrillPlan);
	const sampleSection = useDrillHoleDataStore(state => state.sections[SectionKey.AllSamples]);
	const collarRowStatus = useDrillHoleDataStore(state => state.collarRowStatus);
	const updateRow = useDrillHoleDataStore(state => state.updateRow);
	const addRow = useDrillHoleDataStore(state => state.addRow);
	const deleteRow = useDrillHoleDataStore(state => state.deleteRow);

	const isReadOnly = collarRowStatus !== 0;

	// Section actions (save, submit, etc.)
	const { onSave, onSubmit } = useSectionActions(SectionKey.AllSamples);

	// ============================================================================
	// Sample Business Operations (generate, QAQC insert, renumber)
	// ============================================================================

	const {
		generateSamples,
		insertQaqc,
		renumberByDepth,
		removeQaqc,
		validateSamples,
		getStats,
	} = useSampleGridOperations();

	// Extract drill hole context for operations
	const holeNm = (vwDrillPlan as any)?.HoleNm || "";
	const project = (vwDrillPlan as any)?.Project || "";
	const totalDepth = (vwCollar as any)?.TotalDepth || 0;
	const holeCounter = holeNm ? holeNm.split("_")?.[1] ?? "" : "";
	const qcInsertionRuleId = (vwDrillPlan as any)?.QCInsertionRuleId;

	// Load QAQC insertion rule if configured on drill plan
	React.useEffect(() => {
		if (qcInsertionRuleId && !qcInsertionRule) {
			qaqcConfigService.getInsertionRule(qcInsertionRuleId)
				.then(rule => {
					setQcInsertionRule(rule as unknown as QaqcInsertionRule);
					console.log("[AllSamplesGrid] Loaded QAQC insertion rule:", rule.QCInsertionRuleId);
				})
				.catch(err => console.error("[AllSamplesGrid] Failed to load QAQC rule:", err));
		}
	}, [qcInsertionRuleId, qcInsertionRule]);

	// ============================================================================
	// Sample Data
	// ============================================================================

	const rawData = sampleSection?.data;
	const rowMetadata = sampleSection?.rowMetadata || {};

	// Filter active samples
	const activeGridData = useMemo(() => {
		if (!rawData || !Array.isArray(rawData)) return [];
		return rawData.filter((row: any) => row.ActiveInd !== false);
	}, [rawData]);

	// ============================================================================
	// Lookups (ExistingCode useLookups - NOT LookupResolver)
	// ============================================================================

	const { SampleType, SampleMethod, SampleClassification, SampleCondition, Person } = useLookups();

	// Build lookup option arrays for column definitions
	const lookupOptions = useMemo(() => ({
		sampleType: (SampleType || []).map((l: any) => ({ value: l.value, label: l.label })),
		sampleMethod: (SampleMethod || []).map((l: any) => ({ value: l.value, label: l.label })),
		sampleClassification: (SampleClassification || []).map((l: any) => ({ value: l.value, label: l.label })),
		sampleCondition: (SampleCondition || []).map((l: any) => ({ value: l.value, label: l.label })),
		person: (Person || []).map((l: any) => ({ value: l.value, label: l.label })),
	}), [SampleType, SampleMethod, SampleClassification, SampleCondition, Person]);

	// NOTE: qaqcStats is computed below from useSampleGridOperations().getStats()

	// ============================================================================
	// Column Definitions
	// ============================================================================

	const columnDefs = useMemo<ColDef<AllSamples>[]>(() => [
		{
			headerName: "Sample Name",
			field: "SampleNm" as any,
			width: 160,
			editable: !isReadOnly,
			pinned: "left",
			filter: "agTextColumnFilter",
			checkboxSelection: true,
			headerCheckboxSelection: true,
		},
		{
			headerName: "Rod No",
			field: "RodNo" as any,
			width: 80,
			editable: !isReadOnly,
		},
		{
			headerName: "Depth From",
			field: "DepthFrom" as any,
			width: 110,
			editable: !isReadOnly,
			filter: "agNumberColumnFilter",
			valueFormatter: (params: any) => params.value != null ? Number(params.value).toFixed(2) : "",
		},
		{
			headerName: "Depth To",
			field: "DepthTo" as any,
			width: 110,
			editable: !isReadOnly,
			filter: "agNumberColumnFilter",
			valueFormatter: (params: any) => params.value != null ? Number(params.value).toFixed(2) : "",
		},
		{
			headerName: "Interval (m)",
			width: 100,
			valueGetter: (params: any) => {
				const from = params.data?.DepthFrom;
				const to = params.data?.DepthTo;
				if (from != null && to != null) return (to - from).toFixed(2);
				return "";
			},
			editable: false,
		},
		{
			headerName: "Sample Type",
			field: "SampleType" as any,
			width: 120,
			editable: !isReadOnly,
			cellEditor: "agSelectCellEditor",
			cellEditorParams: { values: lookupOptions.sampleType.map(o => o.value) },
			filter: "agTextColumnFilter",
		},
		{
			headerName: "Classification",
			field: "SampleClassification" as any,
			width: 130,
			editable: false,
			cellStyle: (params: any) => {
				if (isQaqcSample(params.data)) {
					return { backgroundColor: "#fff7e6", fontWeight: "bold" };
				}
				return undefined;
			},
		},
		{
			headerName: "Sampled By",
			field: "SampledBy" as any,
			width: 120,
			editable: !isReadOnly,
			cellEditor: "agSelectCellEditor",
			cellEditorParams: { values: lookupOptions.person.map(o => o.value) },
		},
		{
			headerName: "Sampled Date",
			field: "SampledDt" as any,
			width: 130,
			editable: !isReadOnly,
			filter: "agDateColumnFilter",
		},
		{
			headerName: "Sample Method",
			field: "SampleMethod" as any,
			width: 140,
			editable: !isReadOnly,
			cellEditor: "agSelectCellEditor",
			cellEditorParams: { values: lookupOptions.sampleMethod.map(o => o.value) },
		},
		{
			headerName: "Sample Weight",
			field: "SampleWeight" as any,
			width: 120,
			editable: !isReadOnly,
			filter: "agNumberColumnFilter",
			valueFormatter: (params: any) => params.value != null ? Number(params.value).toFixed(3) : "",
		},
		{
			headerName: "Wet Weight",
			field: "WetWeight" as any,
			width: 110,
			editable: !isReadOnly,
			valueFormatter: (params: any) => params.value != null ? Number(params.value).toFixed(3) : "",
		},
		{
			headerName: "Recovery %",
			field: "SampleRecovery_Pct" as any,
			width: 110,
			editable: !isReadOnly,
			valueFormatter: (params: any) => params.value != null ? Number(params.value).toFixed(1) : "",
		},
		{
			headerName: "Contamination",
			field: "Contamination" as any,
			width: 130,
			editable: !isReadOnly,
		},
		{
			headerName: "Comments",
			field: "Comments" as any,
			flex: 1,
			minWidth: 150,
			editable: !isReadOnly,
		},
	], [isReadOnly, lookupOptions]);

	// ============================================================================
	// Row Class Rules (dirty, deleted, QAQC visual indicators)
	// ============================================================================

	const rowClassRules = useMemo(() => ({
		"bg-blue-50 border-l-4 border-blue-500": (params: any) => {
			const sampleId = params.data?.SampleId;
			return sampleId && rowMetadata[sampleId]?.isDirty;
		},
		"bg-red-50 border-l-4 border-red-500": (params: any) => {
			const sampleId = params.data?.SampleId;
			return sampleId && rowMetadata[sampleId]?.validationStatus === "Invalid";
		},
		"opacity-50 line-through": (params: any) => {
			return params.data?.ActiveInd === false;
		},
		"bg-amber-50": (params: any) => isQaqcSample(params.data),
	}), [rowMetadata]);

	// ============================================================================
	// Row Operations
	// ============================================================================

	const handleAddRow = useCallback(() => {
		// Calculate next depth from
		const maxDepthTo = activeGridData.length > 0
			? Math.max(...activeGridData.map((r: any) => r.DepthTo || 0))
			: 0;

		const newSample = {
			SampleId: crypto.randomUUID(),
			CollarId: vwCollar?.CollarId || "",
			Organization: vwCollar?.Organization || "",
			SampleNm: "",
			DepthFrom: maxDepthTo,
			DepthTo: maxDepthTo + 1,
			SampleType: "",
			SampleClassification: "",
			ActiveInd: true,
			RowStatus: 0,
			CreatedOnDt: new Date().toISOString(),
			CreatedBy: "system",
		};

		addRow(SectionKey.AllSamples, newSample);
		console.log("[AllSamplesGrid] Added new sample row at depth:", maxDepthTo);
	}, [activeGridData, vwCollar, addRow]);

	const handleDeleteSelectedRows = useCallback(() => {
		const api = gridRef.current?.api;
		if (!api) return;

		const selectedRows = api.getSelectedRows();
		if (selectedRows.length === 0) {
			message.warning("Please select rows to delete");
			return;
		}

		selectedRows.forEach((row: any) => {
			if (row.SampleId) {
				deleteRow(SectionKey.AllSamples, row.SampleId);
			}
		});

		api.deselectAll();
		message.success(`Deleted ${selectedRows.length} samples`);
	}, [deleteRow, message]);

	// Handler: Resample selected rows
	const handleResampleSelected = useCallback(() => {
		const api = gridRef.current?.api;
		if (!api) return;

		const selectedRows = api.getSelectedRows();
		if (selectedRows.length === 0) {
			message.warning("Please select rows to resample");
			return;
		}

		if (!qcInsertionRule) {
			setShowQaqcDialog(true);
			return;
		}

		// Filter to only regular samples (not QAQC)
		const regularRows = selectedRows.filter((row: any) =>
			!row.SampleClassification || !["BLK", "STD", "PREPDUP", "FDUP"].includes(row.SampleClassification),
		);

		if (regularRows.length === 0) {
			message.warning("No regular samples selected. QAQC samples cannot be resampled.");
			return;
		}

		// Create resample copies
		const resampleCopies = regularRows.map((sample: any) => ({
			...sample,
			SampleId: crypto.randomUUID(),
			SampleNm: "",
			OriginalSampleId: sample.SampleId,
			OriginalSampleNm: sample.SampleNm,
			SampleClassification: "Resample",
			RowStatus: 0,
			ActiveInd: true,
			rv: undefined,
		}));

		// Add resamples to grid via store
		resampleCopies.forEach((resample: any) => {
			addRow(SectionKey.AllSamples, resample);
		});

		message.success(`Created ${resampleCopies.length} resamples from ${selectedRows.length} selected rows`);
	}, [qcInsertionRule, addRow, message]);

	// QAQC statistics from hook
	const qaqcStats = useMemo(() => getStats(), [getStats, activeGridData]);

	// ============================================================================
	// Context Menu (QAQC operations, insert, delete, undelete)
	// ============================================================================

	const getContextMenuItems = useCallback(
		(params: GetContextMenuItemsParams<AllSamples>) => {
			const { startIndex, endIndex, rowCount } = getCellSelectionBounds(params, gridRef);

			const menuItems: (MenuItemDef | string)[] = [];
			const rowLabel = getRowLabel(rowCount);
			const singleRow = startIndex === endIndex ? params.node?.data : null;

			// Helper to create QAQC sample with proper properties
			const createQaqcSample = (type: string, parent: any, standardId?: string) => {
				const baseSample: any = {
					SampleId: crypto.randomUUID(),
					CollarId: vwCollar?.CollarId || "",
					Organization: vwCollar?.Organization || "",
					DepthFrom: ((parent?.DepthFrom || 0) + 0.01),
					RodNo: parent?.RodNo,
					SampledBy: parent?.SampledBy,
					SampleMethod: parent?.SampleMethod,
					SampledDt: parent?.SampledDt,
					Comments: parent?.Comments,
					ActiveInd: true,
					RowStatus: 0,
					CreatedOnDt: new Date().toISOString(),
					CreatedBy: "system",
				};

				switch (type) {
					case "BLK":
						return { ...baseSample, SampleNm: "", SampleType: "Chips", StandardId: "BLANK", SampleWeight: 1.5, SampleClassification: "BLK", SourceTable: "StandardSample", ChkType: "BLK" };
					case "STD":
						return { ...baseSample, SampleNm: "", SampleType: "Pulp", StandardId: standardId || "", SampleWeight: 0.06, SampleClassification: "STD", SourceTable: "StandardSample", ChkType: "STD" };
					case "PREPDUP":
						return { ...baseSample, SampleNm: "", SampleType: parent?.SampleType, OriginalSampleId: parent?.SampleId, OriginalSampleNm: parent?.SampleNm, SampleWeight: parent?.SampleWeight, DepthTo: parent?.DepthTo, SampleClassification: "PREPDUP", SourceTable: "SampleQC", ChkType: "PREPDUP", QCClassification: "PREPDUP" };
					case "FDUP":
						return { ...baseSample, SampleNm: "", SampleType: parent?.SampleType, OriginalSampleId: parent?.SampleId, OriginalSampleNm: parent?.SampleNm, SampleWeight: parent?.SampleWeight, DepthTo: parent?.DepthTo, SampleClassification: "FDUP", SourceTable: "SampleQC", ChkType: "FDUP", QCClassification: "FDUP" };
					default:
						return baseSample;
				}
			};

			// QAQC Sample Insertion (only for single row)
			if (!isReadOnly && singleRow) {
				menuItems.push(
					{
						name: "Insert BLK Below",
						action: () => {
							if (!qcInsertionRule) { setShowQaqcDialog(true); return; }
							addRow(SectionKey.AllSamples, createQaqcSample("BLK", singleRow));
							message.success("Inserted blank sample");
						},
						icon: '<span class="ag-icon ag-icon-checkbox-unchecked"></span>',
					},
					{
						name: "Insert STD Below",
						icon: '<span class="ag-icon ag-icon-tick"></span>',
						subMenu: lookupOptions.sampleType.length > 0
							? [
								// Use standards from QC references if available
								{ name: "Standard (default)", action: () => {
									if (!qcInsertionRule) { setShowQaqcDialog(true); return; }
									addRow(SectionKey.AllSamples, createQaqcSample("STD", singleRow));
									message.success("Inserted standard sample");
								}},
							]
							: [{ name: "Configure QAQC Rules first", action: () => setShowQaqcDialog(true) }],
					},
					{
						name: `Insert DUP ${(singleRow as any).SampleNm || ""}`,
						action: () => {
							if (!qcInsertionRule) { setShowQaqcDialog(true); return; }
							addRow(SectionKey.AllSamples, createQaqcSample("PREPDUP", singleRow));
							message.success("Inserted prep duplicate");
						},
						icon: '<span class="ag-icon ag-icon-copy"></span>',
					},
					{
						name: `Insert FDUP ${(singleRow as any).SampleNm || ""}`,
						action: () => {
							if (!qcInsertionRule) { setShowQaqcDialog(true); return; }
							addRow(SectionKey.AllSamples, createQaqcSample("FDUP", singleRow));
							message.success("Inserted field duplicate");
						},
						icon: '<span class="ag-icon ag-icon-copy"></span>',
					},
					"separator",
				);
			}

			// Resample option (works for single or multi-row selection)
			if (!isReadOnly && rowCount > 0) {
				menuItems.push({
					name: singleRow ? `Resample ${(singleRow as any).SampleNm || rowLabel}` : `Resample ${rowLabel}`,
					action: () => handleResampleSelected(),
					icon: '<span class="ag-icon ag-icon-group"></span>',
				});
				menuItems.push("separator");
			}

			// Insert row options (position-aware)
			if (!isReadOnly) {
				menuItems.push(
					{
						name: "Insert Row Above",
						action: () => {
							// Insert at the clicked row position
							const newSample = {
								SampleId: crypto.randomUUID(),
								CollarId: vwCollar?.CollarId || "",
								Organization: vwCollar?.Organization || "",
								SampleNm: "",
								DepthFrom: startIndex > 0 ? (activeGridData[startIndex - 1]?.DepthTo || 0) : 0,
								DepthTo: (params.node?.data as any)?.DepthFrom || 0,
								ActiveInd: true,
								RowStatus: 0,
								CreatedOnDt: new Date().toISOString(),
								CreatedBy: "system",
							};
							addRow(SectionKey.AllSamples, newSample);
						},
						icon: '<span class="ag-icon ag-icon-plus"></span>',
					},
					{
						name: "Insert Row Below",
						action: () => {
							const newSample = {
								SampleId: crypto.randomUUID(),
								CollarId: vwCollar?.CollarId || "",
								Organization: vwCollar?.Organization || "",
								SampleNm: "",
								DepthFrom: (params.node?.data as any)?.DepthTo || 0,
								DepthTo: ((params.node?.data as any)?.DepthTo || 0) + 1,
								ActiveInd: true,
								RowStatus: 0,
								CreatedOnDt: new Date().toISOString(),
								CreatedBy: "system",
							};
							addRow(SectionKey.AllSamples, newSample);
						},
						icon: '<span class="ag-icon ag-icon-plus"></span>',
					},
					"separator",
				);
			}

			// Selection helper
			menuItems.push({
				name: `Select ${rowLabel}`,
				icon: '<span class="ag-icon ag-icon-select"></span>',
				action: () => {
					const api = gridRef.current?.api;
					if (!api) return;
					for (let i = startIndex; i <= endIndex; i++) {
						const node = api.getDisplayedRowAtIndex(i);
						node?.setSelected(true, false);
					}
				},
			});

			// Delete option (range-aware)
			if (!isReadOnly) {
				menuItems.push({
					name: `Delete ${rowLabel}`,
					action: () => {
						const api = gridRef.current?.api;
						if (!api) return;
						for (let i = startIndex; i <= endIndex; i++) {
							const node = api.getDisplayedRowAtIndex(i);
							const sampleId = node?.data?.SampleId;
							if (sampleId) {
								deleteRow(SectionKey.AllSamples, sampleId);
							}
						}
						message.success(`Deleted ${rowCount} row(s)`);
					},
					icon: '<span class="ag-icon ag-icon-minus"></span>',
				});
			}

			// UnDelete (range-aware - check all rows in selection for inactive)
			if (!isReadOnly) {
				const api = gridRef.current?.api;
				let hasInactive = false;
				if (api) {
					for (let i = startIndex; i <= endIndex; i++) {
						const node = api.getDisplayedRowAtIndex(i);
						if (node?.data?.ActiveInd === false) { hasInactive = true; break; }
					}
				}
				if (hasInactive) {
					menuItems.push({
						name: `UnDelete ${rowLabel}`,
						action: () => {
							if (!api) return;
							for (let i = startIndex; i <= endIndex; i++) {
								const node = api.getDisplayedRowAtIndex(i);
								const sampleId = node?.data?.SampleId;
								if (sampleId && node?.data?.ActiveInd === false) {
									updateRow(SectionKey.AllSamples, sampleId, { ActiveInd: true });
								}
							}
							message.success(`Restored ${rowCount} row(s)`);
						},
						icon: '<span class="ag-icon ag-icon-undo"></span>',
					});
				}
			}

			// Add separator before default items
			if (menuItems.length > 0) {
				menuItems.push("separator");
			}

			// Include default menu items (copy, paste, export, etc.)
			if (params.defaultItems) {
				menuItems.push(...params.defaultItems);
			}

			return menuItems as MenuItemDef[];
		},
		[isReadOnly, vwCollar, activeGridData, addRow, deleteRow, updateRow, handleAddRow, message],
	);

	// ============================================================================
	// Cell Edit Handler (marks rows dirty in store)
	// ============================================================================

	const handleCellValueChanged = useCallback((event: any) => {
		const sampleId = event.data?.SampleId;
		if (!sampleId) return;

		const field = event.colDef?.field;
		if (!field) return;

		updateRow(SectionKey.AllSamples, sampleId, { [field]: event.newValue });
		console.log("[AllSamplesGrid] Cell edited:", { sampleId, field, newValue: event.newValue });
	}, [updateRow]);

	// ============================================================================
	// Row Selection & Cell Selection Config
	// ============================================================================

	const rowSelection = useMemo(() => ({
		mode: "multiRow" as const,
		checkboxes: true,
		headerCheckbox: true,
	}), []);

	const cellSelection = useMemo(() => ({
		handle: { mode: "fill" as const },
	}), []);

	// ============================================================================
	// Pinned Row Styling
	// ============================================================================

	const getRowStyle = useCallback((params: any) => {
		if (params.rowPinned === "bottom") {
			return {
				backgroundColor: "#e6f4ff",
				borderTop: "2px solid #1890ff",
				fontStyle: "italic",
				color: "#8c8c8c",
			};
		}
		return undefined;
	}, []);

	// ============================================================================
	// Render
	// ============================================================================

	return (
		<div className="flex flex-col h-full">
			{/* Toolbar Buttons */}
			{!isReadOnly && (
				<div className="p-2 border-b bg-gray-50">
					<Space>
						<Button
							icon={<ThunderboltOutlined />}
							onClick={() => {
								if (!qcInsertionRule) {
									setShowQaqcDialog(true);
									return;
								}
								generateSamples({
									totalDepth,
									intervalSize: (qcInsertionRule as any).SampleIntervalSize || 1.0,
									qaqcRule: qcInsertionRule,
									holeNm,
									project,
									holeCounter,
								});
							}}
							size="small"
							title="Generate samples from 0 to total depth"
						>
							Generate
						</Button>
						<Button
							icon={<CheckCircleOutlined />}
							onClick={() => {
								if (!qcInsertionRule) {
									setShowQaqcDialog(true);
									return;
								}
								insertQaqc(qcInsertionRule, holeNm, project);
							}}
							size="small"
							title="Insert QAQC samples based on configured rules"
						>
							Insert QAQC
						</Button>
						<Button
							icon={<SyncOutlined />}
							onClick={() => {
								if (!qcInsertionRule) {
									setShowQaqcDialog(true);
									return;
								}
								renumberByDepth(qcInsertionRule, holeCounter);
							}}
							size="small"
							title="Renumber samples by depth order"
						>
							Renumber
						</Button>
						<Button
							icon={<SyncOutlined />}
							onClick={() => handleResampleSelected()}
							size="small"
							title="Create resamples from selected rows"
						>
							Resample
						</Button>
						<Button
							icon={<SettingOutlined />}
							onClick={() => setShowQaqcDialog(true)}
							size="small"
							title="Configure QAQC rules"
						>
							QAQC Rules
						</Button>
						<Button type="primary" icon={<PlusOutlined />} onClick={handleAddRow} size="small">
							Add Sample
						</Button>
						<Button danger icon={<DeleteOutlined />} onClick={handleDeleteSelectedRows} size="small">
							Delete Selected
						</Button>
					</Space>
				</div>
			)}

			{/* QAQC Statistics */}
			{qaqcStats.qaqcSamples > 0 && (
				<Card size="small" className="mx-2 mt-2">
					<Space size="large">
						<Statistic title="Total Samples" value={qaqcStats.totalSamples} valueStyle={{ fontSize: "16px" }} />
						<Statistic title="Regular" value={qaqcStats.regularSamples} valueStyle={{ fontSize: "16px" }} />
						<Statistic title="QAQC" value={qaqcStats.qaqcSamples} valueStyle={{ fontSize: "16px", color: "#faad14" }} />
						<Statistic title="Blanks" value={qaqcStats.blanks} valueStyle={{ fontSize: "16px" }} />
						<Statistic title="Standards" value={qaqcStats.standards} valueStyle={{ fontSize: "16px" }} />
						<Statistic title="Duplicates" value={qaqcStats.duplicates} valueStyle={{ fontSize: "16px" }} />
						<Statistic title="QAQC %" value={qaqcStats.qaqcPercentage} precision={1} suffix="%" valueStyle={{ fontSize: "16px" }} />
					</Space>
				</Card>
			)}

			{/* AG Grid */}
			<div className="flex-1 w-full">
				<AgGridReact<AllSamples>
					ref={gridRef}
					rowData={activeGridData}
					columnDefs={columnDefs}
					domLayout="autoHeight"
					rowSelection={rowSelection}
					cellSelection={cellSelection}
					rowClassRules={rowClassRules}
					getRowStyle={getRowStyle}
					getContextMenuItems={getContextMenuItems}
					onCellValueChanged={handleCellValueChanged}
					suppressRowClickSelection={true}
					enableCellTextSelection={true}
					stopEditingWhenCellsLoseFocus={true}
					singleClickEdit={false}
					suppressHorizontalScroll={false}
					getRowId={(params: any) => params.data?.SampleId || ""}
					defaultColDef={{
						resizable: true,
						sortable: true,
						filter: true,
					}}
				/>
			</div>

			{/* Usage hint */}
			{!isReadOnly && (
				<div className="mt-2 px-2 text-sm text-gray-500">
					Double-click cells to edit. Right-click for context menu with QAQC operations.
					Select rows using checkboxes. Yellow rows are QAQC samples.
				</div>
			)}

			{/* QAQC Rule Dialog */}
			<QaqcRuleDialog
				open={showQaqcDialog}
				onClose={() => setShowQaqcDialog(false)}
				onRuleSelected={(rule) => {
					console.log("[AllSamplesGrid] QAQC rule selected:", rule);
					setQcInsertionRule(rule as unknown as QaqcInsertionRule);
					setShowQaqcDialog(false);
				}}
				organization={vwCollar?.Organization}
			/>
		</div>
	);
};
