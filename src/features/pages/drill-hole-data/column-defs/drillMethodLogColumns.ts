import type { ColDef } from "ag-grid-enterprise";

export const drillMethodLogColumns: ColDef[] = [
	{
		headerName: "Action",
		field: "action",
		width: 80,
		pinned: "left",
		cellRenderer: () => '<span class="text-red-500 cursor-pointer">🗑️</span>',
	},
	{
		headerName: "From (m)",
		field: "DepthFrom",
		width: 100,
		cellClass: "font-mono bg-slate-100",
		valueFormatter: (params) => params.value?.toFixed(2) || "",
	},
	{
		headerName: "To (m)",
		field: "DepthTo",
		width: 100,
		cellClass: "font-mono bg-slate-100 font-bold text-blue-600",
		valueFormatter: (params) => params.value?.toFixed(2) || "",
	},
	{
		headerName: "Drill Company",
		field: "DrillCompany",
		width: 140,
	},
	{
		headerName: "Drill Size",
		field: "DrillSize",
		width: 120,
	},
	{
		headerName: "Drill Type",
		field: "DrillType",
		width: 120,
	},
	{
		headerName: "Sample Type",
		field: "SampleType",
		width: 120,
	},
	{
		headerName: "Start Date",
		field: "StartDt",
		width: 120,
		valueFormatter: (params) => {
			if (!params.value) return "";
			return new Date(params.value).toISOString().split('T')[0];
		},
	},
	{
		headerName: "End Date",
		field: "EndDt",
		width: 120,
		valueFormatter: (params) => {
			if (!params.value) return "";
			return new Date(params.value).toISOString().split('T')[0];
		},
	},
	{
		headerName: "",
		field: "actions",
		width: 50,
		pinned: "right",
		cellRenderer: () => '<i class="fa-solid fa-chevron-right text-slate-300"></i>',
	},
];
