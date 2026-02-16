/**
 * CollisionResolutionModal Component
 *
 * Modal dialog for resolving a depth collision in the Survey section.
 *
 * Displays all conflicting SurveyLog entries at a given depth in a
 * comparison table. The user selects the "winner" via radio buttons
 * and clicks "Promote Selected Record" to apply the reconciliation.
 *
 * UX Design:
 * - Warning alert explaining the collision
 * - Side-by-side comparison of key fields (Dip, Azimuth, Instrument, etc.)
 * - Visual highlight on the selected winner row
 * - Confirmation message before committing
 *
 * @module drill-hole-data/components/CollisionResolutionModal
 */

import { Alert, Button, Modal, Radio, Space, Table, Tag, Typography } from "antd";
import {
	CheckCircleOutlined,
	CloseCircleOutlined,
	ExclamationCircleOutlined,
} from "@ant-design/icons";
import React, { useMemo, useState } from "react";

// import type { SurveyLog } from "../types/data-contracts";
import type { CollisionGroup } from "../types/survey-types";
import type { ColumnsType } from "antd/es/table";
import { SurveyLog } from "#src/data-access/api/database/data-contracts.js";
import { useSurveyCollisions } from "../hooks/useSurveyCollisions";

const { Text } = Typography;

// ============================================================================
// Props
// ============================================================================

interface CollisionResolutionModalProps {
	/** The collision group to resolve */
	collision: CollisionGroup;
	/** Whether the modal is visible */
	visible: boolean;
	/** Callback to close the modal */
	onClose: () => void;
}

// ============================================================================
// Component
// ============================================================================

export const CollisionResolutionModal: React.FC<CollisionResolutionModalProps> = ({
	collision,
	visible,
	onClose,
}) => {
	const [selectedWinnerId, setSelectedWinnerId] = useState<string | null>(null);
	const { reconcileRow, getRowReconciliationSummary } = useSurveyCollisions();

	// ========================================================================
	// Handlers
	// ========================================================================

	const handleResolve = () => {
		if (!selectedWinnerId) return;

		reconcileRow(selectedWinnerId);

		// Reset and close
		setSelectedWinnerId(null);
		onClose();
	};

	const handleClose = () => {
		setSelectedWinnerId(null);
		onClose();
	};

	// ========================================================================
	// Confirmation Message
	// ========================================================================

	const confirmationMessage = useMemo(() => {
		if (!selectedWinnerId) return "";

		const loserIds = collision.logs
			.filter((log) => log.SurveyLogId !== selectedWinnerId)
			.map((log) => log.SurveyLogId);

		return getRowReconciliationSummary(
			selectedWinnerId,
			loserIds,
			collision.depth,
		);
	}, [selectedWinnerId, collision, getRowReconciliationSummary]);

	// ========================================================================
	// Table Columns
	// ========================================================================

	const columns: ColumnsType<SurveyLog> = [
		{
			title: "",
			dataIndex: "SurveyLogId",
			width: 60,
			fixed: "left",
			render: (id: string) => (
				<Radio
					checked={selectedWinnerId === id}
					onChange={() => setSelectedWinnerId(id)}
				/>
			),
		},
		{
			title: "Operator",
			dataIndex: "SurveyOperator",
			width: 130,
			render: (val: string) => <Text strong>{val || "N/A"}</Text>,
		},
		{
			title: "Dip (°)",
			dataIndex: "Dip",
			width: 100,
			align: "right",
			render: (val: number | undefined) => {
				if (val === undefined || val === null) return <Text type="secondary">N/A</Text>;
				const isUnusual = val > 0;
				return (
					<Text type={isUnusual ? "warning" : undefined}>
						{val.toFixed(2)}°
					</Text>
				);
			},
		},
		{
			title: "Azimuth UTM (°)",
			dataIndex: "AzimuthUTM",
			width: 130,
			align: "right",
			render: (val: number | undefined) => {
				if (val === undefined || val === null) return <Text type="secondary">N/A</Text>;
				return `${val.toFixed(2)}°`;
			},
		},
		{
			title: "Azimuth Mag (°)",
			dataIndex: "AzimuthMagnetic",
			width: 130,
			align: "right",
			render: (val: number | undefined) => {
				if (val === undefined || val === null) return <Text type="secondary">N/A</Text>;
				return `${val.toFixed(2)}°`;
			},
		},
		{
			title: "Method",
			dataIndex: "DownHoleSurveyMethod",
			width: 150,
		},
		{
			title: "Instrument",
			dataIndex: "SurveyInstrument",
			width: 140,
		},
		{
			title: "Date",
			dataIndex: "SurveyedOnDt",
			width: 120,
			render: (val: string | undefined) => {
				if (!val) return <Text type="secondary">N/A</Text>;
				try {
					return new Date(val).toLocaleDateString();
				} catch {
					return val;
				}
			},
		},
		{
			title: "Status",
			dataIndex: "ActiveInd",
			width: 100,
			render: (val: boolean | undefined) => {
				if (val === false) {
					return (
						<Tag icon={<CloseCircleOutlined />} color="default">
							Superseded
						</Tag>
					);
				}
				return (
					<Tag icon={<CheckCircleOutlined />} color="success">
						Active
					</Tag>
				);
			},
		},
	];

	// ========================================================================
	// Row Styling
	// ========================================================================

	const rowClassName = (record: SurveyLog): string => {
		if (record.SurveyLogId === selectedWinnerId) {
			return "bg-green-50";
		}
		if (selectedWinnerId && record.SurveyLogId !== selectedWinnerId) {
			return "bg-red-50 opacity-60";
		}
		return "";
	};

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<Modal
			title={
				<Space>
					<ExclamationCircleOutlined className="text-amber-500" />
					<span>Resolve Collision at Depth {collision.depth}m</span>
				</Space>
			}
			open={visible}
			onCancel={handleClose}
			width={1000}
			centered
			destroyOnClose
			footer={[
				<Button key="cancel" onClick={handleClose}>
					Cancel
				</Button>,
				<Button
					key="resolve"
					type="primary"
					onClick={handleResolve}
					disabled={!selectedWinnerId}
					icon={<CheckCircleOutlined />}
				>
					Promote Selected Record
				</Button>,
			]}
		>
			{/* Warning Banner */}
			<Alert
				message="Survey Collision Detected"
				description={
					<>
						<strong>{collision.activeCount}</strong> conflicting survey logs
						exist at depth <strong>{collision.depth}m</strong>.
						{" "}Select the most accurate record to keep active.
						All other records at this depth will be marked as superseded.
					</>
				}
				type="warning"
				showIcon
				className="mb-4"
			/>

			{/* Comparison Table */}
			<Table<SurveyLog>
				dataSource={collision.logs}
				columns={columns}
				rowKey="SurveyLogId"
				rowClassName={rowClassName}
				pagination={false}
				size="small"
				bordered
				scroll={{ x: 900 }}
			/>

			{/* Confirmation Message */}
			{selectedWinnerId && (
				<Alert
					message="Reconciliation Preview"
					description={confirmationMessage}
					type="info"
					showIcon
					className="mt-4"
				/>
			)}
		</Modal>
	);
};
