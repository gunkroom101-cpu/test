/**
 * MetaDataLog Form
 *
 * Form for creating/editing metadata log entries.
 * Uses proper lookup dropdowns for:
 * - Organization → Classification_Organization
 * - Casing → Lookup_Casing
 * - CasingClass → Lookup_CasingClass
 * - CasingSize → Lookup_CasingSize
 *
 * @module drill-hole-data/drawers/forms
 */

import { AutoComplete, Form, Input, InputNumber } from "antd";
import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { createEmptyMetaDataLogData, metaDataLogSchema } from "../../validation/metadatalog-schemas";

import { Controller } from "react-hook-form";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";
import React from "react";
import { SectionKey } from "../../types/data-contracts";
import { useLookups } from "#src/data-access/hooks/useLookups.js";

const { TextArea } = Input;

const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	return String(option?.label ?? "").toLowerCase().includes(input.toLowerCase());
};

export const MetaDataLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.MetaDataLog,
		idField: "MetaDataLogId",
		schema: metaDataLogSchema,
		defaultFactory: createEmptyMetaDataLogData,
	});

	const {
		Organization: organizationOptions,
		Casing: casingOptions,
		CasingClass: casingClassOptions,
		CasingSize: casingSizeOptions,
	} = useLookups();

	const title = mode === "create"
		? "New MetaData Log Entry"
		: `Edit MetaData Log: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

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

				{/* Organization */}
				<FormFieldGroup title="Organization" columns={1}>
					<Controller
						name="Organization"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Organization"
								required
								validateStatus={form.hasError("Organization") ? "error" : undefined}
								help={form.getError("Organization")}
								style={form.fieldItemStyle("Organization")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select organization"
									options={organizationOptions || []}
									status={form.inputStatus("Organization")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Casing */}
				<FormFieldGroup title="Casing" columns={3}>
					<Controller
						name="Casing"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Casing"
								required
								validateStatus={form.hasError("Casing") ? "error" : undefined}
								help={form.getError("Casing")}
								style={form.fieldItemStyle("Casing")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select casing"
									options={casingOptions || []}
									status={form.inputStatus("Casing")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="CasingClass"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Casing Class"
								required
								validateStatus={form.hasError("CasingClass") ? "error" : undefined}
								help={form.getError("CasingClass")}
								style={form.fieldItemStyle("CasingClass")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select casing class"
									options={casingClassOptions || []}
									status={form.inputStatus("CasingClass")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="CasingSize"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Casing Size"
								required
								validateStatus={form.hasError("CasingSize") ? "error" : undefined}
								help={form.getError("CasingSize")}
								style={form.fieldItemStyle("CasingSize")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select casing size"
									options={casingSizeOptions || []}
									status={form.inputStatus("CasingSize")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Additional */}
				<FormFieldGroup title="Additional" columns={2}>
					<Controller
						name="CasingDepth"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Casing Depth (m)"
								style={form.fieldItemStyle("CasingDepth")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("CasingDepth")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="Redox"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Redox"
								style={form.fieldItemStyle("Redox")}
							>
								<Input
									{...field}
									value={field.value ?? ""}
									placeholder="Redox value"
									status={form.inputStatus("Redox")}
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
