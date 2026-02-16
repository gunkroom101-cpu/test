/**
 * Sample-Specific Column Definition Bundles
 *
 * Reusable column bundles for Sample grid sections.
 * Builds on top of COMMON_COLUMNS and column factories.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/sample-columns.ts
 * No changes needed - pure AG Grid utilities.
 *
 * @module drill-hole-data/utils
 */

import type { ColDef } from "ag-grid-enterprise";
import type { LookupOption } from "./column-factories";
import { createNumericColumn } from "./column-factories";

/**
 * Check if a sample row is a QAQC sample
 */
export function isQaqcSample(data: any): boolean {
	if (!data) return false;
	const classification = data.SampleClassification || data.QCClassification || "";
	return ["BLK", "STD", "PREPDUP", "FDUP", "DUP"].includes(classification);
}

/**
 * Sample-specific column bundles
 */
export const SAMPLE_COLUMNS = {
	/** Sample identification bundle (SampleNm, RodNo) */
	identification: (isReadOnly = false): ColDef[] => [
		{
			field: "SampleNm",
			headerName: "Sample ID",
			minWidth: 160,
			width: 160,
			pinned: "left",
			editable: (params: any) => {
				if (params.data && params.data.RowStatus > 0) return false;
				return !isReadOnly;
			},
			filter: "agTextColumnFilter",
			cellStyle: (params: any): Record<string, string | number> | null | undefined => {
					if (params.data && params.data.RowStatus > 0) return { backgroundColor: "#f5f5f5" };
					if (isQaqcSample(params.data)) return { fontWeight: "bold", color: "#d48806" };
					return null;
				},
		},
		{
			field: "RodNo",
			headerName: "Rod #",
			width: 80,
			editable: !isReadOnly,
		},
	],

	/** Interval length (calculated, read-only) */
	intervalLength: (): ColDef => ({
		headerName: "Interval (m)",
		width: 100,
		valueGetter: (params: any) => {
			const from = params.data?.DepthFrom;
			const to = params.data?.DepthTo;
			if (from != null && to != null) return (to - from).toFixed(2);
			return "";
		},
		editable: false,
		type: "numericColumn",
		cellStyle: { textAlign: "right" },
	}),

	/** QAQC classification column (read-only) */
	classification: (): ColDef => ({
		field: "SampleClassification",
		headerName: "QC Type",
		width: 100,
		editable: false,
		cellStyle: (params: any) => {
			if (isQaqcSample(params.data)) {
				return { backgroundColor: "#fff7e6", fontWeight: "bold" };
			}
			return undefined;
		},
	}),

	/** QAQC reference column (StandardId or OriginalSampleNm) */
	qaqcReference: (standardOptions: LookupOption[], blankOptions: LookupOption[], isReadOnly = false): ColDef => ({
		headerName: "QC Reference",
		width: 140,
		valueGetter: (params: any) => {
			const data = params.data;
			if (!data) return "";
			if (data.SampleClassification === "STD") return data.StandardId || "";
			if (data.SampleClassification === "BLK") return data.StandardId || "BLANK";
			if (["PREPDUP", "FDUP"].includes(data.SampleClassification || "")) return data.OriginalSampleNm || "";
			return "";
		},
		editable: (params: any) => {
			if (isReadOnly) return false;
			return params.data?.SampleClassification === "STD";
		},
		cellEditor: "agRichSelectCellEditor",
		cellEditorParams: (params: any) => {
			if (params.data?.SampleClassification === "STD") {
				return { values: standardOptions.map(o => o.value) };
			}
			return { values: [] };
		},
	}),

	/** Weight columns bundle */
	weights: (isReadOnly = false): ColDef[] => [
		createNumericColumn("SampleWeight", "Weight (kg)", isReadOnly, 3, 110),
		createNumericColumn("WetWeight", "Wet Wt (kg)", isReadOnly, 3, 110),
	],

	/** Recovery columns bundle */
	recovery: (subjRecOptions: LookupOption[], isReadOnly = false): ColDef[] => [
		createNumericColumn("SampleRecovery_Pct", "Recovery %", isReadOnly, 1, 100),
		{
			field: "SubjectiveRecovery",
			headerName: "Subj. Rec",
			width: 100,
			editable: !isReadOnly,
			cellEditor: "agRichSelectCellEditor",
			cellEditorParams: { values: subjRecOptions.map(o => o.value) },
			valueFormatter: (params: any) => subjRecOptions.find(o => o.value === params.value)?.label || params.value || "",
		},
	],
};
