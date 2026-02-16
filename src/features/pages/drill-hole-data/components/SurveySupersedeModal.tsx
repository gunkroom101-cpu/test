/**
 * SurveySupersedeModal Component
 *
 * Modal for survey-level supersede (the "sledgehammer" approach).
 * Allows the user to declare one entire survey as the winner,
 * deactivating all other surveys and their logs.
 *
 * Use case: Jane's survey used better-calibrated equipment, so her
 * entire survey should replace Joe's and Bud's.
 *
 * @module drill-hole-data/components/SurveySupersedeModal
 */

import React, { useState, useMemo } from "react";
import { Modal, Button, Radio, Alert, Card, Space, Tag, Typography, Statistic, Row, Col } from "antd";
import {
	SwapOutlined,
	CheckCircleOutlined,
	ExclamationCircleOutlined,
	UserOutlined,
	CalendarOutlined,
	NumberOutlined,
} from "@ant-design/icons";

import type { SurveyMetadata } from "../types/survey-types";
import { useSurveyData } from "../hooks/useSurveyData";
import { useSurveyCollisions } from "../hooks/useSurveyCollisions";

const { Text, Title } = Typography;

// ============================================================================
// Props
// ============================================================================

interface SurveySupersedeModalProps {
	visible: boolean;
	onClose: () => void;
}

// ============================================================================
// Component
// ============================================================================

export const SurveySupersedeModal: React.FC<SurveySupersedeModalProps> = ({
	visible,
	onClose,
}) => {
	const [selectedWinnerId, setSelectedWinnerId] = useState<string | null>(null);
	const { surveyMetadata, surveys } = useSurveyData();
	const { reconcileSurvey, getSurveyReconciliationSummary } = useSurveyCollisions();

	// Only show active (non-superseded) surveys
	const activeSurveys = useMemo(() => {
		return surveyMetadata.filter((m) => !m.isSuperseded);
	}, [surveyMetadata]);

	// ========================================================================
	// Derived
	// ========================================================================

	const loserSurveyIds = useMemo(() => {
		if (!selectedWinnerId) return [];
		return activeSurveys
			.filter((m) => m.surveyId !== selectedWinnerId)
			.map((m) => m.surveyId);
	}, [selectedWinnerId, activeSurveys]);

	const confirmationMessage = useMemo(() => {
		if (!selectedWinnerId || loserSurveyIds.length === 0) return "";
		return getSurveyReconciliationSummary(selectedWinnerId, loserSurveyIds);
	}, [selectedWinnerId, loserSurveyIds, getSurveyReconciliationSummary]);

	const totalAffectedLogs = useMemo(() => {
		if (!selectedWinnerId) return 0;
		return surveys
			.filter((s) => loserSurveyIds.includes(s.SurveyId))
			.reduce((sum, s) => sum + (s.surveyLogs?.length ?? 0), 0);
	}, [selectedWinnerId, loserSurveyIds, surveys]);

	// ========================================================================
	// Handlers
	// ========================================================================

	const handleSupersede = () => {
		if (!selectedWinnerId) return;

		reconcileSurvey(selectedWinnerId, loserSurveyIds);
		setSelectedWinnerId(null);
		onClose();
	};

	const handleClose = () => {
		setSelectedWinnerId(null);
		onClose();
	};

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<Modal
			title={
				<Space>
					<SwapOutlined className="text-blue-500" />
					<span>Survey-Level Supersede</span>
				</Space>
			}
			open={visible}
			onCancel={handleClose}
			width={700}
			centered
			destroyOnClose
			footer={[
				<Button key="cancel" onClick={handleClose}>
					Cancel
				</Button>,
				<Button
					key="supersede"
					type="primary"
					danger
					onClick={handleSupersede}
					disabled={!selectedWinnerId}
					icon={<SwapOutlined />}
				>
					Supersede Losing Surveys
				</Button>,
			]}
		>
			{/* Warning */}
			<Alert
				message="Bulk Survey Supersede"
				description={
					<>
						Select the survey that should be the <strong>master</strong>.
						All other surveys and their log entries will be marked as superseded.
						This is a bulk operation and cannot be easily undone.
					</>
				}
				type="warning"
				showIcon
				icon={<ExclamationCircleOutlined />}
				className="mb-4"
			/>

			{/* Survey Cards */}
			<div className="space-y-3">
				{activeSurveys.map((meta: SurveyMetadata) => {
					const isSelected = selectedWinnerId === meta.surveyId;
					const isLoser = selectedWinnerId !== null && !isSelected;

					return (
						<Card
							key={meta.surveyId}
							size="small"
							className={`cursor-pointer transition-all ${
								isSelected
									? "border-green-500 bg-green-50 shadow-md"
									: isLoser
										? "border-red-300 bg-red-50 opacity-60"
										: "border-gray-200 hover:border-blue-300 hover:shadow-sm"
							}`}
							onClick={() => setSelectedWinnerId(meta.surveyId)}
						>
							<div className="flex items-center gap-4">
								<Radio checked={isSelected} />

								<div className="flex-1">
									<div className="flex items-center gap-2 mb-1">
										<Title level={5} className="!mb-0">
											{meta.surveyName}
										</Title>
										{isSelected && (
											<Tag color="success" icon={<CheckCircleOutlined />}>
												Winner
											</Tag>
										)}
										{isLoser && (
											<Tag color="error">Will be superseded</Tag>
										)}
									</div>

									<Row gutter={16}>
										<Col>
											<Space size="small">
												<UserOutlined className="text-gray-400" />
												<Text type="secondary">{meta.createdBy}</Text>
											</Space>
										</Col>
										<Col>
											<Space size="small">
												<CalendarOutlined className="text-gray-400" />
												<Text type="secondary">
													{meta.createdOnDt
														? new Date(meta.createdOnDt).toLocaleDateString()
														: "N/A"}
												</Text>
											</Space>
										</Col>
										<Col>
											<Space size="small">
												<NumberOutlined className="text-gray-400" />
												<Text type="secondary">{meta.logCount} logs</Text>
											</Space>
										</Col>
										{meta.collisionCount > 0 && (
											<Col>
												<Tag color="orange">
													{meta.collisionCount} collision depths
												</Tag>
											</Col>
										)}
									</Row>
								</div>
							</div>
						</Card>
					);
				})}
			</div>

			{/* Impact Summary */}
			{selectedWinnerId && (
				<div className="mt-4">
					<Alert
						message="Impact Summary"
						description={
							<>
								<p>{confirmationMessage}</p>
								<Row gutter={16} className="mt-2">
									<Col>
										<Statistic
											title="Surveys Deactivated"
											value={loserSurveyIds.length}
											valueStyle={{ color: "#cf1322" }}
										/>
									</Col>
									<Col>
										<Statistic
											title="Logs Deactivated"
											value={totalAffectedLogs}
											valueStyle={{ color: "#cf1322" }}
										/>
									</Col>
								</Row>
							</>
						}
						type="error"
						showIcon
					/>
				</div>
			)}
		</Modal>
	);
};
