/**
 * DrillPatternListView Component
 *
 * List view for drill patterns with AG Grid, pagination, filtering, and search.
 * Includes program filter dropdown.
 *
 * Migrated from Migrate/src/pages/drill-pattern/views/DrillPatternListView.tsx
 * - Replaced drillProgramService import → drillProgramService from domain module
 * - Replaced getCommonGridProps → inline defaults
 * - Replaced safeCellRenderer → inline
 * - All data through stores → dataLayer
 */

import { Alert, Button, Input, Select, Space, Spin } from "antd";
import type { DrillPattern, DrillProgram } from "../../../../data-access/api/database/data-contracts";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import React, { useCallback, useEffect, useMemo, useState } from "react";

import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-enterprise";
import { drillProgramService } from "../../../../data-access/domain/drill-program";
import { useDrillPatternList } from "../hooks";
import { useDrillPatternStore } from "../store/drill-pattern-store";
import { useNavigate } from "react-router";

function safeCellRenderer(renderer: (params: any) => any) {
	return (params: any) => {
		try { if (!params.data) return null; return renderer(params); }
		catch { return "Error"; }
	};
}

export const DrillPatternListView: React.FC = () => {
	const navigate = useNavigate();
	const { patterns, isLoading, error, pagination, programFilter, loadPage } = useDrillPatternList();
	const { searchQuery, setSearchQuery, setProgramFilter, applyFilters } = useDrillPatternStore();
	const [programs, setPrograms] = useState<DrillProgram[]>([]);
	const [loadingPrograms, setLoadingPrograms] = useState(false);

	useEffect(() => {
		const loadPrograms = async () => {
			setLoadingPrograms(true);
			try {
				const response = await drillProgramService.findAll(1, 1000);
				const data = Array.isArray(response.data) ? response.data : [];
				setPrograms(data);
			} catch (error) {
				console.error("[DrillPatternListView] Failed to load programs:", error);
			} finally {
				setLoadingPrograms(false);
			}
		};
		loadPrograms();
	}, []);

	const handleSearch = useCallback((value: string) => {
		setSearchQuery(value);
		const timer = setTimeout(() => applyFilters(), 500);
		return () => clearTimeout(timer);
	}, [setSearchQuery, applyFilters]);

	const handleProgramFilterChange = useCallback((programId: string | null) => {
		setProgramFilter(programId);
		applyFilters();
	}, [setProgramFilter, applyFilters]);

	const columnDefs: ColDef<DrillPattern>[] = useMemo(() => [
		{
			headerName: "Pattern Name", field: "DrillPattern", width: 200,
			cellRenderer: safeCellRenderer((params: any) => (
				<a href="#" onClick={(e) => { e.preventDefault(); navigate(`/drill-pattern/${params.data.DrillPatternId}`); }}>
					{params.value || "N/A"}
				</a>
			)),
		},
		{ headerName: "Pattern Code", field: "DrillPatternCode", width: 150 },
		{ headerName: "Drill Program", field: "DrillProgram", width: 180 },
		{ headerName: "Organization", field: "Organization", width: 150 },
		{ headerName: "Target", field: "Target", width: 150 },
		{ headerName: "Pattern Type", field: "DrillPatternType", width: 150 },
		{ headerName: "Spacing X (m)", field: "SpacingX", width: 130, valueFormatter: (p: any) => p.value != null ? p.value.toFixed(2) : "N/A" },
		{ headerName: "Spacing Y (m)", field: "SpacingY", width: 130, valueFormatter: (p: any) => p.value != null ? p.value.toFixed(2) : "N/A" },
		{ headerName: "Orientation (°)", field: "Orientation", width: 130, valueFormatter: (p: any) => p.value != null ? p.value.toFixed(1) : "N/A" },
		{ headerName: "Created By", field: "CreatedBy", width: 150 },
		{ headerName: "Created On", field: "CreatedOnDt", width: 150, valueFormatter: (p: any) => p.value ? new Date(p.value).toLocaleDateString() : "N/A" },
	], [navigate]);

	if (error) {
		return (
			<div style={{ padding: 24 }}>
				<Alert message="Error Loading Patterns" description={error} type="error" showIcon
					action={<Button onClick={() => window.location.reload()}>Refresh</Button>} />
			</div>
		);
	}

	return (
		<div style={{ padding: 24, height: "100%", display: "flex", flexDirection: "column" }}>
			<div style={{ marginBottom: 16 }}>
				<Space style={{ width: "100%", justifyContent: "space-between" }}>
					<h1 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Drill Patterns</h1>
					<Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/drill-pattern/new")}>
						Create Pattern
					</Button>
				</Space>
			</div>

			<div style={{ marginBottom: 16 }}>
				<Space wrap>
					<Input placeholder="Search patterns..." prefix={<SearchOutlined />} value={searchQuery}
						onChange={e => handleSearch(e.target.value)} style={{ width: 300 }} allowClear />
					<Select placeholder="Filter by Program" style={{ width: 250 }} value={programFilter}
						onChange={handleProgramFilterChange} allowClear showSearch optionFilterProp="children" loading={loadingPrograms}>
						{programs.map(program => (
							<Select.Option key={program.DrillProgramId} value={program.DrillProgram}>
								{program.DrillProgram}
							</Select.Option>
						))}
					</Select>
				</Space>
			</div>

			{isLoading && patterns.length === 0 && (
				<div style={{ textAlign: "center", padding: 40 }}>
					<Spin size="large" /><p style={{ marginTop: 16 }}>Loading drill patterns...</p>
				</div>
			)}

			{(!isLoading || patterns.length > 0) && (
				<div style={{ flex: 1, minHeight: 400 }}>
					<AgGridReact rowData={patterns} columnDefs={columnDefs}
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

			{!isLoading && patterns.length === 0 && (
				<div style={{ textAlign: "center", padding: 40 }}>
					<p>{programFilter ? "No drill patterns found for the selected program." : "No drill patterns found."}</p>
					<Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/drill-pattern/new")} style={{ marginTop: 16 }}>
						Create Pattern
					</Button>
				</div>
			)}
		</div>
	);
};
// export default DrillPatternListView
