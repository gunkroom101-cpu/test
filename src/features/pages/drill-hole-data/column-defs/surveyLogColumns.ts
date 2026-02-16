/**
 * Survey Log Column Definitions for AG Grid
 *
 * Provides column configuration for the SurveyGrid component.
 * Includes a custom CollisionIndicator cell renderer for the Depth column
 * and conditional styling for unusual values.
 *
 * @module drill-hole-data/column-defs/surveyLogColumns
 */

import type { CellClassParams, ColDef, ValueFormatterParams } from "ag-grid-enterprise";

import { SurveyLog } from "#src/data-access/api/database/data-contracts.js";
import { createActionColumn } from "../utils/action-column";
import type { ActionHeaderParams } from "../components/ActionHeaderComponent";

// import type { SurveyLog } from "../types/data-contracts";

// ============================================================================
// Column Factory
// ============================================================================

/**
 * Get column definitions for the SurveyLog grid.
 *
 * @param options.showSurveyName  - Include the parent survey name column
 *                                  (used in "Current" / union view)
 * @param options.showStatus      - Include the ActiveInd status column
 * @param options.showActions     - Include the action column (resolve button)
 * @param options.actionColumnParams - Callbacks for the action column header (+/- buttons)
 */
export function getSurveyLogColumns(options?: {
	showSurveyName?: boolean;
	showStatus?: boolean;
	showActions?: boolean;
	actionColumnParams?: ActionHeaderParams<SurveyLog>;
}): ColDef<SurveyLog>[] {
	const {
		showSurveyName = true,
		showStatus = true,
		showActions = false,
		actionColumnParams,
	} = options ?? {};

	const columns: ColDef<SurveyLog>[] = [];

	// Add action column first if params provided
	console.log("[surveyLogColumns] 🔧 actionColumnParams:", {
		hasParams: !!actionColumnParams,
		hasOnAdd: !!actionColumnParams?.onAdd,
		hasOnDelete: !!actionColumnParams?.onDelete,
	});
	if (actionColumnParams) {
		const actionCol = createActionColumn(actionColumnParams);
		console.log("[surveyLogColumns] ✅ Action column created:", {
			colId: actionCol.colId,
			headerComponent: !!actionCol.headerComponent,
			checkboxSelection: actionCol.checkboxSelection,
		});
		columns.push(actionCol);
	}

	// --------------------------------------------------
	// Depth (pinned, with collision indicator)
	// --------------------------------------------------
	columns.push({
		headerName: "Depth (m)",
		field: "Depth",
		width: 140,
		pinned: "left",
		editable: true,
		type: "numericColumn",
		sort: "asc",
		valueFormatter: numFmt(2),
		cellClassRules: {
			"bg-amber-50 font-semibold text-amber-800": (params: CellClassParams<SurveyLog>) => {
				// Collision indicator — the grid's getRowClass handles the row,
				// but this highlights just the Depth cell more intensely.
				return (params.data as any)?._hasCollision === true;
			},
		},
	});

	// --------------------------------------------------
	// Parent Survey Name (union view only)
	// --------------------------------------------------
	if (showSurveyName) {
		columns.push({
			headerName: "Survey",
			field: "SurveyId" as any,
			width: 140,
			editable: false,
			valueGetter: (params) => {
				// The enriched row will carry _surveyName from the hook
				return (params.data as any)?._surveyName ?? params.data?.SurveyId ?? "";
			},
		});
	}

	// --------------------------------------------------
	// Core survey measurements
	// --------------------------------------------------
	columns.push(
		{
			headerName: "Dip (°)",
			field: "Dip",
			width: 110,
			editable: true,
			type: "numericColumn",
			valueFormatter: numFmt(2),
			cellClassRules: {
				"bg-yellow-50 text-yellow-800": (params: CellClassParams<SurveyLog>) => {
					// Highlight unusual positive dip (upward drilling)
					const val = params.value as number | undefined;
					return val !== undefined && val !== null && val > 0;
				},
			},
		},
		{
			headerName: "Azimuth UTM (°)",
			field: "AzimuthUTM",
			width: 140,
			editable: true,
			type: "numericColumn",
			valueFormatter: numFmt(2),
		},
		{
			headerName: "Azimuth Mag (°)",
			field: "AzimuthMagnetic",
			width: 140,
			editable: true,
			type: "numericColumn",
			valueFormatter: numFmt(2),
		},
		{
			headerName: "Dip Deviation",
			field: "DipDeviation",
			width: 120,
			editable: true,
			type: "numericColumn",
			valueFormatter: numFmt(2),
		},
		{
			headerName: "Az. Deviation",
			field: "AzimuthDeviation",
			width: 130,
			editable: true,
			type: "numericColumn",
			valueFormatter: numFmt(2),
		},
	);

	// --------------------------------------------------
	// Instrument & Operator
	// --------------------------------------------------
	columns.push(
		{
			headerName: "Method",
			field: "DownHoleSurveyMethod",
			width: 160,
			editable: true,
		},
		{
			headerName: "Instrument",
			field: "SurveyInstrument",
			width: 150,
			editable: true,
		},
		{
			headerName: "Operator",
			field: "SurveyOperator",
			width: 140,
			editable: true,
		},
		{
			headerName: "Company",
			field: "SurveyCompany",
			width: 140,
			editable: true,
		},
	);

	// --------------------------------------------------
	// Magnetic fields
	// --------------------------------------------------
	columns.push(
		{
			headerName: "Mag. Strength",
			field: "MagneticFieldStrength",
			width: 130,
			editable: true,
			type: "numericColumn",
			valueFormatter: numFmt(2),
		},
		{
			headerName: "Mag. Inclination",
			field: "MagneticInclination",
			width: 140,
			editable: true,
			type: "numericColumn",
			valueFormatter: numFmt(2),
		},
		{
			headerName: "Mag. Status",
			field: "MagneticStatus",
			width: 120,
			editable: true,
		},
	);

	// --------------------------------------------------
	// Dates & metadata
	// --------------------------------------------------
	columns.push(
		{
			headerName: "Surveyed Date",
			field: "SurveyedOnDt",
			width: 140,
			editable: false,
			valueFormatter: dateFmt,
		},
		{
			headerName: "Reliability",
			field: "SurveyReliability",
			width: 120,
			editable: true,
		},
		{
			headerName: "Grid",
			field: "Grid",
			width: 100,
			editable: true,
		},
		{
			headerName: "Data Source",
			field: "DataSource",
			width: 120,
			editable: false,
		},
	);

	// --------------------------------------------------
	// Status column
	// --------------------------------------------------
	if (showStatus) {
		columns.push({
			headerName: "Status",
			field: "ActiveInd",
			width: 110,
			editable: false,
			cellClass: (params: CellClassParams<SurveyLog>) => {
				return params.value === false
					? "text-gray-500 italic"
					: "text-green-700 font-medium";
			},
			valueFormatter: (params: ValueFormatterParams<SurveyLog>) => {
				return params.value === false ? "Superseded" : "Active";
			},
		});
	}

	// --------------------------------------------------
	// Comments
	// --------------------------------------------------
	columns.push({
		headerName: "Comments",
		field: "Comments",
		width: 200,
		editable: true,
	});

	return columns;
}

// ============================================================================
// Formatter Helpers
// ============================================================================

/** Create a numeric value formatter with N decimal places */
function numFmt(decimals: number) {
	return (params: ValueFormatterParams): string => {
		const val = params.value;
		if (val === undefined || val === null || val === "") return "";
		const num = Number(val);
		return Number.isNaN(num) ? String(val) : num.toFixed(decimals);
	};
}

/** Date formatter: ISO → locale date string */
function dateFmt(params: ValueFormatterParams): string {
	if (!params.value) return "";
	try {
		return new Date(params.value).toLocaleDateString();
	} catch {
		return String(params.value);
	}
}
