/**
 * RockMechanicLog Form
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { Form, Input, InputNumber } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { rockMechanicLogSchema, createEmptyRockMechanicLogData } from "../../validation/rockmechaniclog-schemas";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

export const RockMechanicLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.RockMechanicLog,
		idField: "RockMechanicLogId",
		schema: rockMechanicLogSchema,
		defaultFactory: createEmptyRockMechanicLogData,
	});

	const title = mode === "create"
		? "New Rock Mechanic Entry"
		: `Edit Rock Mechanic: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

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

				<FormFieldGroup title="Strength" columns={2}>
					<Controller
						name="UCS_MPa"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="UCS (MPa)"
								validateStatus={form.hasError("UCS_MPa") ? "error" : undefined}
								help={form.getError("UCS_MPa")}
								style={form.fieldItemStyle("UCS_MPa")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={1} placeholder="0.0" addonAfter="MPa" status={form.inputStatus("UCS_MPa")} />
							</Form.Item>
						)}
					/>
					<Controller
						name="TensileStrength_MPa"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Tensile Strength (MPa)"
								validateStatus={form.hasError("TensileStrength_MPa") ? "error" : undefined}
								help={form.getError("TensileStrength_MPa")}
								style={form.fieldItemStyle("TensileStrength_MPa")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={1} placeholder="0.0" addonAfter="MPa" status={form.inputStatus("TensileStrength_MPa")} />
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Elasticity" columns={2}>
					<Controller
						name="YoungsModulus_GPa"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Young's Modulus (GPa)"
								validateStatus={form.hasError("YoungsModulus_GPa") ? "error" : undefined}
								help={form.getError("YoungsModulus_GPa")}
								style={form.fieldItemStyle("YoungsModulus_GPa")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} precision={1} placeholder="0.0" addonAfter="GPa" status={form.inputStatus("YoungsModulus_GPa")} />
							</Form.Item>
						)}
					/>
					<Controller
						name="PoissonsRatio"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Poisson's Ratio"
								validateStatus={form.hasError("PoissonsRatio") ? "error" : undefined}
								help={form.getError("PoissonsRatio")}
								style={form.fieldItemStyle("PoissonsRatio")}
							>
								<InputNumber {...field} style={{ width: "100%" }} min={0} max={0.5} precision={2} step={0.01} placeholder="0.00" status={form.inputStatus("PoissonsRatio")} />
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
