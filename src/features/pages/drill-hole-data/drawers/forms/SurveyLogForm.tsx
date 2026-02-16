/**
 * SurveyLog Form
 *
 * Form for creating/editing survey log (down-hole survey) entries.
 * Uses proper lookup dropdowns for:
 * - DownHoleSurveyMethod → Lookup.DownHoleSurveyMethod
 * - SurveyInstrument → Lookup.Instrument (InstrumentType='DHSURVEY')
 * - SurveyOperator → Lookup.Person
 * - SurveyCompany → Lookup.Company (Type='SURVEY')
 * - SurveyReliability → Lookup.SurveyReliability
 * - Grid → Lookup.Grid
 *
 * @module drill-hole-data/drawers/forms
 */

import { AutoComplete, Form, Input, InputNumber, Select } from "antd";
import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import React, { useCallback, useMemo } from "react";

import { Controller } from "react-hook-form";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";
import { SectionKey } from "../../types/data-contracts";
import { useDrillHoleDataStore } from "../../store";
import { useLookups } from "#src/data-access/hooks/useLookups.js";

const { TextArea } = Input;

const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	return String(option?.label ?? "").toLowerCase().includes(input.toLowerCase());
};

function createEmptySurveyLogDefaults(): Record<string, any> {
	return {
		SurveyLogId: crypto.randomUUID(),
		SurveyId: "",
		Organization: "",
		Depth: 0,
		Dip: null,
		AzimuthUTM: null,
		AzimuthMagnetic: null,
		DownHoleSurveyMethod: "",
		SurveyInstrument: "",
		SurveyOperator: "",
		SurveyCompany: "",
		DataSource: "WEB",
		RowStatus: 0,
		ActiveInd: true,
	};
}

export const SurveyLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const form = useDrawerForm<Record<string, any>>({
		sectionKey: SectionKey.Survey,
		idField: "SurveyLogId",
		defaultFactory: createEmptySurveyLogDefaults,
	});

	// Type assertion for complex schema
	const formControl = form.control as any;

	// ========================================================================
	// Survey-specific save: uses updateSurveyLog (nested structure)
	// ========================================================================

	const updateSurveyLog = useDrillHoleDataStore((state) => (state as any).updateSurveyLog);
	const addSurveyLog = useDrillHoleDataStore((state) => (state as any).addSurveyLog);
	const closeDrawer = useDrillHoleDataStore((state) => state.closeDrawer);

	const handleSurveySave = useCallback(() => {
		const formData = form.getValues();
		const mergedData = { ...(rowData || {}), ...formData };

		console.log("[SurveyLogForm] 💾 Saving survey log:", {
			mode,
			surveyLogId: mergedData.SurveyLogId,
			depth: mergedData.Depth,
		});

		if (mode === "edit" && mergedData.SurveyLogId) {
			// Use the survey-specific update that traverses nested Survey → surveyLogs[]
			updateSurveyLog(mergedData.SurveyLogId, mergedData);
		} else {
			// Create: add to survey
			addSurveyLog(mergedData, mergedData.SurveyId);
		}
		closeDrawer();
	}, [form, rowData, mode, updateSurveyLog, addSurveyLog, closeDrawer]);

	// ========================================================================
	// Lookups
	// ========================================================================

	const {
		DownHoleSurveyMethod: dhSurveyMethodOptions,
		Instrument: instrumentOptions,
		Person: personOptions,
		Company: companyOptions,
		SurveyReliability: surveyReliabilityOptions,
		Grid: gridOptions,
	} = useLookups();

	// Filter instruments to DHSURVEY type
	const dhSurveyInstrumentOptions = useMemo(() => {
		return (instrumentOptions || []).filter(
			(opt: any) => opt.InstrumentType === "DHSURVEY" || !opt.InstrumentType,
		);
	}, [instrumentOptions]);

	// Filter companies to SURVEY type
	const surveyCompanyOptions = useMemo(() => {
		return (companyOptions || []).filter(
			(opt: any) => opt.CompanyType === "SURVEY" || opt.CompanyType === "Survey" || !opt.CompanyType,
		);
	}, [companyOptions]);

	const title = mode === "create"
		? "New Survey Interval"
		: `Edit Survey: ${rowData?.Depth?.toFixed(2) ?? "0.00"}m`;




	return (
		<FormDrawer
			open={open}
			onClose={form.onCancel}
			onSave={handleSurveySave}
			title={title}
			isDirty={form.isDirty}
			isValid={true}
		>
			<Form layout="vertical">
				{/* Depth */}
				<FormFieldGroup title="Survey Point" columns={1}>
					<Controller
						name="Depth"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Depth (m)" required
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
				</FormFieldGroup>

				{/* Orientation */}
				<FormFieldGroup title="Orientation" columns={2}>
					<Controller
						name="Dip"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Dip (°)"
								validateStatus={form.hasError("Dip") ? "error" : undefined}
								help={form.getError("Dip")}
								style={form.fieldItemStyle("Dip")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={-90}
									max={90}
									precision={2}
									placeholder="-60.00"
									addonAfter="°"
									status={form.inputStatus("Dip")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="AzimuthUTM"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Azimuth UTM (°)"
								validateStatus={form.hasError("AzimuthUTM") ? "error" : undefined}
								help={form.getError("AzimuthUTM")}
								style={form.fieldItemStyle("AzimuthUTM")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									max={360}
									precision={2}
									placeholder="180.00"
									addonAfter="°"
									status={form.inputStatus("AzimuthUTM")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Magnetic" columns={2}>
					<Controller
						name="AzimuthMagnetic"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Azimuth Magnetic (°)"
								validateStatus={form.hasError("AzimuthMagnetic") ? "error" : undefined}
								help={form.getError("AzimuthMagnetic")}
								style={form.fieldItemStyle("AzimuthMagnetic")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									min={0}
									max={360}
									precision={2}
									placeholder="180.00"
									addonAfter="°"
									status={form.inputStatus("AzimuthMagnetic")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="MagneticFieldStrength"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Magnetic Field Strength"
								style={form.fieldItemStyle("MagneticFieldStrength")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("MagneticFieldStrength")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				<FormFieldGroup title="Deviations" columns={2}>
					<Controller
						name="DipDeviation"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Dip Deviation"
								style={form.fieldItemStyle("DipDeviation")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("DipDeviation")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="AzimuthDeviation"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Azimuth Deviation"
								style={form.fieldItemStyle("AzimuthDeviation")}
							>
								<InputNumber
									{...field}
									style={{ width: "100%" }}
									precision={2}
									placeholder="0.00"
									status={form.inputStatus("AzimuthDeviation")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Instrument & Method — Lookup Dropdowns */}
				<FormFieldGroup title="Instrument and Method" columns={2}>
					<Controller
						name="DownHoleSurveyMethod"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Survey Method" required
								validateStatus={form.hasError("DownHoleSurveyMethod") ? "error" : undefined}
								help={form.getError("DownHoleSurveyMethod")}
								style={form.fieldItemStyle("DownHoleSurveyMethod")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select survey method"
									options={dhSurveyMethodOptions || []}
									status={form.inputStatus("DownHoleSurveyMethod")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="SurveyInstrument"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Instrument" required
								validateStatus={form.hasError("SurveyInstrument") ? "error" : undefined}
								help={form.getError("SurveyInstrument")}
								style={form.fieldItemStyle("SurveyInstrument")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select instrument"
									options={dhSurveyInstrumentOptions}
									status={form.inputStatus("SurveyInstrument")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Personnel — Lookup Dropdowns */}
				<FormFieldGroup title="Personnel" columns={2}>
					<Controller
						name="SurveyOperator"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Operator" required
								validateStatus={form.hasError("SurveyOperator") ? "error" : undefined}
								help={form.getError("SurveyOperator")}
								style={form.fieldItemStyle("SurveyOperator")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select operator"
									options={personOptions || []}
									status={form.inputStatus("SurveyOperator")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="SurveyCompany"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Survey Company"
								style={form.fieldItemStyle("SurveyCompany")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select survey company"
									options={surveyCompanyOptions}
									status={form.inputStatus("SurveyCompany")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Additional */}
				<FormFieldGroup title="Additional" columns={2}>
					<Controller
						name="SurveyReliability"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Reliability"
								style={form.fieldItemStyle("SurveyReliability")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select reliability"
									options={surveyReliabilityOptions}
									status={form.inputStatus("SurveyReliability")}
								/>
							</Form.Item>
						)}
					/>
					<Controller
						name="Grid"
						control={formControl}
						render={({ field }) => (
							<Form.Item
								label="Grid"
								style={form.fieldItemStyle("Grid")}
							>
								<AutoComplete
									{...field}
									showSearch
									filterOption={filterOption}
									placeholder="Select grid"
									options={gridOptions}
									status={form.inputStatus("Grid")}
								/>
							</Form.Item>
						)}
					/>
				</FormFieldGroup>

				{/* Notes */}
				<FormFieldGroup title="Notes" columns={1}>
					<Controller
						name="Comments"
						control={formControl}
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
