/**
 * RigSetupFormView - Rig Setup Sheet Form
 *
 * Uses useFormHook for form management and ActionBar for actions
 * Follows cache-aside pattern with LiveQuery for reactive data
 *
 * ARCHITECTURE:
 * - Data Layer: Dexie + LiveQuery for reactive data
 * - Form Layer: useFormHook for generic form management
 * - Action Layer: ActionBar for smart action buttons
 * - Lookups: Custom hook (useRigSetupLookups)
 * - Offline-first with automatic sync
 *
 * PATTERN ALIGNMENT:
 * - Follows CollarCoordinateForm.tsx pattern (Controller + Form.Item)
 * - Follows GeologyCombinedLogDrawer.tsx pattern (isDirty border styling)
 * - Consistent with other drill-hole sections
 *
 * SECTIONS:
 * 1. Pad Inspection - Person select + Signature + Date
 * 2. Drilling Setup - Company, Supervisor, Signature
 * 3. Down-Hole Survey - Contractor, Rig, Driller, Alignment, Survey readings
 * 4. Final Setup - Geologist, Supervisor, Approver, Final measurements
 * 5. Comments
 */

import {
	Alert,
	AutoComplete,
	Badge,
	Button,
	Card,
	Col,
	Collapse,
	CollapseProps,
	DatePicker,
	Empty,
	Form,
	Input,
	InputNumber,
	Row,
	Space,
	Spin,
	Typography,
} from "antd";
import React, { CSSProperties, useCallback, useEffect, useState } from "react";
import { useFilteredMachinery, useRigSetupData, useRigSetupLookups } from "../hooks";

import { Controller } from "react-hook-form";
import FormFieldGroup from "#src/features/shared/components/FormDrawer/FormFieldGroup.js";
import { RigSetupBusinessSchema } from "#src/data-access/domain/extensions/rigsetup.business.js";
import { SectionKey } from "#src/features/types/drillhole.js";
import { SectionKey as StoreSectionKey } from "#src/features/pages/drill-hole-data/types/data-contracts.js";
import SignaturePad from "#src/app/components/signature-pad/index.js";
import dayjs from "dayjs";
import { useFormHook } from "#src/features/hooks/useFormHook.js";
import { useDrillHoleDataStore } from "#src/features/pages/drill-hole-data/store/index.js";

const { Panel } = Collapse; // D

const { Title, Text } = Typography;
const { TextArea } = Input;

// ============================================================================
// Constants
// ============================================================================

/** Golden border color for dirty (modified) fields */
const DIRTY_BORDER = "2px solid #f1ba05";

/** Standard filter function for AutoComplete/Select */
const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	const labelText = String(option?.label ?? "").toLowerCase();
	return labelText.includes(input.toLowerCase());
};

// ============================================================================
// Props
// ============================================================================

interface RigSetupFormViewProps {
	/** Drill plan ID (CollarId) */
	drillPlanId: string;
}

// ============================================================================
// Helper: Dirty + Error style for Form.Item wrapper
// ============================================================================

/**
 * Returns style props for a Form.Item based on dirty & error state.
 * - isDirty → golden border
 * - error → ant error styling via validateStatus
 */
function fieldItemStyle(isDirty: boolean): React.CSSProperties {
	if (!isDirty) return {};
	return {
		border: DIRTY_BORDER,
		padding: "8px",
		borderRadius: "4px",
	};
}

/**
 * Returns AntD status string used by inputs that support `status` prop.
 * Provides visual inline coloring for the control itself.
 */
function inputStatus(hasError: boolean, isDirty: boolean): "error" | "warning" | undefined {
	if (hasError) return "error";
	if (isDirty) return "warning";
	return undefined;
}

// ============================================================================
// Component
// ============================================================================

/**
 * RigSetupFormView Component
 *
 * Main component for the Rig Setup Sheet.
 * Coordinates subsections and manages form state.
 */
export const RigSetupFormView: React.FC<RigSetupFormViewProps> = ({ drillPlanId }) => {
	// ============================================
	// 0. LOCAL DRAFT STATE (before first save)
	// ============================================
	const [localDraft, setLocalDraft] = useState<any>(null);

	// Get Organization from vwCollar in the store
	const organization = useDrillHoleDataStore(
		state => (state.vwCollar as any)?.Organization ?? (state.vwCollar as any)?.organization ?? ""
	);

	// Store action to sync data so WorkflowActionBar can see it
	const updateSectionData = useDrillHoleDataStore(state => state.updateSectionData);

	// ============================================
	// 1. FETCH DATA: Cache-aside pattern
	// ============================================
	const { rigSetup, isLoading } = useRigSetupData(drillPlanId);

	// Use API data if it exists, otherwise fall back to local draft
	const effectiveData = rigSetup ?? localDraft;

	// ============================================
	// 2. LOOKUPS: Load FIRST to prevent cascade re-renders
	// ============================================
	const lookups = useRigSetupLookups();

	// ============================================
	// 3. FORM HOOK: Generic form management (memoized)
	// ============================================
	const form = useFormHook({
		sectionKey: SectionKey.RigSetup,
		schema: RigSetupBusinessSchema,
		defaultValues: effectiveData || undefined,
	});

	// ============================================
	// 3a. CREATE RIG SETUP HANDLER
	// ============================================
	const handleCreateRigSetup = useCallback(() => {
		if (!drillPlanId) return;

		console.log("[RigSetupFormView] Creating draft RigSetup for:", drillPlanId);

		// Create a default RigSetup draft.
		// The actual database insert happens when the user clicks Save.
		const draft = {
			RigSetupId: crypto.randomUUID(),
			DrillPlanId: drillPlanId,
			Organization: organization,
			RowStatus: 0, // Draft
			ActiveInd: true,
			CreatedOnDt: new Date().toISOString(),
			CreatedBy: "user",
			ModifiedOnDt: new Date().toISOString(),
			ModifiedBy: "user",
		};

		setLocalDraft(draft);

		// Sync draft to store so WorkflowActionBar sees section.data != null
		// and can show Save/Submit buttons based on isDirty state
		updateSectionData(StoreSectionKey.RigSetup, draft);

		console.log("[RigSetupFormView] ✅ Draft created and synced to store:", { id: draft.RigSetupId, organization });
	}, [drillPlanId, organization, updateSectionData]);

	// ============================================
	// 3b. SYNC FORM CHANGES TO STORE
	// ============================================
	// Watch all form fields and sync to store so WorkflowActionBar
	// always has current data (mirrors how CollarCoordinateSurveyLog
	// keeps store data in sync via addRow/updateRow)
	useEffect(() => {
		const subscription = (form.watch as any)((formValues: any) => {
			if (form.formState.isDirty && formValues) {
				updateSectionData(StoreSectionKey.RigSetup, formValues);
			}
		});
		return () => subscription.unsubscribe();
	}, [form.watch, form.formState.isDirty, updateSectionData]);

	// ============================================
	// 4. FILTERED MACHINERY: Watch drilling contractor
	// ============================================
	// Type assertion to avoid React Hook Form deep type instantiation errors
	const watchFn = form.watch as any;
	const drillingContractor = watchFn("DownHoleSurveyDrillingContractor") as string | undefined;
	const filteredMachinery = useFilteredMachinery(drillingContractor);

	// ============================================
	// 5. TYPE ASSERTIONS: Avoid deep type instantiation
	// ============================================
	const formControl = form.control as any;
	const formErrors = (form.formState.errors || {}) as Record<string, any>;
	const dirtyFields = (form.formState.dirtyFields || {}) as Record<string, boolean>;
	const isDirty = form.formState.isDirty;
	const isReadOnly = !(form.section?.isEditable?.() ?? true);
	const validation = form.section?.validate?.() || { database: { errors: [] }, save: { warnings: [] } };

	// ============================================
	// 6. HELPERS
	// ============================================

	/** Get error message for a field */
	const getError = useCallback((name: string): string | undefined => {
		return formErrors[name]?.message;
	}, [formErrors]);

	/** Check if a field has an error */
	const hasError = useCallback((name: string): boolean => {
		return !!formErrors[name];
	}, [formErrors]);

	/** Check if a field is dirty */
	const isFieldDirty = useCallback((name: string): boolean => {
		return !!dirtyFields[name];
	}, [dirtyFields]);

	/**
	 * Create signature onChange handler that auto-populates date
	 * when signature is drawn and date field is empty.
	 */
	const makeSignatureHandler = useCallback(
		(signatureField: string, dateField: string) =>
			(signature: string, fieldOnChange: (val: string) => void) => {
				fieldOnChange(signature);
				// Auto-set date when signature is drawn and date is null
				if (signature) {
					const currentDate = (form.getValues as any)(dateField);
					if (!currentDate) {
						(form.setValue as any)(dateField, new Date().toISOString(), { shouldDirty: true });
					}
				}
			},
		[form.getValues, form.setValue],
	);

	// ============================================
	// 7. LOADING STATE
	// ============================================
	if (isLoading || lookups.isLoading || !formControl) {
		return (
			<div style={{ padding: "24px", textAlign: "center" }}>
				<Spin size="large" tip="Loading rig setup..." />
			</div>
		);
	}

	// ============================================
	// 7a. NULL STATE - No RigSetup exists yet
	// ============================================
	if (!effectiveData) {
		return (
			<div style={{ padding: "24px" }}>
				<Empty
					description="No Rig Setup has been created for this drill hole."
					style={{ marginTop: 48, marginBottom: 48 }}
				>
					<Button
						type="primary"
						size="large"
						onClick={handleCreateRigSetup}
					>
						Create Rig Setup
					</Button>
				</Empty>
			</div>
		);
	}

	// ============================================
	// VALIDATION ALERTS (shared across sections)
	// ============================================
	const validationDb = "database" in validation ? validation.database : { errors: [] };
	const validationSave = "save" in validation ? validation.save : { warnings: [] };




	// ============================================
	// 8. RENDER FORM
	// ============================================
	return (
		<div style={{ padding: "24px" }}>
			{/* Workflow actions handled by DrillHoleActionBar (top toolbar) */}

			{/* ── Validation Errors (Blocking) ── */}
			{validationDb.errors.length > 0 && (
				<Alert
					type="error"
					message="Validation Errors"
					description={
						<ul style={{ marginBottom: 0 }}>
							{validationDb.errors.map((error: any, idx: number) => (
								<li key={idx}>{error.message}</li>
							))}
						</ul>
					}
					closable
					style={{ marginBottom: 16 }}
				/>
			)}

			{/* ── Validation Warnings (Non-Blocking) ── */}
			{validationSave.warnings?.length > 0 && (
				<Alert
					type="warning"
					message="Data Quality Warnings"
					description={
						<ul style={{ marginBottom: 0 }}>
							{validationSave.warnings.map((warning: any, idx: number) => (
								<li key={idx}>{warning.message}</li>
							))}
						</ul>
					}
					closable
					style={{ marginBottom: 16 }}
				/>
			)}

			{/* ── Read-Only Notice ── */}
			{isReadOnly && (
				<Alert
					type="info"
					message="Read-Only Mode"
					description="This rig setup cannot be edited because it is not in Draft status."
					style={{ marginBottom: 16 }}
				/>
			)}

			<Form layout="vertical">
				<Space direction="vertical" size="large" style={{ width: "100%" }}>
					{/* ============================================================
					    SECTION 1: PAD INSPECTION
					    ============================================================ */}
					<Collapse activeKey={["1"]} >
						<Panel header={<span>Pad Inspection	{isDirty && <Badge status="processing" text="Unsaved Changes" />}</span>} key="1">
							{/* Signee | Signature Pad | Date — aligned row */}
							<Row gutter={16} align="bottom">
								{/* Pad Inspection Completed By */}
								<Col xs={24} sm={8}>
									<Controller
										name="PadInspectionCompletedBy"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Completed By *"
												required
												validateStatus={hasError("PadInspectionCompletedBy") ? "error" : undefined}
												help={getError("PadInspectionCompletedBy")}
												style={fieldItemStyle(isFieldDirty("PadInspectionCompletedBy"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select person"
													options={lookups.person}
													filterOption={filterOption}
													status={inputStatus(hasError("PadInspectionCompletedBy"), isFieldDirty("PadInspectionCompletedBy"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								{/* Pad Inspection Signature */}
								<Col xs={24} sm={8}>
									<Controller
										name="PadInspectionSignature"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Signature"
												validateStatus={hasError("PadInspectionSignature") ? "error" : undefined}
												help={getError("PadInspectionSignature")}
												style={fieldItemStyle(isFieldDirty("PadInspectionSignature"))}
											>
												<SignaturePad
													value={field.value}
													onChange={(sig: string) =>
														makeSignatureHandler("PadInspectionSignature", "PadInspectionSignatureDt")(sig, field.onChange)
													}
													width={220}
													height={50}
													error={hasError("PadInspectionSignature")}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								{/* Pad Inspection Signature Date */}
								<Col xs={24} sm={8}>
									<Controller
										name="PadInspectionSignatureDt"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Date Signed"
												validateStatus={hasError("PadInspectionSignatureDt") ? "error" : undefined}
												help={getError("PadInspectionSignatureDt")}
												style={fieldItemStyle(isFieldDirty("PadInspectionSignatureDt"))}
											>
												<DatePicker
													value={field.value ? dayjs(field.value) : null}
													onChange={(date) => field.onChange(date?.toISOString() ?? null)}
													disabled={isReadOnly}
													format="YYYY-MM-DD"
													style={{ width: "100%" }}
													status={inputStatus(hasError("PadInspectionSignatureDt"), isFieldDirty("PadInspectionSignatureDt"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>
						</Panel>
					</Collapse>
					{/* ============================================================
					    SECTION 2: DRILLING SETUP
					    ============================================================ */}
					<Collapse activeKey={["2"]} >
						<Panel header="Drilling Setup" key="2">
							{/* Drilling Company & Drill Supervisor */}
							<Row gutter={16}>
								<Col xs={24} sm={12}>
									<Controller
										name="DrillingCompany"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Drilling Company *"
												required
												validateStatus={hasError("DrillingCompany") ? "error" : undefined}
												help={getError("DrillingCompany")}
												style={fieldItemStyle(isFieldDirty("DrillingCompany"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select drilling company"
													options={lookups.drillCompanies}
													filterOption={filterOption}
													status={inputStatus(hasError("DrillingCompany"), isFieldDirty("DrillingCompany"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={12}>
									<Controller
										name="DrillSupervisor"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Drill Supervisor *"
												required
												validateStatus={hasError("DrillSupervisor") ? "error" : undefined}
												help={getError("DrillSupervisor")}
												style={fieldItemStyle(isFieldDirty("DrillSupervisor"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select drill supervisor"
													options={lookups.person}
													filterOption={filterOption}
													status={inputStatus(hasError("DrillSupervisor"), isFieldDirty("DrillSupervisor"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>

							{/* Drilling Signee | Signature Pad | Date */}
							<Row gutter={16} align="bottom" style={{ marginTop: 16 }}>
								<Col xs={24} sm={8}>
									<Form.Item label="Signee">
										<Text>{(form.getValues as any)("DrillSupervisor") || "—"}</Text>
									</Form.Item>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="DrillingSignature"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Signature"
												validateStatus={hasError("DrillingSignature") ? "error" : undefined}
												help={getError("DrillingSignature")}
												style={fieldItemStyle(isFieldDirty("DrillingSignature"))}
											>
												<SignaturePad
													value={field.value}
													onChange={(sig: string) =>
														makeSignatureHandler("DrillingSignature", "DrillingSignatureDt")(sig, field.onChange)
													}
													width={220}
													height={50}
													error={hasError("DrillingSignature")}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="DrillingSignatureDt"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Date Signed"
												validateStatus={hasError("DrillingSignatureDt") ? "error" : undefined}
												help={getError("DrillingSignatureDt")}
												style={fieldItemStyle(isFieldDirty("DrillingSignatureDt"))}
											>
												<DatePicker
													value={field.value ? dayjs(field.value) : null}
													onChange={(date) => field.onChange(date?.toISOString() ?? null)}
													disabled={isReadOnly}
													format="YYYY-MM-DD"
													style={{ width: "100%" }}
													status={inputStatus(hasError("DrillingSignatureDt"), isFieldDirty("DrillingSignatureDt"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>
						</Panel>
					</Collapse>
					{/* ============================================================
					    SECTION 3: DOWN-HOLE SURVEY SETUP
					    ============================================================ */}
					<Collapse activeKey={["3"]} >

						<Panel header="Down-Hole Survey Setup" key="3">
							{/* Contractor, Rig, Driller */}
							<Row gutter={16}>
								<Col xs={24} sm={8}>
									<Controller
										name="DownHoleSurveyDrillingContractor"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Drilling Contractor *"
												required
												validateStatus={hasError("DownHoleSurveyDrillingContractor") ? "error" : undefined}
												help={getError("DownHoleSurveyDrillingContractor")}
												style={fieldItemStyle(isFieldDirty("DownHoleSurveyDrillingContractor"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select drilling contractor"
													options={lookups.drillCompanies}
													filterOption={filterOption}
													status={inputStatus(hasError("DownHoleSurveyDrillingContractor"), isFieldDirty("DownHoleSurveyDrillingContractor"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="DownHoleSurveyRigNo"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Rig Number *"
												required
												validateStatus={hasError("DownHoleSurveyRigNo") ? "error" : undefined}
												help={getError("DownHoleSurveyRigNo")}
												style={fieldItemStyle(isFieldDirty("DownHoleSurveyRigNo"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select rig"
													options={filteredMachinery}
													filterOption={filterOption}
													status={inputStatus(hasError("DownHoleSurveyRigNo"), isFieldDirty("DownHoleSurveyRigNo"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="DownHoleSurveyDriller"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Driller *"
												required
												validateStatus={hasError("DownHoleSurveyDriller") ? "error" : undefined}
												help={getError("DownHoleSurveyDriller")}
												style={fieldItemStyle(isFieldDirty("DownHoleSurveyDriller"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select driller"
													options={lookups.person}
													filterOption={filterOption}
													status={inputStatus(hasError("DownHoleSurveyDriller"), isFieldDirty("DownHoleSurveyDriller"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>

							{/* Driller Signee | Signature Pad | Date */}
							<Row gutter={16} align="bottom" style={{ marginTop: 16 }}>
								<Col xs={24} sm={8}>
									<Form.Item label="Signee">
										<Text>{(form.getValues as any)("DownHoleSurveyDriller") || "—"}</Text>
									</Form.Item>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="DownHoleSurveyDrillerSignature"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Signature"
												validateStatus={hasError("DownHoleSurveyDrillerSignature") ? "error" : undefined}
												help={getError("DownHoleSurveyDrillerSignature")}
												style={fieldItemStyle(isFieldDirty("DownHoleSurveyDrillerSignature"))}
											>
												<SignaturePad
													value={field.value}
													onChange={(sig: string) =>
														makeSignatureHandler("DownHoleSurveyDrillerSignature", "DownHoleSurveyDrillerSignatureDt")(sig, field.onChange)
													}
													width={220}
													height={50}
													error={hasError("DownHoleSurveyDrillerSignature")}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="DownHoleSurveyDrillerSignatureDt"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Date Signed"
												validateStatus={hasError("DownHoleSurveyDrillerSignatureDt") ? "error" : undefined}
												help={getError("DownHoleSurveyDrillerSignatureDt")}
												style={fieldItemStyle(isFieldDirty("DownHoleSurveyDrillerSignatureDt"))}
											>
												<DatePicker
													value={field.value ? dayjs(field.value) : null}
													onChange={(date) => field.onChange(date?.toISOString() ?? null)}
													disabled={isReadOnly}
													format="YYYY-MM-DD"
													style={{ width: "100%" }}
													status={inputStatus(hasError("DownHoleSurveyDrillerSignatureDt"), isFieldDirty("DownHoleSurveyDrillerSignatureDt"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>

							{/* Rig Alignment & Survey Measurements */}
							<Card size="small" type="inner" title="Rig Alignment & Survey Measurements" style={{ marginTop: 16 }}>
								<Row gutter={16}>
									<Col xs={24} sm={8}>
										<Controller
											name="RigAlignmentToolDip"
											control={formControl}
											render={({ field }) => (
												<Form.Item
													label="Rig Alignment Tool Dip (°)"
													validateStatus={hasError("RigAlignmentToolDip") ? "error" : undefined}
													help={getError("RigAlignmentToolDip")}
													style={fieldItemStyle(isFieldDirty("RigAlignmentToolDip"))}
												>
													<InputNumber
														{...field}
														disabled={isReadOnly}
														placeholder="e.g. -60"
														style={{ width: "100%" }}
														min={-90}
														max={0}
														status={inputStatus(hasError("RigAlignmentToolDip"), isFieldDirty("RigAlignmentToolDip"))}
													/>
												</Form.Item>
											)}
										/>
									</Col>

									<Col xs={24} sm={8}>
										<Controller
											name="RigAlignmentToolMagAzi"
											control={formControl}
											render={({ field }) => (
												<Form.Item
													label="Rig Alignment Tool Mag Azi (°)"
													validateStatus={hasError("RigAlignmentToolMagAzi") ? "error" : undefined}
													help={getError("RigAlignmentToolMagAzi")}
													style={fieldItemStyle(isFieldDirty("RigAlignmentToolMagAzi"))}
												>
													<InputNumber
														{...field}
														disabled={isReadOnly}
														placeholder="e.g. 180"
														style={{ width: "100%" }}
														min={0}
														max={360}
														status={inputStatus(hasError("RigAlignmentToolMagAzi"), isFieldDirty("RigAlignmentToolMagAzi"))}
													/>
												</Form.Item>
											)}
										/>
									</Col>

									<Col xs={24} sm={8}>
										<Controller
											name="SurveyReference"
											control={formControl}
											render={({ field }) => (
												<Form.Item
													label="Survey Reference"
													validateStatus={hasError("SurveyReference") ? "error" : undefined}
													help={getError("SurveyReference")}
													style={fieldItemStyle(isFieldDirty("SurveyReference"))}
												>
													<Input
														{...field}
														value={field.value == null ? "" : field.value}
														disabled={isReadOnly}
														placeholder="e.g. Reflex, Gyro"
														status={inputStatus(hasError("SurveyReference"), isFieldDirty("SurveyReference"))}
													/>
												</Form.Item>
											)}
										/>
									</Col>
								</Row>

								<Row gutter={16}>
									<Col xs={24} sm={8}>
										<Controller
											name="SurveyDepth"
											control={formControl}
											render={({ field }) => (
												<Form.Item
													label="Survey Depth (m)"
													validateStatus={hasError("SurveyDepth") ? "error" : undefined}
													help={getError("SurveyDepth")}
													style={fieldItemStyle(isFieldDirty("SurveyDepth"))}
												>
													<InputNumber
														{...field}
														disabled={isReadOnly}
														placeholder="e.g. 30"
														style={{ width: "100%" }}
														min={0}
														status={inputStatus(hasError("SurveyDepth"), isFieldDirty("SurveyDepth"))}
													/>
												</Form.Item>
											)}
										/>
									</Col>

									<Col xs={24} sm={8}>
										<Controller
											name="SurveyDip"
											control={formControl}
											render={({ field }) => (
												<Form.Item
													label="Survey Dip (°)"
													validateStatus={hasError("SurveyDip") ? "error" : undefined}
													help={getError("SurveyDip")}
													style={fieldItemStyle(isFieldDirty("SurveyDip"))}
												>
													<InputNumber
														{...field}
														disabled={isReadOnly}
														placeholder="e.g. -60"
														style={{ width: "100%" }}
														min={-90}
														max={0}
														status={inputStatus(hasError("SurveyDip"), isFieldDirty("SurveyDip"))}
													/>
												</Form.Item>
											)}
										/>
									</Col>

									<Col xs={24} sm={8}>
										<Controller
											name="SurveyMagAzi"
											control={formControl}
											render={({ field }) => (
												<Form.Item
													label="Survey Mag Azimuth (°)"
													validateStatus={hasError("SurveyMagAzi") ? "error" : undefined}
													help={getError("SurveyMagAzi")}
													style={fieldItemStyle(isFieldDirty("SurveyMagAzi"))}
												>
													<InputNumber
														{...field}
														disabled={isReadOnly}
														placeholder="e.g. 180"
														style={{ width: "100%" }}
														min={0}
														max={360}
														status={inputStatus(hasError("SurveyMagAzi"), isFieldDirty("SurveyMagAzi"))}
													/>
												</Form.Item>
											)}
										/>
									</Col>
								</Row>
							</Card>
						</Panel>

					</Collapse>
					{/* ============================================================
					    SECTION 4: FINAL SETUP APPROVAL
					    ============================================================ */}
					<Collapse activeKey={["4"]} >
						<Panel header="Final Setup Approval" key="4">

							{/* Final Measurements */}
							<Row gutter={16}>
								<Col xs={24} sm={12}>
									<Controller
										name="FinalInclination"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Final Inclination (°)"
												validateStatus={hasError("FinalInclination") ? "error" : undefined}
												help={getError("FinalInclination")}
												style={fieldItemStyle(isFieldDirty("FinalInclination"))}
											>
												<InputNumber
													{...field}
													disabled={isReadOnly}
													placeholder="e.g. -60"
													style={{ width: "100%" }}
													min={-90}
													max={0}
													status={inputStatus(hasError("FinalInclination"), isFieldDirty("FinalInclination"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={12}>
									<Controller
										name="FinalMagAzimuth"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Final Mag Azimuth (°)"
												validateStatus={hasError("FinalMagAzimuth") ? "error" : undefined}
												help={getError("FinalMagAzimuth")}
												style={fieldItemStyle(isFieldDirty("FinalMagAzimuth"))}
											>
												<InputNumber
													{...field}
													disabled={isReadOnly}
													placeholder="e.g. 180"
													style={{ width: "100%" }}
													min={0}
													max={360}
													status={inputStatus(hasError("FinalMagAzimuth"), isFieldDirty("FinalMagAzimuth"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>

							{/* ── Final Geologist ── */}
							<Title level={5} style={{ marginTop: 16 }}>Final Geologist</Title>
							<Row gutter={16} align="bottom">
								<Col xs={24} sm={8}>
									<Controller
										name="FinalGeologist"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Final Geologist *"
												required
												validateStatus={hasError("FinalGeologist") ? "error" : undefined}
												help={getError("FinalGeologist")}
												style={fieldItemStyle(isFieldDirty("FinalGeologist"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select geologist"
													options={lookups.person}
													filterOption={filterOption}
													status={inputStatus(hasError("FinalGeologist"), isFieldDirty("FinalGeologist"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="FinalGeologistSignature"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Signature"
												validateStatus={hasError("FinalGeologistSignature") ? "error" : undefined}
												help={getError("FinalGeologistSignature")}
												style={fieldItemStyle(isFieldDirty("FinalGeologistSignature"))}
											>
												<SignaturePad
													value={field.value}
													onChange={(sig: string) =>
														makeSignatureHandler("FinalGeologistSignature", "FinalGeologistSignatureDt")(sig, field.onChange)
													}
													width={220}
													height={50}
													error={hasError("FinalGeologistSignature")}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="FinalGeologistSignatureDt"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Date Signed"
												validateStatus={hasError("FinalGeologistSignatureDt") ? "error" : undefined}
												help={getError("FinalGeologistSignatureDt")}
												style={fieldItemStyle(isFieldDirty("FinalGeologistSignatureDt"))}
											>
												<DatePicker
													value={field.value ? dayjs(field.value) : null}
													onChange={(date) => field.onChange(date?.toISOString() ?? null)}
													disabled={isReadOnly}
													format="YYYY-MM-DD"
													style={{ width: "100%" }}
													status={inputStatus(hasError("FinalGeologistSignatureDt"), isFieldDirty("FinalGeologistSignatureDt"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>

							{/* ── Final Drill Supervisor ── */}
							<Title level={5} style={{ marginTop: 16 }}>Final Drill Supervisor</Title>
							<Row gutter={16} align="bottom">
								<Col xs={24} sm={8}>
									<Controller
										name="FinalSetupDrillSupervisor"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Drill Supervisor *"
												required
												validateStatus={hasError("FinalSetupDrillSupervisor") ? "error" : undefined}
												help={getError("FinalSetupDrillSupervisor")}
												style={fieldItemStyle(isFieldDirty("FinalSetupDrillSupervisor"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select drill supervisor"
													options={lookups.person}
													filterOption={filterOption}
													status={inputStatus(hasError("FinalSetupDrillSupervisor"), isFieldDirty("FinalSetupDrillSupervisor"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="FinalSetupDrillSupervisorSignature"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Signature"
												validateStatus={hasError("FinalSetupDrillSupervisorSignature") ? "error" : undefined}
												help={getError("FinalSetupDrillSupervisorSignature")}
												style={fieldItemStyle(isFieldDirty("FinalSetupDrillSupervisorSignature"))}
											>
												<SignaturePad
													value={field.value}
													onChange={(sig: string) =>
														makeSignatureHandler("FinalSetupDrillSupervisorSignature", "FinalSetupDrillSupervisorSignatureDt")(sig, field.onChange)
													}
													width={220}
													height={50}
													error={hasError("FinalSetupDrillSupervisorSignature")}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="FinalSetupDrillSupervisorSignatureDt"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Date Signed"
												validateStatus={hasError("FinalSetupDrillSupervisorSignatureDt") ? "error" : undefined}
												help={getError("FinalSetupDrillSupervisorSignatureDt")}
												style={fieldItemStyle(isFieldDirty("FinalSetupDrillSupervisorSignatureDt"))}
											>
												<DatePicker
													value={field.value ? dayjs(field.value) : null}
													onChange={(date) => field.onChange(date?.toISOString() ?? null)}
													disabled={isReadOnly}
													format="YYYY-MM-DD"
													style={{ width: "100%" }}
													status={inputStatus(hasError("FinalSetupDrillSupervisorSignatureDt"), isFieldDirty("FinalSetupDrillSupervisorSignatureDt"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>

							{/* ── Final Setup Approved By ── */}
							<Title level={5} style={{ marginTop: 16 }}>Final Approval</Title>
							<Row gutter={16} align="bottom">
								<Col xs={24} sm={8}>
									<Controller
										name="FinalSetupApprovedBy"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Approved By *"
												required
												validateStatus={hasError("FinalSetupApprovedBy") ? "error" : undefined}
												help={getError("FinalSetupApprovedBy")}
												style={fieldItemStyle(isFieldDirty("FinalSetupApprovedBy"))}
											>
												<AutoComplete
													{...field}
													disabled={isReadOnly}
													placeholder="Select approver"
													options={lookups.person}
													filterOption={filterOption}
													status={inputStatus(hasError("FinalSetupApprovedBy"), isFieldDirty("FinalSetupApprovedBy"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="FinalSetupSignature"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Signature"
												validateStatus={hasError("FinalSetupSignature") ? "error" : undefined}
												help={getError("FinalSetupSignature")}
												style={fieldItemStyle(isFieldDirty("FinalSetupSignature"))}
											>
												<SignaturePad
													value={field.value}
													onChange={(sig: string) =>
														makeSignatureHandler("FinalSetupSignature", "FinalSetupSignatureDt")(sig, field.onChange)
													}
													width={220}
													height={50}
													error={hasError("FinalSetupSignature")}
												/>
											</Form.Item>
										)}
									/>
								</Col>

								<Col xs={24} sm={8}>
									<Controller
										name="FinalSetupSignatureDt"
										control={formControl}
										render={({ field }) => (
											<Form.Item
												label="Date Signed"
												validateStatus={hasError("FinalSetupSignatureDt") ? "error" : undefined}
												help={getError("FinalSetupSignatureDt")}
												style={fieldItemStyle(isFieldDirty("FinalSetupSignatureDt"))}
											>
												<DatePicker
													value={field.value ? dayjs(field.value) : null}
													onChange={(date) => field.onChange(date?.toISOString() ?? null)}
													disabled={isReadOnly}
													format="YYYY-MM-DD"
													style={{ width: "100%" }}
													status={inputStatus(hasError("FinalSetupSignatureDt"), isFieldDirty("FinalSetupSignatureDt"))}
												/>
											</Form.Item>
										)}
									/>
								</Col>
							</Row>
						</Panel></Collapse>
					{/* ============================================================
					    SECTION 5: COMMENTS
					    ============================================================ */}
					<Collapse activeKey={["5"]} ><Panel header="Comments" key="5">
						<Row gutter={16}>
							<Col span={24}>
								<Controller
									name="Comments"
									control={formControl}
									render={({ field }) => (
										<Form.Item
											label="Comments"
											validateStatus={hasError("Comments") ? "error" : undefined}
											help={getError("Comments")}
											style={fieldItemStyle(isFieldDirty("Comments"))}
										>
											<TextArea
												{...field}
												value={field.value == null ? "" : field.value}
												disabled={isReadOnly}
												placeholder="Add any relevant notes about this rig setup"
												rows={4}
												status={inputStatus(hasError("Comments"), isFieldDirty("Comments"))}
											/>
										</Form.Item>
									)}
								/>
							</Col>
						</Row>
					</Panel></Collapse>

					{/* ============================================================
					    METADATA (Read-Only)
					    ============================================================ */}
					<Collapse activeKey={["6"]} >
						<Panel header="Metadata" key="6"  >

							<Row gutter={8}>
								<Col span={6}>
									<Text type="secondary">Created: </Text>
									<Text>{rigSetup?.CreatedOnDt ? new Date(rigSetup.CreatedOnDt).toLocaleDateString() : "N/A"}</Text>
								</Col>
								<Col span={6}>
									<Text type="secondary">Created By: </Text>
									<Text>{rigSetup?.CreatedBy || "N/A"}</Text>
								</Col>
								<Col span={6}>
									<Text type="secondary">Modified: </Text>
									<Text>{rigSetup?.ModifiedOnDt ? new Date(rigSetup.ModifiedOnDt).toLocaleDateString() : "N/A"}</Text>
								</Col>
								<Col span={6}>
									<Text type="secondary">Modified By: </Text>
									<Text>{rigSetup?.ModifiedBy || "N/A"}</Text>
								</Col>
							</Row>
						</Panel></Collapse>

				</Space>
			</Form>
		</div>
	);
};

export default RigSetupFormView;
