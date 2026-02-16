/**
 * DrillPlanListView Component
 *
 * List view for drill plans with AG Grid, status filtering, and search.
 *
 * Migrated from Migrate/src/pages/drill-plan/views/DrillPlanListView.tsx
 * - Uses useDrillPlanStore which routes through dataLayer
 * - Removed SSRM (server-side row model) - uses client-side data from dataLayer
 * - All data through store → dataLayer → online/offline
 *
 * @module features/pages/drill-plan/views
 */

import { Alert, Button, Input, Space, Spin, Tag } from "antd";
import { PlusOutlined, ReloadOutlined, SearchOutlined } from "@ant-design/icons";
import React, { useCallback, useMemo, useState } from "react";

import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-enterprise";
import type { VwDrillPlan } from "../../../../data-access/api/database/data-contracts";
import { useDrillPlanList } from "../hooks";
import { useDrillPlanStore, type DrillPlanFilterType } from "../store/drill-plan-store";
import { useNavigate } from "react-router";

function safeCellRenderer(renderer: (params: any) => any) {
	return (params: any) => {
		try { if (!params.data) return null; return renderer(params); }
		catch { return "Error"; }
	};
}

function getStatusColor(status: string): string {
	const colors: Record<string, string> = {
		"Planned": "blue",
		"In progress": "processing",
		"Completed": "green",
		"Approved": "success",
		"Cancelled": "default",
	};
	return colors[status] || "default";
}

const STATUS_TABS: { key: DrillPlanFilterType; label: string }[] = [
	{ key: "all", label: "All" },
	{ key: "planned", label: "Planned" },
	{ key: "inprogress", label: "In Progress" },
	{ key: "completed", label: "Completed" },
	{ key: "approved", label: "Approved" },
];

export const DrillPlanListView: React.FC = () => {
	const navigate = useNavigate();
	const { plans, isLoading, error, pagination, activeFilter } = useDrillPlanList();
	const { searchQuery, setSearchQuery, setActiveFilter, refreshPlans } = useDrillPlanStore();

	const handleSearch = useCallback((value: string) => {
		setSearchQuery(value);
		const timer = setTimeout(() => refreshPlans(), 500);
		return () => clearTimeout(timer);
	}, [setSearchQuery, refreshPlans]);

	const columnDefs = useMemo<ColDef<VwDrillPlan>[]>(() => [
		{
			headerName: "Hole Name", field: "HoleNm", width: 160, pinned: "left",
			cellRenderer: safeCellRenderer((params: any) => (
				<a href="#" onClick={(e) => { e.preventDefault(); navigate(`/drill-plan/${params.data.DrillPlanId}`); }}>
					{params.value || params.data.PlannedHoleNm || "N/A"}
				</a>
			)),
		},
		{ headerName: "Planned Name", field: "PlannedHoleNm", width: 160 },
		{
			headerName: "Status", field: "HoleStatus", width: 130,
			cellRenderer: safeCellRenderer((params: any) => (
				<Tag color={getStatusColor(params.value)}>{params.value || "Unknown"}</Tag>
			)),
		},
		{ headerName: "Project", field: "Project", width: 150 },
		{ headerName: "Target", field: "Target", width: 150 },
		{ headerName: "Organization", field: "Organization", width: 150 },
		{ headerName: "Drill Type", field: "DrillType", width: 120 },
		{ headerName: "Pattern", field: "DrillPattern", width: 150 },
		{ headerName: "Planned By", field: "PlannedBy", width: 130 },
		{
			headerName: "Depth (m)", field: "PlannedTotalDepth", width: 110, type: "numericColumn",
			valueFormatter: (p: any) => p.value != null ? Number(p.value).toFixed(1) : "",
		},
		{
			headerName: "Modified", field: "ModifiedOnDt", width: 130,
			valueFormatter: (p: any) => p.value ? new Date(p.value).toLocaleDateString() : "",
		},
	], [navigate]);

	if (error) {
		return (
			<div style={{ padding: 24 }}>
				<Alert message="Error Loading Plans" description={error} type="error" showIcon
					action={<Button onClick={() => refreshPlans()}>Retry</Button>} />
			</div>
		);
	}

	return (
		<div style={{ padding: 24, height: "100%", display: "flex", flexDirection: "column" }}>
			{/* Header */}
			<div style={{ marginBottom: 16 }}>
				<Space style={{ width: "100%", justifyContent: "space-between" }}>
					<h1 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Drill Plans</h1>
					<Space>
						<Button icon={<ReloadOutlined />} onClick={() => refreshPlans()} loading={isLoading}>
							Refresh
						</Button>
						<Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/drill-plan/new")}>
							Create Plan
						</Button>
					</Space>
				</Space>
			</div>

			{/* Status Filter Tabs */}
			<div style={{ marginBottom: 16 }}>
				<Space>
					{STATUS_TABS.map(tab => (
						<Button key={tab.key}
							type={activeFilter === tab.key ? "primary" : "default"}
							size="small"
							onClick={() => setActiveFilter(tab.key)}>
							{tab.label}
						</Button>
					))}
				</Space>
			</div>

			{/* Search */}
			<div style={{ marginBottom: 16 }}>
				<Input placeholder="Search plans..." prefix={<SearchOutlined />} value={searchQuery}
					onChange={e => handleSearch(e.target.value)} style={{ width: 400 }} allowClear />
			</div>

			{/* Loading */}
			{isLoading && plans.length === 0 && (
				<div style={{ textAlign: "center", padding: 40 }}>
					<Spin size="large" /><p style={{ marginTop: 16 }}>Loading drill plans...</p>
				</div>
			)}

			{/* Grid */}
			{(!isLoading || plans.length > 0) && (
				<div style={{ flex: 1, minHeight: 400 }}>
					<AgGridReact<VwDrillPlan> rowData={plans} columnDefs={columnDefs}
						pagination paginationPageSize={50}
						paginationPageSizeSelector={[20, 50, 100, 200]}
						domLayout="normal" loading={isLoading}
						defaultColDef={{ resizable: true, sortable: true, filter: true }}
						getRowId={(params: any) => params.data?.DrillPlanId || ""}
					/>
				</div>
			)}

			{!isLoading && plans.length === 0 && (
				<div style={{ textAlign: "center", padding: 40 }}>
					<p>No drill plans found for the current filter.</p>
				</div>
			)}
		</div>
	);
};
export default DrillPlanListView
