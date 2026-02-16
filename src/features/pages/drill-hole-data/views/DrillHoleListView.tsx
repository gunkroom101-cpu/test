/**
 * DrillHoleListView Component
 *
 * List view for drill holes with AG Grid, status filtering, and search.
 * When a hole is selected, navigates to drill-hole-data passing the ID.
 *
 * Migrated from Migrate/src/pages/drill-hole/views/DrillHoleListView.tsx
 * - Replaced SSRM + custom adapters → dataLayer.vwCollarControllerFindAll()
 * - Replaced getCommonGridProps/safeCellRenderer → inline
 * - Replaced getStatusColors → inline
 * - Navigation: /drill-hole/{id} → loads ExistingCode drill-hole-data module
 *
 * @module features/pages/drill-hole-data/views
 */

import { Alert, Button, Input, Space, Spin, Tag } from "antd";
import React, { useCallback, useEffect, useMemo, useState } from "react";

import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-enterprise";
import type { CreateVwCollarDto } from "../../../../data-access/api/database/data-contracts";
import { ReloadOutlined } from "@ant-design/icons";
import { dataLayer } from "../../../../data-access/services/dbService";
import { useNavigate } from "react-router";

const { Search } = Input;

type HoleStatusFilter = "all" | "planned" | "inprogress" | "completed";

function getStatusColor(status: string): { bg: string; text: string } {
	const colors: Record<string, { bg: string; text: string }> = {
		"Planned": { bg: "#e6f7ff", text: "#1890ff" },
		"In progress": { bg: "#f6ffed", text: "#52c41a" },
		"Completed": { bg: "#fff7e6", text: "#faad14" },
		"Approved": { bg: "#f0f5ff", text: "#2f54eb" },
	};
	return colors[status] || { bg: "#fafafa", text: "#8c8c8c" };
}

function safeCellRenderer(renderer: (params: any) => any) {
	return (params: any) => {
		try { if (!params.data) return null; return renderer(params); }
		catch { return "Error"; }
	};
}

export function DrillHoleListView(): JSX.Element {
	const navigate = useNavigate();

	const [drillHoles, setDrillHoles] = useState<CreateVwCollarDto[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [activeFilter, setActiveFilter] = useState<HoleStatusFilter>("all");
	const [searchQuery, setSearchQuery] = useState("");

	// Load drill holes from dataLayer
	const loadDrillHoles = useCallback(async () => {
		setIsLoading(true);
		setError(null);
		try {
			const filterArray: Array<{ field: string; op: string; value: any }> = [
				{ field: "ActiveInd", op: "eq", value: true },
			];

			const response = await dataLayer.dynamicCrudControllerFindAll<CreateVwCollarDto>('VwCollar', {
				filters: JSON.stringify(filterArray),
			});
			setDrillHoles(response.data);
		} catch (err: any) {
			setError(err.message || "Failed to load drill holes");
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		loadDrillHoles();
	}, [loadDrillHoles]);

	// Filtered drill holes
	const filteredHoles = useMemo(() => {
		let filtered = drillHoles;

		// Status filter
		if (activeFilter !== "all") {
			const statusMap: Record<string, string> = {
				planned: "Planned",
				inprogress: "In progress",
				completed: "Completed",
			};
			const status = statusMap[activeFilter];
			if (status) {
				filtered = filtered.filter(h => h.HoleStatus === status);
			}
		}

		// Search filter
		if (searchQuery.trim()) {
			const q = searchQuery.toLowerCase();
			filtered = filtered.filter(h =>
				(h.CollarId || "").toLowerCase().includes(q) ||
				(h.Project || "").toLowerCase().includes(q) ||
				(h.Target || "").toLowerCase().includes(q) ||
				(h.Prospect || "").toLowerCase().includes(q) ||
				(h.Organization || "").toLowerCase().includes(q),
			);
		}

		return filtered;
	}, [drillHoles, activeFilter, searchQuery]);

	// Column definitions
	const columnDefs = useMemo<ColDef<CreateVwCollarDto>[]>(() => [
		{
			headerName: "Hole ID",
			field: "CollarId",
			width: 160,
			pinned: "left",
			filter: "agTextColumnFilter",
			floatingFilter: true,
			cellRenderer: safeCellRenderer((params: any) => (
				<a href="#" onClick={(e) => {
					e.preventDefault();
					// Navigate to drill-hole-data passing the DrillPlanId (or CollarId)
					const id = params.data.DrillPlanId || params.data.CollarId;
					console.log("[DrillHoleListView] Navigating to drill hole:", id);
					navigate(`/drill-hole/${id}`);
				}}>
					{params.value || "N/A"}
				</a>
			)),
		},
		{
			headerName: "Planned Name",
			field: "PlannedHoleNm" as any,
			width: 150,
		},
		{
			headerName: "Project",
			field: "Project",
			width: 150,
			filter: "agTextColumnFilter",
			floatingFilter: true,
		},
		{
			headerName: "Prospect",
			field: "Prospect",
			width: 150,
			filter: "agTextColumnFilter",
			floatingFilter: true,
		},
		{
			headerName: "Target",
			field: "Target",
			width: 150,
			filter: "agTextColumnFilter",
			floatingFilter: true,
		},
		{
			headerName: "Type",
			field: "HoleType",
			width: 120,
			filter: "agTextColumnFilter",
			floatingFilter: true,
		},
		{
			headerName: "Status",
			field: "HoleStatus",
			width: 130,
			filter: "agTextColumnFilter",
			floatingFilter: true,
			cellStyle: (params: any) => {
				if (!params.value) return undefined;
				const colors = getStatusColor(params.value);
				return { backgroundColor: colors.bg, color: colors.text, fontWeight: 600 };
			},
		},
		{
			headerName: "Purpose",
			field: "HolePurpose",
			width: 150,
		},
		{
			headerName: "Depth (m)",
			field: "TotalDepth",
			width: 110,
			type: "numericColumn",
			valueFormatter: (params: any) => params.value ? `${Number(params.value).toFixed(1)}m` : "",
		},
		{
			headerName: "Organization",
			field: "Organization",
			width: 150,
		},
		{
			headerName: "Modified",
			field: "ModifiedOnDt",
			width: 130,
			valueFormatter: (params: any) => params.value ? new Date(params.value).toLocaleDateString() : "",
		},
	], [navigate]);

	// Filter tabs
	const filterTabs: { key: HoleStatusFilter; label: string; color: string }[] = [
		{ key: "all", label: `All (${drillHoles.length})`, color: "#8c8c8c" },
		{ key: "planned", label: `Planned (${drillHoles.filter(h => h.HoleStatus === "Planned").length})`, color: "#1890ff" },
		{ key: "inprogress", label: `In Progress (${drillHoles.filter(h => h.HoleStatus === "In progress").length})`, color: "#52c41a" },
		{ key: "completed", label: `Completed (${drillHoles.filter(h => h.HoleStatus === "Completed").length})`, color: "#faad14" },
	];

	if (error) {
		return (
			<div style={{ padding: 24 }}>
				<Alert message="Error Loading Drill Holes" description={error} type="error" showIcon
					action={<Button onClick={loadDrillHoles}>Retry</Button>} />
			</div>
		);
	}

	return (
		<div style={{ padding: 16, height: "100%", display: "flex", flexDirection: "column" }}>
			{/* Header */}
			<div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
				<h1 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Drill Holes</h1>
				<Button icon={<ReloadOutlined />} onClick={loadDrillHoles} loading={isLoading}>
					Refresh
				</Button>
			</div>

			{/* Search and filters */}
			<div style={{ marginBottom: 16 }}>
				<Space direction="vertical" style={{ width: "100%" }} size="middle">
					<Search
						placeholder="Search by hole name, project, or target..."
						value={searchQuery}
						onChange={e => setSearchQuery(e.target.value)}
						allowClear
						style={{ width: 400 }}
					/>
					<Space size="middle">
						{filterTabs.map(tab => (
							<Tag
								key={tab.key}
								onClick={() => setActiveFilter(tab.key)}
								style={{
									fontSize: 12,
									padding: "4px 12px",
									borderRadius: 12,
									cursor: "pointer",
									border: activeFilter === tab.key ? `2px solid ${tab.color}` : "1px solid #d9d9d9",
									backgroundColor: activeFilter === tab.key ? tab.color : "#fafafa",
									color: activeFilter === tab.key ? "#fff" : "#595959",
									fontWeight: activeFilter === tab.key ? 600 : 400,
								}}
							>
								{tab.label}
							</Tag>
						))}
					</Space>
				</Space>
			</div>

			{/* Loading */}
			{isLoading && drillHoles.length === 0 && (
				<div style={{ textAlign: "center", padding: 40 }}>
					<Spin size="large" /><p style={{ marginTop: 16 }}>Loading drill holes...</p>
				</div>
			)}

			{/* AG Grid */}
			{(!isLoading || drillHoles.length > 0) && (
				<div style={{ flex: 1, width: "100%" }}>
					<AgGridReact<CreateVwCollarDto>
						rowData={filteredHoles}
						columnDefs={columnDefs}
						pagination
						paginationPageSize={100}
						paginationPageSizeSelector={[50, 100, 200, 500]}
						domLayout="normal"
						loading={isLoading}
						defaultColDef={{ resizable: true, sortable: true, filter: true }}
						getRowId={(params: any) => params.data?.CollarId || ""}
					/>
				</div>
			)}
		</div>
	);
}

export default DrillHoleListView;
