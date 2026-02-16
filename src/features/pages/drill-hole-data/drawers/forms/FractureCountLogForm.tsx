/**
 * FractureCountLog Form
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { Form, Input, InputNumber } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { fractureCountLogSchema, createEmptyFractureCountLogData } from "../../validation/fracturecountlog-schemas";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

export const FractureCountLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.FractureCountLog,
		idField: "FractureCountLogId",
		schema: fractureCountLogSchema,
		defaultFactory: createEmptyFractureCountLogData,
	});

	const title = mode === "create"
		? "New Fracture Count Entry"
		: `Edit Fracture Count: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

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
								label="From (m)"
								required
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
								label="To (m)"
								required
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
						name="FractureCount"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Fracture Count"
								validateStatus={form.hasError("FractureCount") ? "error" : undefined}
								help={form.getError("FractureCount")}
								style={form.fieldItemStyle("FractureCount")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={0} placeholder="0" status={form.inputStatus("FractureCount")} />
							</Form.Item>
						)}
					/>
					<Controller
						name="FracturesPerMeter"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Fractures/m"
								validateStatus={form.hasError("FracturesPerMeter") ? "error" : undefined}
								help={form.getError("FracturesPerMeter")}
								style={form.fieldItemStyle("FracturesPerMeter")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={1} placeholder="0.0" status={form.inputStatus("FracturesPerMeter")} />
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
