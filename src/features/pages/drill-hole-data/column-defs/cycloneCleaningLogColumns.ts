import type { ColDef } from "ag-grid-enterprise";

export const cycloneCleaningLogColumns: ColDef[] = [
	{
		headerName: "Action",
		field: "action",
		width: 80,
		pinned: "left",
		cellRenderer: () => '<span class="text-red-500 cursor-pointer">🗑️</span>',
	},
	{
		headerName: "Depth",
		field: "Depth",
		width: 100,
		cellClass: "font-mono bg-slate-100",
		valueFormatter: (params) => params.value?.toFixed(2) || "",
	},
	{
		headerName: "Rod #",
		field: "Rod_Number",
		width: 80,
		cellClass: "font-mono",
	},
	{
		headerName: "Logged By",
		field: "LoggedBy",
		width: 120,
	},
	{
		headerName: "Logged Date",
		field: "LoggedDt",
		width: 140,
		valueFormatter: (params) => {
			if (!params.value) return "";
			return new Date(params.value).toISOString().split('T')[0];
		},
	},
	{
		headerName: "Comments",
		field: "Comments",
		width: 200,
		flex: 1,
	},
	{
		headerName: "",
		field: "actions",
		width: 50,
		pinned: "right",
		cellRenderer: () => '<i class="fa-solid fa-chevron-right text-slate-300"></i>',
	},
];
