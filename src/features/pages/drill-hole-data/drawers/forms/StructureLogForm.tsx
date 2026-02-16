/**
 * StructureLog Form
 *
 * Standalone form for creating/editing structural feature log entries.
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { Form, Input, InputNumber, Select } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { structureLogSchema, createEmptyStructureLogData } from "../../validation/structurelog-schemas";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	return String(option?.label ?? "").toLowerCase().includes(input.toLowerCase());
};

export const StructureLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.StructureLog,
		idField: "StructureLogId",
		schema: structureLogSchema,
		defaultFactory: createEmptyStructureLogData,
	});

	const title = mode === "create"
		? "New Structure Log Entry"
		: `Edit Structure Log: ${rowData?.Depth?.toFixed(2) ?? "0.00"}m`;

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
				{/* Location */}
				<FormFieldGroup title="Location" columns={2}>
					<Controller
						name="Depth"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Depth (m)"
								required
								validateStatus={form.hasError("Depth") ? "error" : undefined}
								help={form.getError("Depth")}
								style={form.fieldItemStyle("Depth")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("Depth")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="StructureType"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Structure Type"
								required
								validateStatus={form.hasError("StructureType") ? "error" : undefined}
								help={form.getError("StructureType")}
								style={form.fieldItemStyle("StructureType")}
							>
								<Select
									{...field}
									allowClear
									showSearch
									filterOption={filterOption}
									placeholder="Select structure type"
									status={form.inputStatus("StructureType")}
									options={[
										{ value: "Fault", label: "Fault" },
										{ value: "Joint", label: "Joint" },
										{ value: "Fracture", label: "Fracture" },
										{ value: "Vein", label: "Vein" },
										{ value: "Foliation", label: "Foliation" },
										{ value: "Bedding", label: "Bedding" },
										{ value: "Contact", label: "Contact" },
										{ value: "Shear", label: "Shear Zone" },
									]}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Orientation */}
				<FormFieldGroup title="Orientation" columns={2}>
					<Controller
						name="Dip"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Dip (0–90°)"
								validateStatus={form.hasError("Dip") ? "error" : undefined}
								help={form.getError("Dip")}
								style={form.fieldItemStyle("Dip")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									max={90}
									precision={1}
									placeholder="0.0"
									addonAfter="°"
									status={form.inputStatus("Dip")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="DipDirection"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Dip Direction (0–360°)"
								validateStatus={form.hasError("DipDirection") ? "error" : undefined}
								help={form.getError("DipDirection")}
								style={form.fieldItemStyle("DipDirection")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									max={360}
									precision={1}
									placeholder="0.0"
									addonAfter="°"
									status={form.inputStatus("DipDirection")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Properties */}
				<FormFieldGroup title="Properties" columns={2}>
					<Controller
						name="Roughness"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Roughness"
								validateStatus={form.hasError("Roughness") ? "error" : undefined}
								help={form.getError("Roughness")}
								style={form.fieldItemStyle("Roughness")}
							>
								<Select
									{...field}
									allowClear
									showSearch
									filterOption={filterOption}
									placeholder="Select roughness"
									status={form.inputStatus("Roughness")}
									options={[
										{ value: "Polished", label: "Polished" },
										{ value: "Slickensided", label: "Slickensided" },
										{ value: "Smooth", label: "Smooth" },
										{ value: "Rough", label: "Rough" },
										{ value: "VeryRough", label: "Very Rough" },
									]}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="Infill"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Infill"
								validateStatus={form.hasError("Infill") ? "error" : undefined}
								help={form.getError("Infill")}
								style={form.fieldItemStyle("Infill")}
							>
								<Select
									{...field}
									allowClear
									showSearch
									filterOption={filterOption}
									placeholder="Select infill"
									status={form.inputStatus("Infill")}
									options={[
										{ value: "None", label: "None" },
										{ value: "Calcite", label: "Calcite" },
										{ value: "Quartz", label: "Quartz" },
										{ value: "Clay", label: "Clay" },
										{ value: "Gouge", label: "Gouge" },
										{ value: "Sulphide", label: "Sulphide" },
									]}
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
