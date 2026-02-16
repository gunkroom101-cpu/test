/**
 * CollarCoordinateSurveyLogForm (Drawer Form)
 *
 * Drawer form for adding/editing collar coordinate survey entries.
 * Follows the CoreRecoveryRunLogForm pattern:
 * - useDrawerForm hook for store integration + RHF + Zod
 * - FormDrawer wrapper for dirty guard + footer buttons
 * - Controller bindings for all fields
 * - AntD components (InputNumber, Select, DatePicker, Checkbox)
 * - FormFieldGroup for logical grouping
 *
 * Key behavior:
 * - SurveyMethod change auto-populates Priority from lookup
 * - Uses Lookup_SurveyMethod (NOT DownHoleSurveyMethod)
 * - Validated defaults to true for new entries
 * - Save updates store; toolbar Save persists to database
 *
 * @module drill-hole-data/drawers/forms
 */

import { Checkbox, DatePicker, Form, Input, InputNumber, Select } from "antd";
import {
	FormDrawer,
	FormFieldGroup,
	useDrawerForm,
} from "#src/features/shared/components/FormDrawer/index.js";
import React, { useCallback } from "react";
import { collarCoordinateSurveyLogSchema, createEmptyCollarCoordinateSurveyLogDrawerData } from "../../validation/collarcoordinatesurveylog-schemas";

import { Controller } from "react-hook-form";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";
import { SectionKey } from "../../types/data-contracts";
import dayjs from "dayjs";
import { useDrillHoleDataStore } from "../../store";
import { useLookups } from "#src/data-access/hooks/useLookups.js";

// import {
// 	collarCoordinateSurveyLogSchema,
// 	createEmptyCollarCoordinateSurveyLogDrawerData,
// } from "../../validation/collarcoordinatesurveylog-schemas";


const { TextArea } = Input;

// ============================================================================
// Component
// ============================================================================

export const CollarCoordinateSurveyLogForm: React.FC<DrawerFormProps> = ({
	open,
	rowData,
	mode,
}) => {
	// ========================================================================
	// Hook: useDrawerForm
	// ========================================================================

	// ========================================================================
	// Store: vwCollar for auto-populating Organization + CollarId
	// ========================================================================

	const vwCollar = useDrillHoleDataStore((state) => state.vwCollar);

	// Create a factory that injects Organization + CollarId from collar context
	const collarAwareFactory = useCallback(() => {
		const defaults = createEmptyCollarCoordinateSurveyLogDrawerData();
		if (vwCollar?.Organization) defaults.Organization = vwCollar.Organization;
		if (vwCollar?.CollarId) defaults.CollarId = vwCollar.CollarId;
		console.log("[CollarCoordSurvey Drawer] 🏭 Factory defaults:", {
			Organization: defaults.Organization,
			CollarId: defaults.CollarId?.substring(0, 8),
			vwCollarExists: !!vwCollar,
		});
		return defaults;
	}, [vwCollar]);

	const form = useDrawerForm({
		sectionKey: SectionKey.CollarCoordinateSurveyLog,
		idField: "CollarCoordinateSurveyLogId",
		schema: collarCoordinateSurveyLogSchema,
		defaultFactory: collarAwareFactory,
	});

	// ========================================================================
	// Lookups
	// ========================================================================

	const {
		SurveyMethod: surveyMethodOptions,
		Grid: gridOptions,
		Company: companyOptions,
		Person: personOptions,
		Instrument: instrumentOptions,
	} = useLookups();

	// Filter companies to type 'Survey' if extra data available, otherwise show all
	const surveyCompanyOptions = companyOptions.filter(
		(c: any) => !c.extra?.CompanyType || c.extra?.CompanyType === "Survey",
	);

	// ========================================================================
	// SurveyMethod → Priority auto-population
	// ========================================================================

	const handleSurveyMethodChange = useCallback(
		(value: string, onChange: (value: string) => void) => {
			onChange(value);

			// Look up the Priority from the SurveyMethod lookup
			const methodOption = surveyMethodOptions.find(
				(opt: any) => opt.value === value,
			);
			if (methodOption?.extra?.Priority != null) {
				form.setValue("Priority" as any, methodOption.extra.Priority);
			}
		},
		[surveyMethodOptions, form.setValue],
	);

	// ========================================================================
	// Title
	// ========================================================================

	const title =
		mode === "create"
			? "New Coordinate Survey"
			: `Edit Survey: ${rowData?.SurveyMethod ?? ""}`;

	// ========================================================================
	// Render
	// ========================================================================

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
				{/* ──────────────────────────────────────────────────── */}
				{/* Coordinates                                         */}
				{/* ──────────────────────────────────────────────────── */}
				<FormFieldGroup title="Coordinates" columns={3}>
					<Controller
						name="Easting"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Easting"
								validateStatus={form.hasError("Easting") ? "error" : undefined}
								help={form.getError("Easting")}
								style={form.fieldItemStyle("Easting")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									precision={7}
									placeholder="0.0000000"
									status={form.inputStatus("Easting")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="Northing"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Northing"
								validateStatus={form.hasError("Northing") ? "error" : undefined}
								help={form.getError("Northing")}
								style={form.fieldItemStyle("Northing")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									precision={7}
									placeholder="0.0000000"
									status={form.inputStatus("Northing")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="RL"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="RL (Elevation)"
								validateStatus={form.hasError("RL") ? "error" : undefined}
								help={form.getError("RL")}
								style={form.fieldItemStyle("RL")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									precision={4}
									placeholder="0.0000"
									status={form.inputStatus("RL")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* ──────────────────────────────────────────────────── */}
				{/* Survey Details                                      */}
				{/* ──────────────────────────────────────────────────── */}
				<FormFieldGroup title="Survey Details" columns={2}>
					<Controller
						name="SurveyMethod"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Survey Method"
								required
								validateStatus={form.hasError("SurveyMethod") ? "error" : undefined}
								help={form.getError("SurveyMethod")}
								style={form.fieldItemStyle("SurveyMethod")}
							>
								<Select
									{...field}
									onChange={(value) =>
										handleSurveyMethodChange(value, field.onChange)
									}
									placeholder="Select method"
									allowClear
									showSearch
									optionFilterProp="label"
									status={form.inputStatus("SurveyMethod")}
									options={surveyMethodOptions.map((opt: any) => ({
										value: opt.value,
										label: opt.label,
									}))}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="Grid"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Grid System"
								validateStatus={form.hasError("Grid") ? "error" : undefined}
								help={form.getError("Grid")}
								style={form.fieldItemStyle("Grid")}
							>
								<Select
									{...field}
									placeholder="Select grid"
									allowClear
									showSearch
									optionFilterProp="label"
									status={form.inputStatus("Grid")}
									options={gridOptions.map((opt: any) => ({
										value: opt.value,
										label: opt.label,
									}))}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* ──────────────────────────────────────────────────── */}
				{/* Personnel                                           */}
				{/* ──────────────────────────────────────────────────── */}
				<FormFieldGroup title="Personnel" columns={2}>
					<Controller
						name="SurveyCompany"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Survey Company"
								validateStatus={form.hasError("SurveyCompany") ? "error" : undefined}
								help={form.getError("SurveyCompany")}
								style={form.fieldItemStyle("SurveyCompany")}
							>
								<Select
									{...field}
									placeholder="Select company"
									allowClear
									showSearch
									optionFilterProp="label"
									status={form.inputStatus("SurveyCompany")}
									options={surveyCompanyOptions.map((opt: any) => ({
										value: opt.value,
										label: opt.label,
									}))}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="SurveyBy"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Surveyed By"
								validateStatus={form.hasError("SurveyBy") ? "error" : undefined}
								help={form.getError("SurveyBy")}
								style={form.fieldItemStyle("SurveyBy")}
							>
								<Select
									{...field}
									placeholder="Select person"
									allowClear
									showSearch
									optionFilterProp="label"
									status={form.inputStatus("SurveyBy")}
									options={personOptions.map((opt: any) => ({
										value: opt.value,
										label: opt.label,
									}))}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* ──────────────────────────────────────────────────── */}
				{/* Instrument & Date                                   */}
				{/* ──────────────────────────────────────────────────── */}
				<FormFieldGroup title="Instrument & Date" columns={2}>
					<Controller
						name="Instrument"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Instrument"
								validateStatus={form.hasError("Instrument") ? "error" : undefined}
								help={form.getError("Instrument")}
								style={form.fieldItemStyle("Instrument")}
							>
								<Select
									{...field}
									placeholder="Select instrument"
									allowClear
									showSearch
									optionFilterProp="label"
									status={form.inputStatus("Instrument")}
									options={instrumentOptions.map((opt: any) => ({
										value: opt.value,
										label: opt.label,
									}))}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="SurveyOnDt"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Survey Date"
								validateStatus={form.hasError("SurveyOnDt") ? "error" : undefined}
								help={form.getError("SurveyOnDt")}
								style={form.fieldItemStyle("SurveyOnDt")}
							>
								<DatePicker
									value={field.value ? dayjs(field.value) : null}
									onChange={(date) =>
										field.onChange(date ? date.toISOString() : null)
									}
									style={{ width: "100%" }}
									format="YYYY-MM-DD"
									status={form.inputStatus("SurveyOnDt")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* ──────────────────────────────────────────────────── */}
				{/* RL Source & Status                                   */}
				{/* ──────────────────────────────────────────────────── */}
				<FormFieldGroup title="RL Source & Status" columns={2}>
					<Controller
						name="RLSource"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="RL Source"
								validateStatus={form.hasError("RLSource") ? "error" : undefined}
								help={form.getError("RLSource")}
								style={form.fieldItemStyle("RLSource")}
							>
								<Input
									{...field}
									value={field.value ?? ""}
									placeholder="e.g. GPS, DGPS, LiDAR"
									status={form.inputStatus("RLSource")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="Validated"
						control={form.control}
						render={({ field }) => (
							<Form.Item
								label="Validated"
								style={form.fieldItemStyle("Validated")}
							>
								<Checkbox
									checked={field.value ?? true}
									onChange={(e) => field.onChange(e.target.checked)}
								>
									Survey data validated
								</Checkbox>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* ──────────────────────────────────────────────────── */}
				{/* Notes                                                */}
				{/* ──────────────────────────────────────────────────── */}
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
									placeholder="Additional notes about this survey reading"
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
