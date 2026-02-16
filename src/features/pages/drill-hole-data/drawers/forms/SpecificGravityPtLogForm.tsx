/**
 * SpecificGravityPtLog Form
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { Form, Input, InputNumber } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { specificGravityPtLogSchema, createEmptySpecificGravityPtLogData } from "../../validation/specificgravityptlog-schemas";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

export const SpecificGravityPtLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.SpecificGravityPtLog,
		idField: "SpecificGravityPtLogId",
		schema: specificGravityPtLogSchema,
		defaultFactory: createEmptySpecificGravityPtLogData,
	});

	const title = mode === "create"
		? "New Specific Gravity Entry"
		: `Edit Specific Gravity: ${rowData?.Depth?.toFixed(2) ?? "0.00"}m`;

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
				<FormFieldGroup title="Location" columns={1}>
					<Controller
						name="Depth"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Depth (m)" required
								validateStatus={form.hasError("Depth") ? "error" : undefined}
								help={form.getError("Depth")}
								style={form.fieldItemStyle("Depth")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={2} placeholder="0.00" status={form.inputStatus("Depth")} />
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Measurement" columns={2}>
					<Controller
						name="SpecificGravity"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Specific Gravity" required
								validateStatus={form.hasError("SpecificGravity") ? "error" : undefined}
								help={form.getError("SpecificGravity")}
								style={form.fieldItemStyle("SpecificGravity")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={3} step={0.001} placeholder="0.000" status={form.inputStatus("SpecificGravity")} />
							</Form.Item>
						)}
					/>
					<Controller
						name="Method"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Method"
								validateStatus={form.hasError("Method") ? "error" : undefined}
								help={form.getError("Method")}
								style={form.fieldItemStyle("Method")}
							>
								<Input {...field} value={field.value ?? ""} placeholder="e.g., Water Displacement, Pycnometer" status={form.inputStatus("Method")} />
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
