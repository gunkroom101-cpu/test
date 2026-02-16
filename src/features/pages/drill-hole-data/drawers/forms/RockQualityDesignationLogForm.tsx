/**
 * RockQualityDesignationLog Form
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { Form, Input, InputNumber, Select } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { rockQualityDesignationLogSchema, createEmptyRockQualityDesignationLogData } from "../../validation/rockqualitydesignationlog-schemas";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	return String(option?.label ?? "").toLowerCase().includes(input.toLowerCase());
};

export const RockQualityDesignationLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.RockQualityDesignationLog,
		idField: "RockQualityDesignationLogId",
		schema: rockQualityDesignationLogSchema,
		defaultFactory: createEmptyRockQualityDesignationLogData,
	});

	const title = mode === "create"
		? "New RQD Entry"
		: `Edit RQD: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

	return (
		<FormDrawer
			open={open}
			onClose={form.onCancel}
			onSave={form.onSave}
			title={title}
			isDirty={form.isDirty}
			isValid={form.isValid}
		>
			<Form layout="vertical">
				<FormFieldGroup title="Depth Interval" columns={2}>
					<Controller
						name="DepthFrom"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="From (m)" required
								validateStatus={form.hasError("DepthFrom") ? "error" : undefined}
								help={form.getError("DepthFrom")}
								style={form.fieldItemStyle("DepthFrom")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={2} placeholder="0.00" status={form.inputStatus("DepthFrom")} />
							</Form.Item>
						)}
					/>
					<Controller
						name="DepthTo"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="To (m)" required
								validateStatus={form.hasError("DepthTo") ? "error" : undefined}
								help={form.getError("DepthTo")}
								style={form.fieldItemStyle("DepthTo")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={2} placeholder="0.00" status={form.inputStatus("DepthTo")} />
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Measurement" columns={2}>
					<Controller
						name="RQD_Percent"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="RQD %"
								validateStatus={form.hasError("RQD_Percent") ? "error" : undefined}
								help={form.getError("RQD_Percent")}
								style={form.fieldItemStyle("RQD_Percent")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} max={100} precision={1} placeholder="0.0" addonAfter="%" status={form.inputStatus("RQD_Percent")} />
							</Form.Item>
						)}
					/>
					<Controller
						name="RockQuality"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Rock Quality"
								validateStatus={form.hasError("RockQuality") ? "error" : undefined}
								help={form.getError("RockQuality")}
								style={form.fieldItemStyle("RockQuality")}
							>
								<Select
									{...field}
									allowClear
									showSearch
									filterOption={filterOption}
									placeholder="Select rock quality"
									status={form.inputStatus("RockQuality")}
									options={[
										{ value: "VeryPoor", label: "Very Poor (0-25%)" },
										{ value: "Poor", label: "Poor (25-50%)" },
										{ value: "Fair", label: "Fair (50-75%)" },
										{ value: "Good", label: "Good (75-90%)" },
										{ value: "Excellent", label: "Excellent (90-100%)" },
									]}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Notes" columns={1}>
					<Controller
						name="Comments"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Comments"
								validateStatus={form.hasError("Comments") ? "error" : undefined}
								help={form.getError("Comments")}
								style={form.fieldItemStyle("Comments")}
							>
								<TextArea {...field} value={field.value ?? ""} rows={3} placeholder="Additional notes" status={form.inputStatus("Comments")} />
							</Form.Item>
						)}
					/>
				</FormFieldGroup>
			</Form>
		</FormDrawer>
	);
};
