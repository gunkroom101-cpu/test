/**
 * DrillMethodLog Form
 *
 * Form for creating/editing drill method log entries.
 * Uses proper lookup dropdowns for:
 * - Organization → Classification_Organization
 * - DrillCompany → Lookup_Machinery (filtered by Company)
 * - DrillRigType → Lookup_Machinery (filtered by RigType)
 * - DrillSize → Lookup_DrillSize
 * - DrillType → Lookup_DrillType
 * - SampleType → Lookup_SampleType
 * - Driller1, Driller2 → Lookup_Person
 *
 * @module drill-hole-data/drawers/forms
 */

import React, { useMemo } from "react";
import { AutoComplete, DatePicker, Form, Input, InputNumber } from "antd";
import { Controller } from "react-hook-form";
import dayjs from "dayjs";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { drillMethodLogSchema, createEmptyDrillMethodLogData } from "../../validation/drillmethodlog-schemas";
import { useLookups } from "#src/data-access/hooks/useLookups.js";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	return String(option?.label ?? "").toLowerCase().includes(input.toLowerCase());
};

export const DrillMethodLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm({
		sectionKey: SectionKey.DrillMethodLog,
		idField: "DrillMethodLogId",
		schema: drillMethodLogSchema,
		defaultFactory: createEmptyDrillMethodLogData,
	});

	const {
		Organization: organizationOptions,
		Person: personOptions,
		Machinery: machineryOptions,
		DrillSize: drillSizeOptions,
		DrillType: drillTypeOptions,
		SampleType: sampleTypeOptions,
	} = useLookups();

	// Filter machinery for drill companies
	const drillCompanyOptions = useMemo(() => {
		return (machineryOptions || []).filter(
			(opt: any) => opt.MachineryClassification === "DrillCompany" || !opt.MachineryClassification,
		);
	}, [machineryOptions]);

	// Filter machinery for rig types
	const drillRigTypeOptions = useMemo(() => {
		return (machineryOptions || []).filter(
			(opt: any) => opt.MachineryClassification === "RigType" || opt.MachineryClassification === "Rig" || !opt.MachineryClassification,
		);
	}, [machineryOptions]);

	const title = mode === "create"
		? "New Drill Method Entry"
		: `Edit Drill Method: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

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

				{/* Drill Equipment */}
				<FormFieldGroup title="Drill Equipment" columns={2}>
					<Controller
						name="DrillCompany"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Drill Company"
								required
								validateStatus={form.hasError("DrillCompany") ? "error" : undefined}
								help={form.getError("DrillCompany")}
								style={form.fieldItemStyle("DrillCompany")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select drill company"
									options={drillCompanyOptions}
									status={form.inputStatus("DrillCompany")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="DrillRigType"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Drill Rig Type"
								validateStatus={form.hasError("DrillRigType") ? "error" : undefined}
								help={form.getError("DrillRigType")}
								style={form.fieldItemStyle("DrillRigType")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select rig type"
									options={drillRigTypeOptions}
									status={form.inputStatus("DrillRigType")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Drill Specifications" columns={2}>
					<Controller
						name="DrillSize"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Drill Size"
								required
								validateStatus={form.hasError("DrillSize") ? "error" : undefined}
								help={form.getError("DrillSize")}
								style={form.fieldItemStyle("DrillSize")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select drill size"
									options={drillSizeOptions || []}
									status={form.inputStatus("DrillSize")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="DrillType"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Drill Type"
								required
								validateStatus={form.hasError("DrillType") ? "error" : undefined}
								help={form.getError("DrillType")}
								style={form.fieldItemStyle("DrillType")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select drill type"
									options={drillTypeOptions || []}
									status={form.inputStatus("DrillType")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Sample Type" columns={1}>
					<Controller
						name="SampleType"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Sample Type"
								required
								validateStatus={form.hasError("SampleType") ? "error" : undefined}
								help={form.getError("SampleType")}
								style={form.fieldItemStyle("SampleType")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select sample type"
									options={sampleTypeOptions || []}
									status={form.inputStatus("SampleType")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Personnel */}
				<FormFieldGroup title="Personnel" columns={2}>
					<Controller
						name="Driller1"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Driller 1"
								style={form.fieldItemStyle("Driller1")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select driller"
									options={personOptions || []}
									status={form.inputStatus("Driller1")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="Driller2"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Driller 2"
								style={form.fieldItemStyle("Driller2")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select driller"
									options={personOptions || []}
									status={form.inputStatus("Driller2")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Dates */}
				<FormFieldGroup title="Dates" columns={2}>
					<Controller
						name="StartDt"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Start Date"
								style={form.fieldItemStyle("StartDt")}
							>
								<DatePicker
									value={field.value ? dayjs(field.value) : null}
									onChange={(date) => field.onChange(date?.toISOString() ?? null)}
									style={{ width: "100%" }}
									status={form.inputStatus("StartDt")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="EndDt"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="End Date"
								style={form.fieldItemStyle("EndDt")}
							>
								<DatePicker
									value={field.value ? dayjs(field.value) : null}
									onChange={(date) => field.onChange(date?.toISOString() ?? null)}
									style={{ width: "100%" }}
									status={form.inputStatus("EndDt")}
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
