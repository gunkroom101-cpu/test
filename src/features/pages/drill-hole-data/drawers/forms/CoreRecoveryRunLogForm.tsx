/**
 * CoreRecoveryRunLog Form
 *
 * Standalone form for creating/editing core recovery run log entries.
 * Works inside FormDrawer or independently.
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { Form, Input, InputNumber } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { coreRecoveryRunLogSchema, createEmptyCoreRecoveryRunLogData } from "../../validation/corerecoveryrunlog-schemas";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

export const CoreRecoveryRunLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.CoreRecoveryRunLog,
		idField: "CoreRecoveryRunLogId",
		schema: coreRecoveryRunLogSchema,
		defaultFactory: createEmptyCoreRecoveryRunLogData,
	});

	const title = mode === "create"
		? "New Core Recovery Run"
		: `Edit Core Recovery: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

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

				{/* Run Details */}
				<FormFieldGroup title="Run Details" columns={2}>
					<Controller
						name="Run"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Run"
								validateStatus={form.hasError("Run") ? "error" : undefined}
								help={form.getError("Run")}
								style={form.fieldItemStyle("Run")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={1}
									precision={0}
									placeholder="Run number"
									status={form.inputStatus("Run")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="CoreDiameter"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Core Diameter"
								validateStatus={form.hasError("CoreDiameter") ? "error" : undefined}
								help={form.getError("CoreDiameter")}
								style={form.fieldItemStyle("CoreDiameter")}
							>
								<Input
									{...field}
									value={field.value ?? ""}
									placeholder="e.g., NQ, HQ"
									status={form.inputStatus("CoreDiameter")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Measurements */}
				<FormFieldGroup title="Core Recovery" columns={3}>
					<Controller
						name="DrillLength"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Drill Length (m)"
								validateStatus={form.hasError("DrillLength") ? "error" : undefined}
								help={form.getError("DrillLength")}
								style={form.fieldItemStyle("DrillLength")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("DrillLength")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="CoreRecovered"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Core Recovered (m)"
								validateStatus={form.hasError("CoreRecovered") ? "error" : undefined}
								help={form.getError("CoreRecovered")}
								style={form.fieldItemStyle("CoreRecovered")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("CoreRecovered")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="RecoveryPercent"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Recovery %"
								validateStatus={form.hasError("RecoveryPercent") ? "error" : undefined}
								help={form.getError("RecoveryPercent")}
								style={form.fieldItemStyle("RecoveryPercent")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									max={100}
									precision={1}
									placeholder="0.0"
									addonAfter="%"
									status={form.inputStatus("RecoveryPercent")}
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
