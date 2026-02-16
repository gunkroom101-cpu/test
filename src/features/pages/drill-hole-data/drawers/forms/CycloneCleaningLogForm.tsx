/**
 * CycloneCleaningLog Form
 *
 * Form for creating/editing cyclone cleaning log entries.
 * Uses proper lookup dropdowns for:
 * - Organization → Classification_Organization
 * - LoggedBy → Lookup_Person
 * - DriLatitudeLongitudeOperator → Lookup_Person
 *
 * @module drill-hole-data/drawers/forms
 */

import React from "react";
import { AutoComplete, DatePicker, Form, Input, InputNumber } from "antd";
import { Controller } from "react-hook-form";
import dayjs from "dayjs";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { cycloneCleaningLogSchema, createEmptyCycloneCleaningLogData } from "../../validation/cyclonecleaninglog-schemas";
import { useLookups } from "#src/data-access/hooks/useLookups.js";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	return String(option?.label ?? "").toLowerCase().includes(input.toLowerCase());
};

export const CycloneCleaningLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.CycloneCleaningLog,
		idField: "CycloneCleaningLogId",
		schema: cycloneCleaningLogSchema,
		defaultFactory: createEmptyCycloneCleaningLogData,
	});

	const {
		Organization: organizationOptions,
		Person: personOptions,
	} = useLookups();

	const title = mode === "create"
		? "New Cyclone Cleaning Entry"
		: `Edit Cyclone Cleaning: ${rowData?.Depth?.toFixed(2) ?? "0.00"}m`;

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
				{/* Depth Point */}
				<FormFieldGroup title="Depth Point" columns={2}>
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
									max={3500}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("Depth")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="Rod_Number"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Rod Number"
								required
								validateStatus={form.hasError("Rod_Number") ? "error" : undefined}
								help={form.getError("Rod_Number")}
								style={form.fieldItemStyle("Rod_Number")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									precision={0}
									placeholder="0"
									status={form.inputStatus("Rod_Number")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Personnel */}
				<FormFieldGroup title="Personnel" columns={2}>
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
					<Controller
						name="LoggedBy"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Logged By"
								required
								validateStatus={form.hasError("LoggedBy") ? "error" : undefined}
								help={form.getError("LoggedBy")}
								style={form.fieldItemStyle("LoggedBy")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select person"
									options={personOptions || []}
									status={form.inputStatus("LoggedBy")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Operator & Date" columns={2}>
					<Controller
						name="DriLatitudeLongitudeOperator"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Operator"
								required
								validateStatus={form.hasError("DriLatitudeLongitudeOperator") ? "error" : undefined}
								help={form.getError("DriLatitudeLongitudeOperator")}
								style={form.fieldItemStyle("DriLatitudeLongitudeOperator")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select operator"
									options={personOptions || []}
									status={form.inputStatus("DriLatitudeLongitudeOperator")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="LoggedDt"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Logged Date"
								style={form.fieldItemStyle("LoggedDt")}
							>
								<DatePicker
									value={field.value ? dayjs(field.value) : null}
									onChange={(date) => field.onChange(date?.toISOString() ?? null)}
									style={{ width: "100%" }}
									status={form.inputStatus("LoggedDt")}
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
