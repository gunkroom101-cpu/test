/**
 * MagSusLog Form
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { Form, Input, InputNumber } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { magSusLogSchema, createEmptyMagSusLogData } from "../../validation/magsuslog-schemas";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

export const MagSusLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.MagSusLog,
		idField: "MagSusLogId",
		schema: magSusLogSchema,
		defaultFactory: createEmptyMagSusLogData,
	});

	const title = mode === "create"
		? "New Magnetic Susceptibility Entry"
		: `Edit Mag Sus: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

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

				<FormFieldGroup title="Measurement" columns={1}>
					<Controller
						name="MagneticSusceptibility"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Magnetic Susceptibility" required
								validateStatus={form.hasError("MagneticSusceptibility") ? "error" : undefined}
								help={form.getError("MagneticSusceptibility")}
								style={form.fieldItemStyle("MagneticSusceptibility")}
							>
								<InputNumber {...field} style={{ width: "100%" }} precision={2} placeholder="0.00" status={form.inputStatus("MagneticSusceptibility")} />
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
