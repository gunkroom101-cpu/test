/**
 * DrillPlanFormView Component
 *
 * Unified component for creating, editing, and viewing drill plans.
 *
 * Migrated from Migrate/src/pages/drill-plan/views/DrillPlanFormView.tsx (842 lines)
 * - Uses useDrillPlanStore → dataLayer
 * - Uses useDrillPlanLookups → useLookups (ExistingCode)
 * - Uses useDrillPlanForm → React Hook Form
 * - Replaced SheetFormField → AntD Controller pattern
 * - Replaced StatusChip/StatusHistoryTimeline/StatusTransitionModal → inline
 *
 * @module features/pages/drill-plan/views
 */

import {
	Alert,
	Button,
	Card,
	Col,
	Descriptions,
	Input,
	InputNumber,
	Modal,
	Row,
	Select,
	Space,
	Spin,
	Tag,
	Typography,
} from "antd";
import {
	ArrowLeftOutlined,
	DeleteOutlined,
	EditOutlined,
	SaveOutlined,
} from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { Controller } from "react-hook-form";
import { useDrillPlanDetail } from "../hooks/useDrillPlanDetail";
import { useDrillPlanForm } from "../hooks/useDrillPlanForm";
import { useDrillPlanLookups } from "../lookups/drill-plan-lookups";
import { useDrillPlanStore } from "../store/drill-plan-store";

const { Title, Text } = Typography;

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

export const DrillPlanFormView: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();

	const isCreate = !id || id === "new";
	const [isEditMode, setIsEditMode] = useState(isCreate);
	const readOnly = !isEditMode;

	// Data loading via store → dataLayer
	const { plan, isLoading, error, refresh } = useDrillPlanDetail(isCreate ? undefined : id);
	const { isSaving, deletePlan } = useDrillPlanStore();

	// Form hook
	const {
		control,
		errors,
		isValid,
		isDirty,
		onCreate,
		onUpdate,
		onCancel,
		getFieldProps,
	} = useDrillPlanForm(id, plan ?? undefined, readOnly);

	// Lookups via useLookups (ExistingCode data layer)
	const lookups = useDrillPlanLookups();

	// Action handlers
	const handleCreate = async () => {
		try { await onCreate(); } catch { /* handled in hook */ }
	};

	const handleUpdate = async () => {
		try {
			await onUpdate();
			setIsEditMode(false);
			refresh();
		} catch { /* handled in hook */ }
	};

	const handleEdit = () => setIsEditMode(true);

	const handleCancelEdit = () => {
		onCancel();
		setIsEditMode(false);
	};

	const handleDelete = () => {
		Modal.confirm({
			title: "Delete Drill Plan",
			content: "Are you sure you want to delete this drill plan?",
			okText: "Delete",
			okType: "danger",
			onOk: async () => {
				if (id) {
					await deletePlan(id);
					navigate("/drill-plan");
				}
			},
		});
	};

	// Loading state
	if (isLoading && !isCreate) {
		return (
			<div style={{ textAlign: "center", padding: 60 }}>
				<Spin size="large" tip="Loading drill plan..." />
			</div>
		);
	}

	if (error) {
		return (
			<Alert message="Error" description={error} type="error" showIcon
				action={<Button onClick={() => navigate("/drill-plan")}>Back to List</Button>} />
		);
	}

	return (
		<div style={{ padding: 24 }}>
			{/* Header */}
			<div style={{ marginBottom: 24 }}>
				<Space style={{ width: "100%", justifyContent: "space-between" }}>
					<Space>
						<Button icon={<ArrowLeftOutlined />} onClick={() => navigate("/drill-plan")}>
							Back
						</Button>
						<Title level={3} style={{ margin: 0 }}>
							{isCreate ? "Create Drill Plan" : `Drill Plan: ${plan?.HoleNm || plan?.PlannedHoleNm || id}`}
						</Title>
						{plan?.HoleStatus && (
							<Tag color={getStatusColor(plan.HoleStatus)}>{plan.HoleStatus}</Tag>
						)}
					</Space>
					<Space>
						{!isCreate && !isEditMode && (
							<>
								<Button icon={<EditOutlined />} onClick={handleEdit}>Edit</Button>
								<Button danger icon={<DeleteOutlined />} onClick={handleDelete}>Delete</Button>
							</>
						)}
						{isEditMode && (
							<>
								<Button onClick={handleCancelEdit}>Cancel</Button>
								<Button type="primary" icon={<SaveOutlined />}
									onClick={isCreate ? handleCreate : handleUpdate}
									loading={isSaving} disabled={!isDirty && !isCreate}>
									{isCreate ? "Create" : "Save"}
								</Button>
							</>
						)}
					</Space>
				</Space>
			</div>

			{/* Form Content */}
			<Row gutter={24}>
				{/* Main Form */}
				<Col span={16}>
					<Card title="Plan Information" size="small" style={{ marginBottom: 16 }}>
						<Descriptions bordered size="small" column={2}
							labelStyle={{ fontWeight: "bold", backgroundColor: "#f0f0f0", padding: "4px 12px", width: 160 }}
							contentStyle={{ padding: "4px 12px" }}>
							<Descriptions.Item label="Organization" span={1}>
								<Controller name="Organization" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.organizations} style={{ width: "100%" }}
											showSearch optionFilterProp="label" placeholder="Select organization" />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Project" span={1}>
								<Controller name="Project" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.projects} style={{ width: "100%" }}
											showSearch optionFilterProp="label" placeholder="Select project" />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Target" span={1}>
								<Controller name="Target" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.targets} style={{ width: "100%" }}
											showSearch optionFilterProp="label" placeholder="Select target" />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Sub Target" span={1}>
								<Controller name="SubTarget" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.subTargets} style={{ width: "100%" }}
											showSearch optionFilterProp="label" placeholder="Select sub target" />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Prospect" span={1}>
								<Controller name="Prospect" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.prospects} style={{ width: "100%" }}
											showSearch optionFilterProp="label" />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Hole Type" span={1}>
								<Controller name="HoleType" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.holeTypes} style={{ width: "100%" }} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Hole Purpose" span={1}>
								<Controller name="HolePurpose" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.holePurposes} style={{ width: "100%" }} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Drill Type" span={1}>
								<Controller name="DrillType" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.drillTypes} style={{ width: "100%" }} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Planned Hole Name" span={2}>
								<Controller name="PlannedHoleNm" control={control} render={({ field }) => (
									readOnly ? <Text strong>{field.value}</Text> :
										<Input {...field} placeholder="e.g., DDH-001" />
								)} />
							</Descriptions.Item>
						</Descriptions>
					</Card>

					<Card title="Location & Orientation" size="small" style={{ marginBottom: 16 }}>
						<Descriptions bordered size="small" column={2}
							labelStyle={{ fontWeight: "bold", backgroundColor: "#f0f0f0", padding: "4px 12px", width: 160 }}
							contentStyle={{ padding: "4px 12px" }}>
							<Descriptions.Item label="Easting" span={1}>
								<Controller name="PlannedEasting" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<InputNumber {...field} style={{ width: "100%" }} precision={2} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Northing" span={1}>
								<Controller name="PlannedNorthing" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<InputNumber {...field} style={{ width: "100%" }} precision={2} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="RL (m)" span={1}>
								<Controller name="PlannedRL" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<InputNumber {...field} style={{ width: "100%" }} precision={2} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Grid" span={1}>
								<Controller name="Grid" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.grids} style={{ width: "100%" }} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Azimuth (°)" span={1}>
								<Controller name="PlannedAzimuth" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<InputNumber {...field} style={{ width: "100%" }} min={0} max={360} precision={1} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Dip (°)" span={1}>
								<Controller name="PlannedDip" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<InputNumber {...field} style={{ width: "100%" }} min={-90} max={0} precision={1} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Total Depth (m)" span={1}>
								<Controller name="PlannedTotalDepth" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<InputNumber {...field} style={{ width: "100%" }} min={0} precision={1} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Priority" span={1}>
								<Controller name="DrillPriority" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<InputNumber {...field} style={{ width: "100%" }} min={1} max={10} />
								)} />
							</Descriptions.Item>
						</Descriptions>
					</Card>

					<Card title="Planning Details" size="small">
						<Descriptions bordered size="small" column={2}
							labelStyle={{ fontWeight: "bold", backgroundColor: "#f0f0f0", padding: "4px 12px", width: 160 }}
							contentStyle={{ padding: "4px 12px" }}>
							<Descriptions.Item label="Planned By" span={1}>
								<Controller name="PlannedBy" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.persons} style={{ width: "100%" }}
											showSearch optionFilterProp="label" />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Pattern" span={1}>
								<Controller name="DrillPattern" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Input {...field} placeholder="Pattern name" />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Phase" span={1}>
								<Controller name="Phase" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.phases} style={{ width: "100%" }} />
								)} />
							</Descriptions.Item>
							<Descriptions.Item label="Zone" span={1}>
								<Controller name="Zone" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
										<Select {...field} options={lookups.zones} style={{ width: "100%" }} />
								)} />
							</Descriptions.Item>
							{/* <Descriptions.Item label="Comments" span={2}>
								<Controller name="Comments" control={control} render={({ field }) => (
									readOnly ? <Text>{field.value}</Text> :
									<Input.TextArea {...field} rows={3} placeholder="Comments" />
								)} />
							</Descriptions.Item> */}
						</Descriptions>
					</Card>
				</Col>

				{/* Sidebar */}
				<Col span={8}>
					{!isCreate && plan && (
						<Card title="Status" size="small" style={{ marginBottom: 16 }}>
							<Descriptions column={1} size="small">
								<Descriptions.Item label="Current Status">
									<Tag color={getStatusColor(plan.HoleStatus || "")}>
										{plan.HoleStatus || "Unknown"}
									</Tag>
								</Descriptions.Item>
								<Descriptions.Item label="Created">
									{plan.CreatedOnDt ? new Date(plan.CreatedOnDt).toLocaleString() : "N/A"}
								</Descriptions.Item>
								<Descriptions.Item label="Created By">
									{plan.CreatedBy || "N/A"}
								</Descriptions.Item>
								<Descriptions.Item label="Modified">
									{plan.ModifiedOnDt ? new Date(plan.ModifiedOnDt).toLocaleString() : "N/A"}
								</Descriptions.Item>
								<Descriptions.Item label="Modified By">
									{plan.ModifiedBy || "N/A"}
								</Descriptions.Item>
							</Descriptions>
						</Card>
					)}
				</Col>
			</Row>
		</div>
	);
};
