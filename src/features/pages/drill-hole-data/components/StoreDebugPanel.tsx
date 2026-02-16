/**
 * StoreDebugPanel Component
 *
 * Debug component for displaying drill-hole-data store state and status.
 * Shows all sections, their dirty state, row counts, and current navigation state.
 *
 * @module drill-hole-data/components
 */

import { Badge, Button, Card, Divider, Space, Tag, Typography } from "antd";
import {
	CheckCircleOutlined,
	ClockCircleOutlined,
	CodeOutlined,
	DatabaseOutlined,
	EyeOutlined,
	SyncOutlined,
	WarningOutlined,
} from "@ant-design/icons";
import React, { useMemo, useState } from "react";

import { SectionKey } from "../types/data-contracts";
import { useDrillHoleDataStore } from "../store";

const { Text } = Typography;

// ========================================================================
// Types
// ========================================================================

interface SectionDebugInfo {
	key: string;
	name: string;
	dataCount: number;
	isDirty: boolean;
	rowStatus: number;
}

// ========================================================================
// Component
// ========================================================================

export const StoreDebugPanel: React.FC = () => {
	const [isOpen, setIsOpen] = useState(false);

	// Core state
	const vwCollar = useDrillHoleDataStore(state => state.vwCollar);
	const drillPlanId = useDrillHoleDataStore(state => state.drillPlanId);
	const sections = useDrillHoleDataStore(state => state.sections);
	const activeTab = useDrillHoleDataStore(state => state.activeTab);
	const activeLens = useDrillHoleDataStore(state => state.activeLens);
	const isDrawerOpen = useDrillHoleDataStore(state => state.isDrawerOpen);
	const selectedRow = useDrillHoleDataStore(state => state.selectedRow);
	const error = useDrillHoleDataStore(state => state.error);
	const collarRowStatus = useDrillHoleDataStore(state => state.collarRowStatus);

	// Derived section info
	const sectionInfo = useMemo((): SectionDebugInfo[] => {
		const info: SectionDebugInfo[] = [];

		// Map SectionKey enum values to readable names
		const sectionNames: Record<string, string> = {
			[SectionKey.VwCollar]: "VwCollar",
			[SectionKey.Survey]: "Survey",
			[SectionKey.AllSamples]: "All Samples",
			[SectionKey.CollarCoordinateSurveyLog]: "Collar Coord Survey",
			[SectionKey.Dispatch]: "Dispatch",
			[SectionKey.CoreRecoveryRunLog]: "Core Recovery Log",
			[SectionKey.GeologyCombinedLog]: "Geology Combined Log",
			// [SectionKey.OtherLogs]: "Other Logs",
			[SectionKey.QAQC]: "QAQC",
			[SectionKey.RigSetup]: "Rig Setup",
			// [SectionKey.DrillPlans]: "Drill Plans",
			// [SectionKey.Geotech]: "Geotech",
			"vwDrillPlan": "VwDrillPlan",
		};

		// Get all section keys from the sections object
		const sectionKeys = Object.keys(sections) as SectionKey[];

		for (const key of sectionKeys) {
			const section = sections[key];
			if (!section) continue;

			const data = section.data;
			const dataCount = Array.isArray(data) ? data.length : data ? 1 : 0;
			const rowStatus = Array.isArray(data)
				? (data[0]?.RowStatus as number || 0)
				: (data as any)?.RowStatus || 0;

			info.push({
				key,
				name: sectionNames[key] || key,
				dataCount,
				isDirty: section.isDirty || false,
				rowStatus,
			});
		}

		return info;
	}, [sections]);

	// Stats
	const totalRows = sectionInfo.reduce((acc, s) => acc + s.dataCount, 0);
	const dirtySections = sectionInfo.filter(s => s.isDirty).length;
	const hasError = !!error;

	// ========================================================================
	// Render Helpers
	// ========================================================================

	const getRowStatusTag = (status: number) => {
		switch (status) {
			case 0: return <Tag icon={<ClockCircleOutlined />} color="default">Draft</Tag>;
			case 1: return <Tag icon={<SyncOutlined />} color="processing">Submitted</Tag>;
			case 2: return <Tag icon={<EyeOutlined />} color="warning">Reviewed</Tag>;
			case 3: return <Tag icon={<CheckCircleOutlined />} color="success">Approved</Tag>;
			default: return <Tag>{status}</Tag>;
		}
	};

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<div
			style={{
				position: "fixed",
				bottom: 0,
				right: isOpen ? 0 : 20,
				zIndex: 1000,
				transition: "right 0.3s ease",
			}}
		>
			{/* Toggle Button */}
			<Button
				type={isOpen ? "default" : "primary"}
				icon={<CodeOutlined />}
				onClick={() => setIsOpen(!isOpen)}
				style={{
					borderRadius: isOpen ? "4px 0 0 4px" : "50%",
					height: 36,
					width: isOpen ? "auto" : 36,
					padding: isOpen ? "0 12px" : 0,
				}}
			>
				{isOpen ? "Close" : "Debug"}
			</Button>

			{/* Debug Panel */}
			{isOpen && (
				<Card
					title={
						<Space>
							<DatabaseOutlined />
							<span>Store Debug</span>
						</Space>
					}
					style={{
						width: 420,
						maxHeight: "60vh",
						overflow: "auto",
					}}
					size="small"
				>
					<Space direction="vertical" style={{ width: "100%" }} size="small">
						{/* Core Data Status */}
						<Divider orientation="vertical" style={{ margin: "8px 0" }}>
							<Text type="secondary" style={{ fontSize: 11 }}>CORE DATA</Text>
						</Divider>

						<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
							<div>
								<Text type="secondary">drillPlanId:</Text>
								<br />
								<Text code style={{ fontSize: 11 }}>{drillPlanId || "null"}</Text>
							</div>
							<div>
								<Text type="secondary">collarId:</Text>
								<br />
								<Text code style={{ fontSize: 11 }}>{vwCollar?.CollarId || "null"}</Text>
							</div>
							<div>
								<Text type="secondary">collarRowStatus:</Text>
								<br />
								{getRowStatusTag(collarRowStatus)}
							</div>
							<div>
								<Text type="secondary">Total Depth:</Text>
								<br />
								<Text>{vwCollar?.TotalDepth || 0}m</Text>
							</div>
						</div>

						{/* Navigation State */}
						<Divider orientation="vertical" style={{ margin: "8px 0" }}>
							<Text type="secondary" style={{ fontSize: 11 }}>NAVIGATION</Text>
						</Divider>

						<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
							<div>
								<Text type="secondary">activeTab:</Text>
								<br />
								<Tag color="blue">{activeTab}</Tag>
							</div>
							<div>
								<Text type="secondary">isDrawerOpen:</Text>
								<br />
								<Badge status={isDrawerOpen ? "success" : "default"} text={isDrawerOpen ? "Open" : "Closed"} />
							</div>
						</div>

						<div>
							<Text type="secondary">activeLens:</Text>
							<br />
							<Space wrap>
								{Object.entries(activeLens).map(([tab, lens]) => (
									<Tag key={tab} color="purple">{tab}: {lens}</Tag>
								))}
							</Space>
						</div>

						{/* Selected Row */}
						{selectedRow && (
							<div>
								<Text type="secondary">selectedRow:</Text>
								<br />
								<Text code style={{ fontSize: 10 }}>{JSON.stringify(selectedRow).substring(0, 100)}...</Text>
							</div>
						)}

						{/* Error State */}
						{hasError && (
							<>
								<Divider orientation="vertical" style={{ margin: "8px 0" }}>
									<Text type="secondary" style={{ fontSize: 11 }}>ERROR</Text>
								</Divider>
								<div style={{
									background: "#fff2f0",
									border: "1px solid #ffccc7",
									borderRadius: 4,
									padding: 8
								}}>
									<Space>
										<WarningOutlined style={{ color: "#ff4d4f" }} />
										<Text type="danger" style={{ fontSize: 11 }}>{error}</Text>
									</Space>
								</div>
							</>
						)}

						{/* Section Status */}
						<Divider orientation="vertical" style={{ margin: "8px 0" }}>
							<Text type="secondary" style={{ fontSize: 11 }}>SECTION STATUS ({dirtySections} dirty / {sectionInfo.length})</Text>
						</Divider>

						<div style={{ maxHeight: 150, overflow: "auto" }}>
							<table style={{ width: "100%", fontSize: 11, borderCollapse: "collapse" }}>
								<thead>
									<tr style={{ borderBottom: "1px solid #f0f0f0" }}>
										<th style={{ textAlign: "left", padding: "2px 4px" }}>Section</th>
										<th style={{ textAlign: "right", padding: "2px 4px" }}>Rows</th>
										<th style={{ textAlign: "center", padding: "2px 4px" }}>Status</th>
										<th style={{ textAlign: "center", padding: "2px 4px" }}>Dirty</th>
									</tr>
								</thead>
								<tbody>
									{sectionInfo.map(section => (
										<tr key={section.key} style={{ borderBottom: "1px solid #f5f5f5" }}>
											<td style={{ padding: "2px 4px" }}>
												<Text type="secondary" style={{ fontSize: 10 }}>{section.name}</Text>
											</td>
											<td style={{ textAlign: "right", padding: "2px 4px" }}>
												<Text>{section.dataCount}</Text>
											</td>
											<td style={{ textAlign: "center", padding: "2px 4px" }}>
												{getRowStatusTag(section.rowStatus)}
											</td>
											<td style={{ textAlign: "center", padding: "2px 4px" }}>
												<Badge status={section.isDirty ? "warning" : "success"} />
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>

						{/* Summary Stats */}
						<Divider orientation="vertical" style={{ margin: "8px 0" }}>
							<Text type="secondary" style={{ fontSize: 11 }}>SUMMARY</Text>
						</Divider>

						<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, textAlign: "center" }}>
							<div style={{ background: "#fafafa", padding: 8, borderRadius: 4 }}>
								<Text type="secondary" style={{ fontSize: 10 }}>Total Sections</Text>
								<br />
								<Text strong>{sectionInfo.length}</Text>
							</div>
							<div style={{ background: "#fafafa", padding: 8, borderRadius: 4 }}>
								<Text type="secondary" style={{ fontSize: 10 }}>Total Rows</Text>
								<br />
								<Text strong>{totalRows}</Text>
							</div>
							<div style={{ background: dirtySections > 0 ? "#fff7e6" : "#f6ffed", padding: 8, borderRadius: 4 }}>
								<Text type="secondary" style={{ fontSize: 10 }}>Dirty</Text>
								<br />
								<Text strong style={{ color: dirtySections > 0 ? "#fa8c16" : "#52c41a" }}>{dirtySections}</Text>
							</div>
						</div>
					</Space>
				</Card>
			)}
		</div>
	);
};
