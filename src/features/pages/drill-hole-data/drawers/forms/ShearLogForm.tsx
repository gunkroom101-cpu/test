/**
 * ShearLog Form
 *
 * Standalone form for creating/editing shear log entries.
 * Works inside FormDrawer or independently.
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { Form, Input, InputNumber, Select } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { shearLogSchema, createEmptyShearLogData } from "../../validation/shearlog-schemas";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

/** Standard filter for Select/AutoComplete */
const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	return String(option?.label ?? "").toLowerCase().includes(input.toLowerCase());
};

export const ShearLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.ShearLog,
		idField: "ShearLogId",
		schema: shearLogSchema,
		defaultFactory: createEmptyShearLogData,
	});

	const title = mode === "create"
		? "New Shear Log Entry"
		: `Edit Shear Log: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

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
				{/* Depth Interval */}
				<FormFieldGroup title="Depth Interval" columns={2}>
					<Controller
						name="DepthFrom"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="From (m)"
								required
								validateStatus={form.hasError("DepthFrom") ? "error" : undefined}
								help={form.getError("DepthFrom")}
								style={form.fieldItemStyle("DepthFrom")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("DepthFrom")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="DepthTo"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="To (m)"
								required
								validateStatus={form.hasError("DepthTo") ? "error" : undefined}
								help={form.getError("DepthTo")}
								style={form.fieldItemStyle("DepthTo")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("DepthTo")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Classification */}
				<FormFieldGroup title="Shear Classification" columns={2}>
					<Controller
						name="ShearType"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Shear Type"
								validateStatus={form.hasError("ShearType") ? "error" : undefined}
								help={form.getError("ShearType")}
								style={form.fieldItemStyle("ShearType")}
							>
								<Select
									{...field}
									allowClear
									showSearch
									filterOption={filterOption}
									placeholder="Select shear type"
									status={form.inputStatus("ShearType")}
									options={[
										{ value: "Brittle", label: "Brittle" },
										{ value: "Ductile", label: "Ductile" },
										{ value: "BrittleDuctile", label: "Brittle-Ductile" },
									]}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="ShearIntensity"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Intensity"
								validateStatus={form.hasError("ShearIntensity") ? "error" : undefined}
								help={form.getError("ShearIntensity")}
								style={form.fieldItemStyle("ShearIntensity")}
							>
								<Select
									{...field}
									allowClear
									showSearch
									filterOption={filterOption}
									placeholder="Select intensity"
									status={form.inputStatus("ShearIntensity")}
									options={[
										{ value: "Weak", label: "Weak" },
										{ value: "Moderate", label: "Moderate" },
										{ value: "Strong", label: "Strong" },
										{ value: "Intense", label: "Intense" },
									]}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Orientation */}
				<FormFieldGroup title="Orientation" columns={1}>
					<Controller
						name="ShearOrientation"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Orientation"
								validateStatus={form.hasError("ShearOrientation") ? "error" : undefined}
								help={form.getError("ShearOrientation")}
								style={form.fieldItemStyle("ShearOrientation")}
							>
								<Input
									{...field}
									value={field.value ?? ""}
									placeholder="e.g., NE-SW, subvertical"
									status={form.inputStatus("ShearOrientation")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Notes */}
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
								<TextArea
									{...field}
									value={field.value ?? ""}
									rows={3}
									placeholder="Additional notes"
									status={form.inputStatus("Comments")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>
			</Form>
		</FormDrawer>
	);
};
