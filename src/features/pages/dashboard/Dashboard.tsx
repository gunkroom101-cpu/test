/**
 * Dashboard Component - Mission Control
 *
 * Main entry point showing active drill holes with planning and execution identifiers.
 *
 * Migrated from Migrate/src/ux/features/dashboard/Dashboard.tsx
 * - Replaced direct db.DrillHole_Collar access with dataLayer
 * - Uses dataLayer.vwCollarControllerFindAll() for online/offline support
 * - Follows existing architecture patterns
 *
 * @module features/pages/dashboard
 */

import { Card, Empty, Spin, Tabs } from "antd";
import React, { useCallback, useEffect, useState } from "react";

import type { VwCollar } from "../../../data-access/api/database/data-contracts";
import { dataLayer } from "../../../data-access/services/dbService";

type FilterType = "all" | "planned" | "inprogress" | "completed";

/**
 * CollarCard - Display card for a single drill hole
 */
const CollarCard: React.FC<{ collar: VwCollar }> = ({ collar }) => (
	<Card size="small" style={{ marginBottom: 8 }} hoverable>
		<div className="flex justify-between items-center">
			<div>
				<strong>{collar.DrillHoleId || collar.CollarId}</strong>
				<div className="text-xs text-gray-500">
					{collar.Project} / {collar.Target}
				</div>
			</div>
			<div className="text-right">
				<span className={`px-2 py-1 rounded text-xs ${collar.HoleStatus === "Completed" ? "bg-green-100 text-green-800" :
					collar.HoleStatus === "In progress" ? "bg-blue-100 text-blue-800" :
						"bg-gray-100 text-gray-800"
					}`}>
					{collar.HoleStatus || "Planned"}
				</span>
			</div>
		</div>
	</Card>
);

export function Dashboard() {
	const [activeFilter, setActiveFilter] = useState<FilterType>("all");
	const [collars, setCollars] = useState<VwCollar[]>([]);
	const [isLoading, setIsLoading] = useState(true);

	// Load collars via dataLayer (supports online/offline)
	const loadCollars = useCallback(async () => {
		setIsLoading(true);
		try {
			const response = await dataLayer.dynamicCrudControllerFindAll<VwCollar>('VwCollar', {
				filters: JSON.stringify([
					{ field: "ActiveInd", op: "eq", value: true },
				]),
			});
			setCollars(response.data);
			console.log("[Dashboard] Loaded collars:", response.data.length);
		} catch (error) {
			console.error("[Dashboard] Failed to load collars:", error);
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		loadCollars();
	}, [loadCollars]);

	// Filter drill holes based on active filter
	const filteredCollars = collars.filter((collar) => {
		if (activeFilter === "all") return true;
		if (activeFilter === "planned") return collar.HoleStatus === "Planned";
		if (activeFilter === "inprogress") return collar.HoleStatus === "In progress";
		if (activeFilter === "completed") return collar.HoleStatus === "Completed";
		return true;
	});

	const countByStatus = {
		all: collars.length,
		planned: collars.filter(p => p.HoleStatus === "Planned").length,
		inprogress: collars.filter(p => p.HoleStatus === "In progress").length,
		completed: collars.filter(p => p.HoleStatus === "Completed").length,
	};

	return (
		<div className="p-6">
			<div className="mb-4">
				<h1 className="text-2xl font-bold">🏔️ Mission Control</h1>
				<p className="text-gray-500">Drill Program Overview</p>
			</div>

			<Card
				title={`My Drill Holes (${filteredCollars.length})`}
				loading={isLoading}
				extra={
					<Tabs
						activeKey={activeFilter}
						onChange={key => setActiveFilter(key as FilterType)}
						size="small"
						items={[
							{ key: "all", label: `All (${countByStatus.all})` },
							{ key: "planned", label: `Planned (${countByStatus.planned})` },
							{ key: "inprogress", label: `In Progress (${countByStatus.inprogress})` },
							{ key: "completed", label: `Completed (${countByStatus.completed})` },
						]}
					/>
				}
			>
				{isLoading ? (
					<div className="flex items-center justify-center p-12">
						<Spin size="large" tip="Loading drill holes..." />
					</div>
				) : filteredCollars.length === 0 ? (
					<Empty description="No drill holes found" />
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						{filteredCollars.map(collar => (
							<CollarCard key={collar.CollarId} collar={collar} />
						))}
					</div>
				)}
			</Card>
		</div>
	);
}

export default Dashboard;
