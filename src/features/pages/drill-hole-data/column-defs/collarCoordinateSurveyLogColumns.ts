/**
 * CollarCoordinateSurveyLog Grid Columns
 *
 * Column definitions for the CollarCoordinateSurveyLog history grid.
 * Uses AG Grid column definitions for consistent styling and behavior.
 *
 * @module drill-hole-data/column-defs
 */

import type { ColDef } from "ag-grid-enterprise";
import type { CollarCoordinateSurveyLog } from "#src/data-access/api/database/data-contracts";

/**
 * Get column definitions for CollarCoordinateSurveyLog grid
 */
export function getCollarCoordinateSurveyLogColumns(): ColDef<CollarCoordinateSurveyLog>[] {
	return [
		{
			field: "SurveyMethod",
			headerName: "Survey Method",
			width: 180,
			editable: false,
			sortable: true,
			filter: "agTextColumnFilter",
		},
		{
			field: "Easting",
			headerName: "Easting",
			width: 130,
			editable: false,
			type: "numericColumn",
			valueFormatter: (params) => {
				if (params.value == null) return "";
				return Number(params.value).toFixed(7);
			},
		},
		{
			field: "Northing",
			headerName: "Northing",
			width: 130,
			editable: false,
			type: "numericColumn",
			valueFormatter: (params) => {
				if (params.value == null) return "";
				return Number(params.value).toFixed(7);
			},
		},
		{
			field: "RL",
			headerName: "RL (Elevation)",
			width: 130,
			editable: false,
			type: "numericColumn",
			valueFormatter: (params) => {
				if (params.value == null) return "";
				return Number(params.value).toFixed(4);
			},
		},
		{
			field: "Grid",
			headerName: "Grid System",
			width: 120,
			editable: false,
			sortable: true,
			filter: "agTextColumnFilter",
		},
		{
			field: "SurveyOnDt",
			headerName: "Survey Date",
			width: 120,
			editable: false,
			sortable: true,
			valueFormatter: (params) => {
				if (!params.value) return "";
				const date = new Date(params.value);
				return date.toLocaleDateString("en-US", {
					year: "numeric",
					month: "short",
					day: "numeric",
				});
			},
		},
		{
			field: "SurveyBy",
			headerName: "Surveyed By",
			width: 120,
			editable: false,
			sortable: true,
			filter: "agTextColumnFilter",
		},
		{
			field: "SurveyCompany",
			headerName: "Company",
			width: 140,
			editable: false,
			sortable: true,
			filter: "agTextColumnFilter",
		},
		{
			field: "Instrument",
			headerName: "Instrument",
			width: 120,
			editable: false,
			sortable: true,
			filter: "agTextColumnFilter",
		},
		{
			field: "Validated",
			headerName: "Valid",
			width: 80,
			editable: false,
			type: "numericColumn",
			cellRenderer: (params: { value: any; }) => {
				return params.value ? "✓" : "✗";
			},
		},
		{
			field: "Priority",
			headerName: "Priority",
			width: 80,
			editable: false,
			type: "numericColumn",
		},
		{
			field: "RLSource",
			headerName: "RL Source",
			width: 100,
			editable: false,
			sortable: true,
			filter: "agTextColumnFilter",
		},
		{
			field: "Comments",
			headerName: "Comments",
			width: 200,
			editable: false,
			sortable: false,
			filter: "agTextColumnFilter",
			tooltipField: "Comments",
		},
	];
}
