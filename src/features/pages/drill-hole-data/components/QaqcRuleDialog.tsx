/**
 * QaqcRuleDialog Component
 *
 * Modal dialog for selecting and editing QAQC insertion rules.
 * Manages standard sequence configuration with drag-and-drop ordering.
 *
 * Migrated from Migrate/src/pages/drill-hole/components/QaqcRuleDialog.tsx
 * - Replaced LookupResolver → useLookups hook
 * - Replaced useSampleStore → qaqcConfigService (dataLayer)
 * - Replaced SheetFormField → standard AntD form components
 *
 * @module drill-hole-data/components
 */

import { DeleteOutlined, DownOutlined, UpOutlined } from "@ant-design/icons";
import {
	App,
	Button,
	Card,
	Descriptions,
	Form,
	Input,
	InputNumber,
	List,
	Modal,
	Select,
	Space,
	Switch,
	Typography,
} from "antd";
import React, { useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";

import { qaqcConfigService } from "../../../../data-access/domain/qaqc-config";
import { useLookups } from "../../../../data-access/hooks/useLookups";
import type { QaqcInsertionRule, StandardSequenceEntry } from "../utils/sampleIdGenerator";

const { Title, Text } = Typography;

interface QaqcRuleDialogProps {
	open: boolean;
	onClose: () => void;
	onRuleSelected: (rule: QaqcInsertionRule) => void;
	organization?: string;
	laboratory?: string;
	laboratoryOptions?: Array<{ value: string; label: string }>;
}

export function QaqcRuleDialog({
	open,
	onClose,
	onRuleSelected,
	organization,
	laboratory,
}: QaqcRuleDialogProps) {
	const { message } = App.useApp();

	const [isEditMode, setIsEditMode] = useState(false);
	const [availableRules, setAvailableRules] = useState<QaqcInsertionRule[]>([]);
	const [selectedRuleId, setSelectedRuleId] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const {
		control,
		handleSubmit,
		reset,
		watch,
		formState: { errors },
	} = useForm<QaqcInsertionRule>({
		defaultValues: {
			Code: "",
			Description: "",
			Organization: organization || "",
			SampleIdPrefix: "",
			SampleIntervalSize: 1.0,
			BlankFrequency: 25,
			StandardFrequency: 25,
			PrepDupFrequency: 50,
			FDupFrequency: 50,
			StandardSequence: [],
		},
	});

	// Manage StandardSequence array
	const { fields, append, remove, move, update } = useFieldArray({
		control,
		name: "StandardSequence",
	});

	// Standard options from lookups (NOT LookupResolver)
	const [selectedStandardId, setSelectedStandardId] = useState<string>("");
	const [standardOptions, setStandardOptions] = useState<Array<{ value: string; label: string }>>([]);

	// Load standard options from QAQC config service
	useEffect(() => {
		qaqcConfigService.getStandards()
			.then(standards => {
				setStandardOptions(
					standards.map(s => ({
						value: (s as any).StandardId || (s as any).QCReferenceId || "",
						label: (s as any).StandardId || (s as any).Code || "",
					})),
				);
			})
			.catch(err => console.error("[QaqcRuleDialog] Failed to load standards:", err));
	}, []);

	// Handler to add standard to sequence
	const handleAddStandard = () => {
		if (selectedStandardId) {
			append({
				StandardId: selectedStandardId,
				SortOrder: fields.length + 1,
				IsRepeatStart: false,
			});
			setSelectedStandardId("");
		}
	};

	const handleMoveUp = (index: number) => {
		if (index > 0) move(index, index - 1);
	};

	const handleMoveDown = (index: number) => {
		if (index < fields.length - 1) move(index, index + 1);
	};

	const handleToggleRepeatStart = (index: number) => {
		const currentField = fields[index];
		const newIsRepeatStart = !currentField.IsRepeatStart;

		if (newIsRepeatStart) {
			fields.forEach((field, i) => {
				if (i !== index && field.IsRepeatStart) {
					update(i, { ...field, IsRepeatStart: false });
				}
			});
		}

		update(index, { ...currentField, IsRepeatStart: newIsRepeatStart });
	};

	// Fetch available rules when dialog opens (via qaqcConfigService → dataLayer)
	useEffect(() => {
		if (open) {
			qaqcConfigService.getInsertionRules()
				.then(rules => {
					// Filter by organization if provided
					const filtered = organization
						? rules.filter((r: any) => r.Organization === organization || !r.Organization)
						: rules;
					setAvailableRules(filtered as unknown as QaqcInsertionRule[]);
				})
				.catch(error => {
					console.error("[QaqcRuleDialog] Failed to fetch rules:", error);
					message.error("Failed to load QAQC rules");
					setAvailableRules([]);
				});
		}
	}, [open, organization, message]);

	// Selection handlers
	const handleCancel = () => onClose();

	const handleEdit = () => {
		const selectedRule = availableRules.find(r => r.QCInsertionRuleId === selectedRuleId);
		if (selectedRule) {
			reset(selectedRule);
			setIsEditMode(true);
		} else {
			message.warning("Please select a rule to edit");
		}
	};

	const handleNew = () => {
		reset({
			Code: "",
			Description: "",
			Organization: organization || "",
			SampleIdPrefix: "",
			SampleIntervalSize: 1.0,
			BlankFrequency: 25,
			StandardFrequency: 25,
			PrepDupFrequency: 50,
			FDupFrequency: 50,
			StandardSequence: [],
		});
		setIsEditMode(true);
	};

	const handleOk = () => {
		const selectedRule = availableRules.find(r => r.QCInsertionRuleId === selectedRuleId);
		if (selectedRule) {
			onRuleSelected(selectedRule);
			onClose();
		} else {
			message.warning("Please select a rule");
		}
	};

	const handleFormCancel = () => {
		setIsEditMode(false);
		reset();
	};

	const handleSave = async (data: QaqcInsertionRule) => {
		try {
			setLoading(true);
			const normalizedData = {
				...data,
				StandardSequence: data.StandardSequence?.map((item: StandardSequenceEntry, index: number) => ({
					...item,
					SortOrder: index + 1,
				})) || [],
			};

			// Save through qaqcConfigService → dataLayer
			if (normalizedData.QCInsertionRuleId) {
				await qaqcConfigService.updateInsertionRule(
					normalizedData.QCInsertionRuleId,
					normalizedData as any,
				);
			} else {
				await qaqcConfigService.createInsertionRule(normalizedData as any);
			}

			message.success("QAQC rule saved successfully");

			// Refresh
			const rules = await qaqcConfigService.getInsertionRules();
			const filtered = organization
				? rules.filter((r: any) => r.Organization === organization || !r.Organization)
				: rules;
			setAvailableRules(filtered as unknown as QaqcInsertionRule[]);

			const savedRule = (filtered as any[]).find(r => r.Code === (normalizedData as any).Code);
			if (savedRule) {
				onRuleSelected(savedRule as unknown as QaqcInsertionRule);
			}

			setIsEditMode(false);
			onClose();
		} catch (error: any) {
			console.error("[QaqcRuleDialog] Failed to save:", error);
			message.error("Failed to save QAQC rule");
		} finally {
			setLoading(false);
		}
	};

	// ============================================================================
	// Selection Mode UI
	// ============================================================================

	const renderSelectionMode = () => (
		<Form layout="vertical">
			<Form.Item label="Select Existing QAQC Insertion Rules">
				<Select
					placeholder="Choose a rule"
					value={selectedRuleId}
					onChange={setSelectedRuleId}
					options={availableRules.map(rule => ({
						value: rule.QCInsertionRuleId,
						label: (rule as any).Code || rule.QCInsertionRuleId,
					}))}
					style={{ width: "100%" }}
				/>
			</Form.Item>
		</Form>
	);

	// ============================================================================
	// Edit/Create Mode UI
	// ============================================================================

	const renderEditMode = () => (
		<Form layout="vertical">
			<Card size="small" style={{ marginBottom: 16 }}>
				<Title level={5} style={{ color: "#1890ff" }}>Rule Information</Title>
				<Descriptions bordered size="small" column={2}
					labelStyle={{ fontWeight: "bold", backgroundColor: "#f0f0f0", padding: "2px 8px", width: 140 }}
					contentStyle={{ padding: "2px 8px" }}
				>
					<Descriptions.Item label="Name" span={2}>
						<Controller name="Code" control={control} render={({ field }) => (
							<Input {...field} placeholder="e.g., SORES_RULE" status={errors.Code ? "error" : ""} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Description" span={2}>
						<Controller name="Description" control={control} render={({ field }) => (
							<Input.TextArea {...field} placeholder="Rule description" rows={2} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Prefix" span={1}>
						<Controller name="SampleIdPrefix" control={control} render={({ field }) => (
							<Input {...field} placeholder="e.g., SORES_F" />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Interval (m)" span={1}>
						<Controller name="SampleIntervalSize" control={control} render={({ field }) => (
							<InputNumber {...field} min={0.1} step={0.5} style={{ width: "100%" }} />
						)} />
					</Descriptions.Item>
				</Descriptions>
			</Card>

			<Card size="small" style={{ marginBottom: 16 }}>
				<Title level={5} style={{ color: "#722ed1" }}>QAQC Frequencies</Title>
				<Descriptions bordered size="small" column={1}
					labelStyle={{ fontWeight: "bold", backgroundColor: "#f0f0f0", padding: "2px 8px", width: 140 }}
					contentStyle={{ padding: "2px 8px" }}
				>
					<Descriptions.Item label="Blank">
						<Controller name="BlankFrequency" control={control} render={({ field }) => (
							<InputNumber {...field} min={1} style={{ width: "100%" }} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Standard">
						<Controller name="StandardFrequency" control={control} render={({ field }) => (
							<InputNumber {...field} min={1} style={{ width: "100%" }} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Prep Dup">
						<Controller name="PrepDupFrequency" control={control} render={({ field }) => (
							<InputNumber {...field} min={1} style={{ width: "100%" }} />
						)} />
					</Descriptions.Item>
					<Descriptions.Item label="Field Dup">
						<Controller name="FDupFrequency" control={control} render={({ field }) => (
							<InputNumber {...field} min={1} style={{ width: "100%" }} />
						)} />
					</Descriptions.Item>
				</Descriptions>

				<Card size="small" style={{ marginTop: 16 }}>
					<Title level={5}>Standard Sequence</Title>
					<Text type="secondary" style={{ display: "block", marginBottom: 16 }}>
						Define ordered sequence of standards with optional repeat section
					</Text>

					{fields.length > 0 ? (
						<List
							dataSource={fields}
							renderItem={(field, index) => (
								<List.Item
									actions={[
										<Button key="up" size="small" icon={<UpOutlined />}
											onClick={() => handleMoveUp(index)} disabled={index === 0} />,
										<Button key="down" size="small" icon={<DownOutlined />}
											onClick={() => handleMoveDown(index)} disabled={index === fields.length - 1} />,
										<Button key="delete" size="small" danger icon={<DeleteOutlined />}
											onClick={() => remove(index)} />,
									]}
								>
									<Space>
										<Text strong>#{index + 1}</Text>
										<Text>{field.StandardId}</Text>
										<Switch
											checkedChildren="Repeat Start"
											unCheckedChildren="No Repeat"
											checked={field.IsRepeatStart}
											onChange={() => handleToggleRepeatStart(index)}
										/>
									</Space>
								</List.Item>
							)}
						/>
					) : (
						<Text type="secondary">No standards in sequence. Add standards below.</Text>
					)}

					<Space style={{ marginTop: 16 }}>
						<Select
							placeholder="Select Standard"
							value={selectedStandardId}
							onChange={setSelectedStandardId}
							options={standardOptions}
							style={{ width: 200 }}
						/>
						<Button onClick={handleAddStandard} disabled={!selectedStandardId}>
							Add to Sequence
						</Button>
					</Space>
				</Card>
			</Card>
		</Form>
	);

	// ============================================================================
	// Modal Footer
	// ============================================================================

	const footer = isEditMode ? (
		<Space>
			<Button onClick={handleFormCancel}>Cancel</Button>
			<Button type="primary" onClick={handleSubmit(handleSave)} loading={loading}>
				Save
			</Button>
		</Space>
	) : (
		<Space>
			<Button onClick={handleCancel}>Cancel</Button>
			<Button onClick={handleEdit} disabled={!selectedRuleId}>Edit</Button>
			<Button onClick={handleNew}>New</Button>
			<Button onClick={handleOk} type="primary" disabled={!selectedRuleId}>Ok</Button>
		</Space>
	);

	return (
		<Modal
			open={open}
			onCancel={onClose}
			footer={footer}
			width={600}
			title={isEditMode ? "QAQC Insertion Rule" : "Select QAQC Insertion Rule"}
		>
			{isEditMode ? renderEditMode() : renderSelectionMode()}
		</Modal>
	);
}
