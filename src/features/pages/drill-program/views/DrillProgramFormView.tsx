/**
 * DrillProgramFormView Component
 *
 * Create/edit/view form for drill programs.
 * Uses drillProgramStore → drillProgramService → dataLayer.
 *
 * Migrated from Migrate/src/pages/drill-program/views/DrillProgramFormView.tsx
 *
 * @module features/pages/drill-program/views
 */

import {
	ArrowLeftOutlined,
	DeleteOutlined,
	EditOutlined,
	SaveOutlined,
} from "@ant-design/icons";
import {
	Button,
	Card,
	DatePicker,
	Descriptions,
	Input,
	InputNumber,
	Modal,
	Select,
	Space,
	Spin,
	Typography,
} from "antd";
import { Controller, useForm } from "react-hook-form";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import type { CreateDrillProgramDto } from "../../../../data-access/api/database/data-contracts";
import dayjs from "dayjs";
import { useDrillProgramDetail } from "../hooks";
import { useDrillProgramStore } from "../store/drill-program-store";
import { useLookups } from "../../../../data-access/hooks/useLookups";

const { Title, Text } = Typography;

export const DrillProgramFormView: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();

	const isCreate = !id || id === "new";
	const [isEditMode, setIsEditMode] = useState(isCreate);
	const readOnly = !isEditMode;

	const { program, isLoading, error } = useDrillProgramDetail(isCreate ? undefined : id);
	const { createProgram, updateProgram, deleteProgram, isSaving } = useDrillProgramStore();
	const { Organization, Project, Company, RigType } = useLookups();

	const { control, handleSubmit, reset, formState: { isDirty } } = useForm<CreateDrillProgramDto>({
		defaultValues: program || {},
	});

	useEffect(() => {
		if (program) reset(program);
	}, [program, reset]);

	const onSubmitForm = handleSubmit(async (data) => {
		try {
			if (isCreate) {
				const created = await createProgram({
					...data,
					DrillProgramId: crypto.randomUUID(),
					ActiveInd: true,
				} as any);
				navigate(`/drill-program/${created.DrillProgramId}`);
			} else if (id) {
				await updateProgram(id, data as any);
				setIsEditMode(false);
			}
		} catch { /* handled by store */ }
	});

	const handleDelete = () => {
		Modal.confirm({
			title: "Delete Program",
			content: "Are you sure?",
			okType: "danger",
			onOk: async () => { if (id) { await deleteProgram(id); navigate("/drill-program"); } },
		});
	};

	if (isLoading && !isCreate) return <div style={{ textAlign: "center", padding: 60 }}><Spin size="large" /></div>;

	return (
		<div style={{ padding: 24 }}>
			<div style={{ marginBottom: 24 }}>
				<Space style={{ width: "100%", justifyContent: "space-between" }}>
					<Space>
						<Button icon={<ArrowLeftOutlined />} onClick={() => navigate("/drill-program")}>Back</Button>
						<Title level={3} style={{ margin: 0 }}>
							{isCreate ? "Create Program" : `Program: ${program?.DrillProgram || id}`}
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
								<Button onClick={() => { reset(program || {}); setIsEditMode(false); }}>Cancel</Button>
								<Button type="primary" icon={<SaveOutlined />} onClick={onSubmitForm}
									loading={isSaving} disabled={!isDirty && !isCreate}>
									{isCreate ? "Create" : "Save"}
								</Button>
							</>
						)}
					</Space>
				</Space>
			</div>

			<Card title="Program Details" size="small" style={{ marginBottom: 16 }}>
				<Descriptions bordered size="small" column={2}
					labelStyle={{ fontWeight: "bold", backgroundColor: "#f0f0f0", padding: "4px 12px", width: 160 }}
					contentStyle={{ padding: "4px 12px" }}>
					<Descriptions.Item label="Program Name" span={2}>
						<Controller name="DrillProgram" control={control} render={({ field }) => (
							readOnly ? <Text strong>{field.value}</Text> : <Input {...field} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Program Code" span={1}>
						<Controller name="ProgramCode" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> : <Input {...field} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Program Type" span={1}>
						<Controller name="ProgramType" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> : <Input {...field} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Organization" span={1}>
						<Controller name="Organization" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<Select {...field} options={Organization} style={{ width: "100%" }} showSearch optionFilterProp="label" />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Project" span={1}>
						<Controller name="Project" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<Select {...field} options={Project} style={{ width: "100%" }} showSearch optionFilterProp="label" />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Contractor" span={1}>
						<Controller name="Contractor" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<Select {...field} options={Company} style={{ width: "100%" }} showSearch optionFilterProp="label" />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Rig Type" span={1}>
						<Controller name="RigType" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<Select {...field} options={RigType} style={{ width: "100%" }} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Status" span={1}>
						<Controller name="Status" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> : <Input {...field} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Budget" span={1}>
						<Controller name="Budget" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value != null ? `$${Number(field.value).toLocaleString()}` : "N/A"}</Text> :
								<InputNumber {...field} style={{ width: "100%" }} precision={2} prefix="$" />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Planned Start" span={1}>
						<Controller name="PlannedStart" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value ? new Date(field.value).toLocaleDateString() : "N/A"}</Text> :
								<DatePicker value={field.value ? dayjs(field.value) : null}
									onChange={d => field.onChange(d?.toISOString())} style={{ width: "100%" }} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Planned End" span={1}>
						<Controller name="PlannedEnd" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value ? new Date(field.value).toLocaleDateString() : "N/A"}</Text> :
								<DatePicker value={field.value ? dayjs(field.value) : null}
									onChange={d => field.onChange(d?.toISOString())} style={{ width: "100%" }} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Objectives" span={2}>
						<Controller name="Objectives" control={control} render={({ field }) => (
							readOnly ? <Text>{field.value}</Text> :
								<Input.TextArea {...field} rows={3} placeholder="Program objectives" />
						)} />
					</Descriptions.Item>
				</Descriptions>
			</Card>
		</div>
	);
};
