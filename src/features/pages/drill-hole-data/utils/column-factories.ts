/**
 * AG Grid Column Definition Factories
 *
 * Reusable factory functions for creating standardized AG Grid column definitions.
 * Eliminates repetitive column definition code and ensures consistency across grids.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/column-factories.ts
 * No changes needed - pure AG Grid utilities with no data layer dependencies.
 *
 * @module drill-hole-data/utils
 */

import type { ColDef } from "ag-grid-enterprise";

export interface LookupOption {
	value: string;
	label: string;
}

/** Creates a standardized person lookup column */
export function createPersonColumn(
	field: string, headerName: string, options: LookupOption[], isReadOnly = false,
): ColDef {
	return {
		headerName, field, minWidth: 140, width: 140, editable: !isReadOnly,
		cellEditor: "agRichSelectCellEditor",
		cellEditorParams: {
			values: options.map(opt => opt.value),
			formatValue: (value: string) => options.find(opt => opt.value === value)?.label || value,
		},
		filter: "agSetColumnFilter",
		filterParams: { excelMode: "windows", values: options.map(opt => opt.value) },
		valueFormatter: params => options.find(opt => opt.value === params.value)?.label || params.value || "",
	};
}

/** Creates a standardized date column */
export function createDateColumn(field: string, headerName: string, isReadOnly = false): ColDef {
	return {
		headerName, field, minWidth: 130, width: 130, editable: !isReadOnly,
		cellDataType: "date", filter: "agDateColumnFilter",
		valueFormatter: params => {
			if (!params.value) return "";
			const date = typeof params.value === "string" ? new Date(params.value) : params.value;
			return date.toLocaleDateString("en-CA");
		},
		valueParser: params => {
			if (!params.newValue) return params.newValue;
			return new Date(params.newValue).toISOString().split("T")[0];
		},
	};
}

/** Creates a depth column with validation highlighting */
export function createDepthColumn(
	field: "DepthFrom" | "DepthTo", isReadOnly = false, compareField?: "DepthFrom" | "DepthTo",
): ColDef {
	return {
		field, headerName: field === "DepthFrom" ? "Depth From (m)" : "Depth To (m)",
		width: 130, type: "numericColumn", editable: !isReadOnly,
		cellEditor: "agNumberCellEditor", cellEditorParams: { min: 0, precision: 2 },
		valueFormatter: params => params.value == null ? "" : Number(params.value).toFixed(2),
		cellStyle: params => {
			const style: any = { textAlign: "right" };
			if (compareField && params.data) {
				const current = params.data[field];
				const compare = params.data[compareField];
				if (field === "DepthTo" && current && compare && current <= compare) {
					style.backgroundColor = "#fff3cd";
					style.color = "#856404";
				}
			}
			return style;
		},
	};
}

/** Creates a standardized lookup column */
export function createLookupColumn(
	field: string, headerName: string, options: LookupOption[], isReadOnly = false, width = 150,
): ColDef {
	return {
		headerName, field, width, editable: !isReadOnly,
		cellEditor: "agRichSelectCellEditor",
		cellEditorParams: { values: options.map(opt => opt.value) },
		valueFormatter: params => {
			if (!params.value) return "";
			return options.find(opt => opt.value === params.value)?.label || params.value;
		},
	};
}

/** Creates a text area column for comments */
export function createTextAreaColumn(
	field: string, headerName: string, isReadOnly = false, maxLength = 500,
): ColDef {
	return {
		field, headerName, minWidth: 250, flex: 1, editable: !isReadOnly,
		cellEditor: "agLargeTextCellEditor", cellEditorPopup: true,
		autoHeight: true, wrapText: true, filter: "agTextColumnFilter",
		cellEditorParams: { maxLength, rows: 4, cols: 50 },
	};
}

/** Creates a numeric column with formatting */
export function createNumericColumn(
	field: string, headerName: string, isReadOnly = false, decimalPlaces = 2, width = 120,
): ColDef {
	return {
		field, headerName, width, type: "numericColumn", editable: !isReadOnly,
		cellEditor: "agNumberCellEditor", cellEditorParams: { min: 0, precision: decimalPlaces },
		valueFormatter: params => params.value == null ? "" : Number(params.value).toFixed(decimalPlaces),
		cellStyle: { textAlign: "right" },
	};
}
