/**
 * DrillPatternFormView Component
 *
 * Create/edit/view form for drill patterns.
 * Uses drillPatternStore → drillPatternService → dataLayer.
 *
 * Migrated from Migrate/src/pages/drill-pattern/views/DrillPatternFormView.tsx
 *
 * @module features/pages/drill-pattern/views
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
import { Controller, useForm } from "react-hook-form";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import type { CreateDrillPatternDto } from "../../../../data-access/api/database/data-contracts";
import { useDrillPatternDetail } from "../hooks";
import { useDrillPatternStore } from "../store/drill-pattern-store";
import { useLookups } from "../../../../data-access/hooks/useLookups";

const { Title, Text } = Typography;

export const DrillPatternFormView: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();

	const isCreate = !id || id === "new";
	const [isEditMode, setIsEditMode] = useState(isCreate);
	const readOnly = !isEditMode;

	const { pattern, isLoading, error } = useDrillPatternDetail(isCreate ? undefined : id);
	const { createPattern, updatePattern, deletePattern, isSaving } = useDrillPatternStore();
	const { Organization, Target } = useLookups();

	const { control, handleSubmit, reset, formState: { isDirty } } = useForm<CreateDrillPatternDto>({
		defaultValues: pattern || {},
	});

	useEffect(() => {
		if (pattern) reset(pattern);
	}, [pattern, reset]);

	const onSubmitForm = handleSubmit(async (data) => {
		try {
			if (isCreate) {
				const created = await createPattern({
					...data,
					DrillPatternId: crypto.randomUUID(),
					ActiveInd: true,
				} as any);
				navigate(`/drill-pattern/${created.DrillPatternId}`);
			} else if (id) {
				await updatePattern(id, data as any);
				setIsEditMode(false);
			}
		} catch { /* handled by store */ }
	});

	const handleDelete = () => {
		Modal.confirm({
			title: "Delete Pattern",
			content: "Are you sure?",
			okType: "danger",
			onOk: async () => { if (id) { await deletePattern(id); navigate("/drill-pattern"); } },
		});
	};

	if (isLoading && !isCreate) return <div style={{ textAlign: "center", padding: 60 }}><Spin size="large" /></div>;
	if (error) return <Alert message="Error" description={error} type="error" showIcon />;

	return (
		<div style={{ padding: 24 }}>
			<div style={{ marginBottom: 24 }}>
				<Space style={{ width: "100%", justifyContent: "space-between" }}>
					<Space>
						<Button icon={<ArrowLeftOutlined />} onClick={() => navigate("/drill-pattern")}>Back</Button>
						<Title level={3} style={{ margin: 0 }}>
							{isCreate ? "Create Pattern" : `Pattern: ${pattern?.DrillPattern || id}`}
						</Title>
					</Space>
					<Space>
						{!isCreate && !isEditMode && (
							<>
								<Button icon={<EditOutlined />} onClick={() => setIsEditMode(true)}>Edit</Button>
								<Button danger icon={<DeleteOutlined />} onClick={handleDelete}>Delete</Button>
							</>
						)}
						{isEditMode && (
							<>
								<Button onClick={() => { reset(pattern || {}); setIsEditMode(false); }}>Cancel</Button>
								<Button type="primary" icon={<SaveOutlined />} onClick={onSubmitForm}
									loading={isSaving} disabled={!isDirty && !isCreate}>
									{isCreate ? "Create" : "Save"}
								</Button>
							</>
						)}
					</Space>
				</Space>
			</div>

			<Card title="Pattern Details" size="small">
				<Descriptions bordered size="small" column={2}
					labelStyle={{ fontWeight: "bold", backgroundColor: "#f0f0f0", padding: "4px 12px", width: 160 }}
					contentStyle={{ padding: "4px 12px" }}>
					<Descriptions.Item label="Pattern Name" span={2}>
						<Controller name="DrillPattern" control={control} render={({ field }) => (
							readOnly ? <Text strong>{field.value}</Text> : <Input {...field} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Pattern Code" span={1}>
						<Controller name="DrillPatternCode" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> : <Input {...field} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Pattern Type" span={1}>
						<Controller name="DrillPatternType" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> : <Input {...field} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Organization" span={1}>
						<Controller name="Organization" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<Select {...field} options={Organization} style={{ width: "100%" }} showSearch optionFilterProp="label" />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Target" span={1}>
						<Controller name="Target" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<Select {...field} options={Target} style={{ width: "100%" }} showSearch optionFilterProp="label" />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Spacing X (m)" span={1}>
						<Controller name="SpacingX" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<InputNumber {...field} style={{ width: "100%" }} precision={2} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Spacing Y (m)" span={1}>
						<Controller name="SpacingY" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<InputNumber {...field} style={{ width: "100%" }} precision={2} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Orientation (°)" span={1}>
						<Controller name="Orientation" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<InputNumber {...field} style={{ width: "100%" }} min={0} max={360} precision={1} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Program" span={1}>
						<Controller name="DrillProgram" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> : <Input {...field} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Comments" span={2}>
						<Controller name="Comments" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<Input.TextArea {...field} rows={3} />
						)} />
					</Descriptions.Item>
				</Descriptions>
			</Card>
		</div >
	);
};
