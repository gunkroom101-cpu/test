/**
 * DrillProgramListView Component
 *
 * List view for drill programs with AG Grid, pagination, filtering, and search.
 *
 * Migrated from Migrate/src/pages/drill-program/views/DrillProgramListView.tsx
 * - All data through drillProgramStore → drillProgramService → dataLayer
 */

import { Alert, Button, Input, Space, Spin } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import React, { useCallback, useMemo } from "react";

import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-enterprise";
import type { DrillProgram } from "../../../../data-access/api/database/data-contracts";
import { useDrillProgramList } from "../hooks";
import { useDrillProgramStore } from "../store/drill-program-store";
import { useNavigate } from "react-router";

function safeCellRenderer(renderer: (params: any) => any) {
	return (params: any) => {
		try { if (!params.data) return null; return renderer(params); }
		catch { return "Error"; }
	};
}

export const DrillProgramListView: React.FC = () => {
	const navigate = useNavigate();
	const { programs, isLoading, error, pagination, loadPage } = useDrillProgramList();
	const { searchQuery, setSearchQuery, applyFilters } = useDrillProgramStore();

	const handleSearch = useCallback((value: string) => {
		setSearchQuery(value);
		const timer = setTimeout(() => applyFilters(), 500);
		return () => clearTimeout(timer);
	}, [setSearchQuery, applyFilters]);

	const columnDefs: ColDef<DrillProgram>[] = useMemo(() => [
		{
			headerName: "Program Name", field: "DrillProgram", width: 200,
			cellRenderer: safeCellRenderer((params: any) => (
				<a href="#" onClick={(e) => { e.preventDefault(); navigate(`/drill-program/${params.data.DrillProgramId}`); }}>
					{params.value || "N/A"}
				</a>
			)),
		},
		{ headerName: "Program Code", field: "ProgramCode", width: 150 },
		{ headerName: "Organization", field: "Organization", width: 150 },
		{ headerName: "Project", field: "Project", width: 150 },
		{ headerName: "Status", field: "Status", width: 120 },
		{ headerName: "Contractor", field: "Contractor", width: 150 },
		{ headerName: "Rig Type", field: "RigType", width: 120 },
		{ headerName: "Program Type", field: "ProgramType", width: 130 },
		{ headerName: "Planned Start", field: "PlannedStart", width: 130, valueFormatter: (p: any) => p.value ? new Date(p.value).toLocaleDateString() : "N/A" },
		{ headerName: "Planned End", field: "PlannedEnd", width: 130, valueFormatter: (p: any) => p.value ? new Date(p.value).toLocaleDateString() : "N/A" },
		{ headerName: "Budget", field: "Budget", width: 120, valueFormatter: (p: any) => p.value != null ? `$${Number(p.value).toLocaleString()}` : "N/A" },
		{ headerName: "Created By", field: "CreatedBy", width: 150 },
	], [navigate]);

	if (error) {
		return (
			<div style={{ padding: 24 }}>
				<Alert message="Error Loading Programs" description={error} type="error" showIcon
					action={<Button onClick={() => window.location.reload()}>Refresh</Button>} />
			</div>
		);
	}

	return (
		<div style={{ padding: 24, height: "100%", display: "flex", flexDirection: "column" }}>
			<div style={{ marginBottom: 16 }}>
				<Space style={{ width: "100%", justifyContent: "space-between" }}>
					<h1 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Drill Programs</h1>
					<Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/drill-program/new")}>
						Create Program
					</Button>
				</Space>
			</div>

			<div style={{ marginBottom: 16 }}>
				<Input placeholder="Search programs..." prefix={<SearchOutlined />} value={searchQuery}
					onChange={e => handleSearch(e.target.value)} style={{ width: 300 }} allowClear />
			</div>

			{isLoading && programs.length === 0 && (
				<div style={{ textAlign: "center", padding: 40 }}>
					<Spin size="large" /><p style={{ marginTop: 16 }}>Loading drill programs...</p>
				</div>
			)}

			{(!isLoading || programs.length > 0) && (
				<div style={{ flex: 1, minHeight: 400 }}>
					<AgGridReact rowData={programs} columnDefs={columnDefs}
						pagination paginationPageSize={pagination.take}
						paginationPageSizeSelector={[10, 20, 50, 100]}
						domLayout="normal" loading={isLoading}
						defaultColDef={{ resizable: true, sortable: true, filter: true }}
						onPaginationChanged={(params) => {
							const currentPage = params.api.paginationGetCurrentPage() + 1;
							const pageSize = params.api.paginationGetPageSize();
							if (currentPage !== pagination.page || pageSize !== pagination.take) {
								loadPage(currentPage, pageSize);
							}
						}}
					/>
				</div>
			)}

			{!isLoading && programs.length === 0 && (
				<div style={{ textAlign: "center", padding: 40 }}>
					<p>No drill programs found.</p>
					<Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/drill-program/new")} style={{ marginTop: 16 }}>
						Create Program
					</Button>
				</div>
			)}
		</div>
	);
};
// export default DrillProgramListView
