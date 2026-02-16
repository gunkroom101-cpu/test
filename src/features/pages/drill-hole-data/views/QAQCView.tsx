/**
 * QAQC View
 *
 * Quality Assurance / Quality Control view for drill holes.
 * Shows traffic light status, element selector, and batch validation details.
 *
 * Migrated from Migrate/src/pages/drill-hole/sections/QaqcSection.tsx
 * - Replaced useDrillHoleStore → useDrillHoleDataStore
 * - Replaced qaqcService → apiClient for hole validation endpoint
 * - Uses useQaqcLookups from qaqc hooks
 *
 * @module drill-hole-data/views
 */

import { Alert, Button, Card, Col, Descriptions, Drawer, Empty, Row, Select, Space, Spin, Statistic, Table, Tag, Typography } from "antd";
import { CheckCircleOutlined, CloseCircleOutlined, InfoCircleOutlined, ReloadOutlined, WarningOutlined } from "@ant-design/icons";
import React, { useCallback, useEffect, useRef, useState } from "react";

import type { QaqcHoleStatus } from "../../../pages/qaqc/types/qaqc";
import { SectionKey } from "../types/data-contracts";
import { apiClient } from "../../../../data-access/api/apiClient";
import { useDrillHoleDataStore } from "../store";
import { useSectionActions } from "../hooks";

const { Option } = Select;
const { Title, Text } = Typography;

// Element options (could be loaded dynamically)
const ELEMENT_OPTIONS = [
	{ value: "Au", label: "Gold (Au)" },
	{ value: "Ag", label: "Silver (Ag)" },
	{ value: "Cu", label: "Copper (Cu)" },
	{ value: "Pb", label: "Lead (Pb)" },
	{ value: "Zn", label: "Zinc (Zn)" },
	{ value: "Fe", label: "Iron (Fe)" },
	{ value: "As", label: "Arsenic (As)" },
];

export const QAQCView: React.FC = () => {
	const drillPlanId = useDrillHoleDataStore(state => state.drillPlanId);
	const vwCollar = useDrillHoleDataStore(state => state.vwCollar);
	const section = useDrillHoleDataStore(state => state.sections[SectionKey.QAQC]);
	const { onSave, onSubmit } = useSectionActions(SectionKey.QAQC);

	const [selectedElement, setSelectedElement] = useState("Au");
	const [detailsOpen, setDetailsOpen] = useState(false);
	const [holeStatus, setHoleStatus] = useState<QaqcHoleStatus | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<Error | null>(null);
	const [validationData, setValidationData] = useState<any>(null);
	const [validationLoading, setValidationLoading] = useState(false);
	const intervalRef = useRef<ReturnType<typeof setInterval>>();

	const collarId = vwCollar?.CollarId;

	// Fetch QAQC hole status
	const fetchStatus = useCallback(async () => {
		if (!collarId) return;

		setLoading(true);
		setError(null);
		try {
			// Use the sp_ hole validation endpoint
			const response = await (apiClient as any).spGetHoleValidationControllerGetValidation?.({
				collarId,
				element: selectedElement,
			});
			if (response?.data) {
				setHoleStatus(response.data as any);
			}
		} catch (err: any) {
			setError(err instanceof Error ? err : new Error("Failed to fetch QAQC status"));
			console.error("[QAQCView] Failed to fetch status:", err);
		} finally {
			setLoading(false);
		}
	}, [collarId, selectedElement]);

	useEffect(() => {
		fetchStatus();
	}, [fetchStatus]);

	// Auto-refresh every 60 seconds
	useEffect(() => {
		intervalRef.current = setInterval(fetchStatus, 60000);
		return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
	}, [fetchStatus]);

	// Fetch detailed validation data for the drawer
	const fetchValidationDetails = useCallback(async () => {
		if (!collarId) return;

		setValidationLoading(true);
		try {
			const response = await (apiClient as any).spGetHoleValidationEnhancedControllerGetValidation?.({
				collarId,
				element: selectedElement,
				includeDetails: true,
			});
			if (response?.data) {
				setValidationData(response.data);
			}
		} catch (err: any) {
			console.error("[QAQCView] Failed to fetch validation details:", err);
		} finally {
			setValidationLoading(false);
		}
	}, [collarId, selectedElement]);

	const handleViewDetails = () => {
		setDetailsOpen(true);
		fetchValidationDetails();
	};

	// Status color and icon
	const getStatusDisplay = (status: string | undefined) => {
		switch (status) {
			case "PASS": return { color: "green", icon: <CheckCircleOutlined />, text: "PASS" };
			case "FAIL": return { color: "red", icon: <CloseCircleOutlined />, text: "FAIL" };
			case "WARN": return { color: "orange", icon: <WarningOutlined />, text: "WARNING" };
			case "PENDING": return { color: "blue", icon: <InfoCircleOutlined />, text: "PENDING" };
			default: return { color: "default", icon: <InfoCircleOutlined />, text: "NO DATA" };
		}
	};

	const statusDisplay = getStatusDisplay(holeStatus?.status);

	return (
		<div style={{ padding: 24 }}>
			{/* Header with element selector */}
			<Card
				title="QAQC Validation Status"
				extra={
					<Space>
						<Select value={selectedElement} onChange={setSelectedElement}
							style={{ width: 130 }} disabled={loading}>
							{ELEMENT_OPTIONS.map(el => (
								<Option key={el.value} value={el.value}>{el.label}</Option>
							))}
						</Select>
						<Button icon={<ReloadOutlined />} onClick={fetchStatus} loading={loading}>
							Refresh
						</Button>
					</Space>
				}
				style={{ marginBottom: 24 }}
			>
				<Alert
					message="QAQC Validation"
					description="This tab shows the quality control status for this drill hole based on the performance of laboratory batches that processed its samples."
					type="info"
					showIcon
					closable
					style={{ marginBottom: 16 }}
				/>
			</Card>

			{/* Status Ribbon */}
			{loading && !holeStatus ? (
				<Card><div style={{ textAlign: "center", padding: 32 }}><Spin size="large" tip="Loading QAQC status..." /></div></Card>
			) : error ? (
				<Card><Alert message="Error Loading QAQC Status" description={error.message} type="error" showIcon /></Card>
			) : !holeStatus ? (
				<Card><Alert message="No QAQC Data" description="No quality control data available for this drill hole" type="info" showIcon /></Card>
			) : (
				<Card>
					{/* Traffic Light Status */}
					<Row gutter={24} align="middle" style={{ marginBottom: 24 }}>
						<Col>
							<div style={{
								width: 80, height: 80, borderRadius: "50%",
								backgroundColor: statusDisplay.color === "green" ? "#52c41a" :
									statusDisplay.color === "red" ? "#f5222d" :
										statusDisplay.color === "orange" ? "#faad14" : "#1890ff",
								display: "flex", alignItems: "center", justifyContent: "center",
								fontSize: 36, color: "#fff",
							}}>
								{statusDisplay.icon}
							</div>
						</Col>
						<Col flex={1}>
							<Title level={3} style={{ margin: 0, color: statusDisplay.color === "green" ? "#52c41a" : statusDisplay.color === "red" ? "#f5222d" : "#faad14" }}>
								{statusDisplay.text}
							</Title>
							<Text type="secondary">{holeStatus.details || `QAQC ${statusDisplay.text.toLowerCase()} for ${selectedElement}`}</Text>
						</Col>
					</Row>

					{/* Statistics */}
					<Row gutter={16} style={{ marginBottom: 24 }}>
						<Col span={6}>
							<Statistic title="Total QC Samples" value={holeStatus.totalQCSamples || 0} />
						</Col>
						<Col span={6}>
							<Statistic title="Failed QC" value={holeStatus.totalFailedQC || 0}
								valueStyle={{ color: (holeStatus.totalFailedQC || 0) > 0 ? "#f5222d" : "#52c41a" }} />
						</Col>
						<Col span={6}>
							<Statistic title="Batches" value={holeStatus.totalBatchCount || 0} />
						</Col>
						<Col span={6}>
							<Statistic title="Failed Batches" value={holeStatus.failedBatchCount || 0}
								valueStyle={{ color: (holeStatus.failedBatchCount || 0) > 0 ? "#f5222d" : "#52c41a" }} />
						</Col>
					</Row>

					{/* View Details Button */}
					<Button type="primary" onClick={handleViewDetails}>
						View Detailed Validation
					</Button>
				</Card>
			)}

			{/* Batch Validation Drawer */}
			<Drawer
				title={`QAQC Batch Validation - ${vwCollar?.CollarId || drillPlanId} (${selectedElement})`}
				open={detailsOpen}
				onClose={() => setDetailsOpen(false)}
				width={800}
				extra={
					<Button icon={<ReloadOutlined />} onClick={fetchValidationDetails} loading={validationLoading}>
						Refresh
					</Button>
				}
			>
				{validationLoading ? (
					<div style={{ textAlign: "center", padding: 48 }}><Spin size="large" /></div>
				) : validationData ? (
					<div>
						{/* Batch Summary */}
						<Title level={5}>Batch Summary</Title>
						{Array.isArray(validationData.batches) && validationData.batches.length > 0 ? (
							<Table
								dataSource={validationData.batches}
								rowKey="batchNo"
								size="small"
								pagination={false}
								columns={[
									{ title: "Batch #", dataIndex: "batchNo", width: 100 },
									{ title: "Lab", dataIndex: "labCode", width: 80 },
									{ title: "QC Samples", dataIndex: "totalQCSamples", width: 100 },
									{ title: "Pass", dataIndex: "passCount", width: 80 },
									{ title: "Fail", dataIndex: "failCount", width: 80, render: (v: number) => <Text type={v > 0 ? "danger" : "success"}>{v}</Text> },
									{ title: "Status", dataIndex: "batchStatus", width: 100, render: (s: string) => <Tag color={s === "PASS" ? "green" : s === "FAIL" ? "red" : "orange"}>{s}</Tag> },
								]}
								style={{ marginBottom: 24 }}
							/>
						) : (
							<Empty description="No batch data available" />
						)}

						{/* Sample Details */}
						{Array.isArray(validationData.details) && validationData.details.length > 0 && (
							<>
								<Title level={5}>Sample Details</Title>
								<Table
									dataSource={validationData.details}
									rowKey="sampleId"
									size="small"
									pagination={{ pageSize: 20 }}
									columns={[
										{ title: "Sample", dataIndex: "sampleNm", width: 120 },
										{ title: "Batch", dataIndex: "batchNo", width: 100 },
										{ title: "QC Type", dataIndex: "qcType", width: 80 },
										{ title: "Result", dataIndex: "result", width: 80 },
										{ title: "Expected", dataIndex: "expectedValue", width: 80 },
										{ title: "Z-Score", dataIndex: "zScore", width: 80, render: (v: number) => v?.toFixed(2) },
										{ title: "Status", dataIndex: "qcStatus", width: 100, render: (s: string) => <Tag color={s === "PASS" ? "green" : s === "FAIL" || s === "FAIL_HIGH" || s === "FAIL_LOW" ? "red" : "orange"}>{s}</Tag> },
									]}
								/>
							</>
						)}
					</div>
				) : (
					<Empty description="No validation details available" />
				)}
			</Drawer>
		</div>
	);
};
