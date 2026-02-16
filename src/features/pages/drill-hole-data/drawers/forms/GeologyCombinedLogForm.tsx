/**
 * GeologyCombinedLog Form
 *
 * Most complex form — supports lens-based field filtering.
 * Replaces GeologyCombinedLogDrawer.tsx.
 *
 * LENS SYSTEM:
 * - Litho: Depth + Lithology + Breccia fields
 * - Alteration: Depth + Alteration intensity fields
 * - Veins: Depth + Mineralization + Vein percentage fields
 * - Everything: All fields visible
 *
 * @module drill-hole-data/drawers/forms
 */

import React, { useMemo } from "react";
import { AutoComplete, Form, Input, InputNumber, Select } from "antd";
import { Controller } from "react-hook-form";

import { FormDrawer, FormFieldGroup, useDrawerForm } from "#src/features/shared/components/FormDrawer/index.js";
import { SectionKey } from "../../types/data-contracts";
import { geologyCombinedLogSchema, createEmptyGeologyCombinedLogData } from "../../validation/geologycombinedlog-schemas";
import { useDrillHoleDataStore } from "../../store";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";

const { TextArea } = Input;

// Type assertion to avoid deep type instantiation errors with complex Zod schemas
// Follows RigSetupFormView pattern (line 147)

const filterOption = (input: string, option?: { label?: string; value?: string | number }) => {
	return String(option?.label ?? "").toLowerCase().includes(input.toLowerCase());
};

/**
 * Alteration intensity options (0–5 scale)
 */
const ALT_INT_OPTIONS = [
	{ value: "0", label: "0 - None" },
	{ value: "1", label: "1 - Trace" },
	{ value: "2", label: "2 - Weak" },
	{ value: "3", label: "3 - Moderate" },
	{ value: "4", label: "4 - Strong" },
	{ value: "5", label: "5 - Intense" },
];

const MIN_STYLE_OPTIONS = [
	{ value: "Disseminated", label: "Disseminated" },
	{ value: "Veinlet", label: "Veinlet" },
	{ value: "Massive", label: "Massive" },
	{ value: "Banded", label: "Banded" },
	{ value: "Replacement", label: "Replacement" },
];

export const GeologyCombinedLogForm: React.FC<DrawerFormProps> = ({ open, rowData, mode }) => {
	const activeLens = useDrillHoleDataStore((state) => state.activeLens["Geology"] || "Litho");

	const form = useDrawerForm({
		sectionKey: SectionKey.GeologyCombinedLog,
		idField: "GeologyCombinedLogId",
		schema: geologyCombinedLogSchema,
		defaultFactory: createEmptyGeologyCombinedLogData,
	});

	// Type assertion: GeologyCombinedLog has many fields not all in the Zod schema.
	// Follows RigSetupFormView pattern (line 147) to avoid deep type instantiation.
	const formControl = form.control as any;

	const title = mode === "create"
		? "New Geology Interval"
		: `Edit Interval: ${rowData?.DepthFrom?.toFixed(2) ?? "0.00"}m – ${rowData?.DepthTo?.toFixed(2) ?? "0.00"}m`;

	// Lens visibility helpers
	const showLitho = activeLens === "Litho" || activeLens === "Everything";
	const showAlt = activeLens === "Alteration" || activeLens === "Everything";
	const showVeins = activeLens === "Veins" || activeLens === "Everything";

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
				{/* Depth — always visible */}
				<FormFieldGroup title="Depth Interval" columns={2}>
					<Controller
						name="DepthFrom"
						control={formControl}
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
						control={formControl}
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

				{/* ============================================================
				    LITHOLOGY SECTION (Litho + Everything)
				    ============================================================ */}
				{showLitho && (
					<>
						<FormFieldGroup title="Lithology" columns={2}>
							<Controller
								name="Lithology"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Lithology" required
										validateStatus={form.hasError("Lithology") ? "error" : undefined}
										help={form.getError("Lithology")}
										style={form.fieldItemStyle("Lithology")}
									>
										<AutoComplete
											{...field}
											showSearch
											filterOption={filterOption}
											placeholder="Select lithology"
											status={form.inputStatus("Lithology")}
										/>
									</Form.Item>
								)}
							/>
							<Controller
								name="Protolith"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Protolith"
										validateStatus={form.hasError("Protolith") ? "error" : undefined}
										help={form.getError("Protolith")}
										style={form.fieldItemStyle("Protolith")}
									>
										<AutoComplete
											{...field}
											showSearch
											filterOption={filterOption}
											placeholder="Select protolith"
											status={form.inputStatus("Protolith")}
										/>
									</Form.Item>
								)}
							/>
						</FormFieldGroup>

						<FormFieldGroup title="Rock Properties" columns={3}>
							<Controller
								name="Weathering"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Weathering"
										validateStatus={form.hasError("Weathering") ? "error" : undefined}
										help={form.getError("Weathering")}
										style={form.fieldItemStyle("Weathering")}
									>
										<Select {...field} allowClear showSearch filterOption={filterOption} placeholder="Weathering" status={form.inputStatus("Weathering")} options={[]} />
									</Form.Item>
								)}
							/>
							<Controller
								name="Colour"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Colour"
										validateStatus={form.hasError("Colour") ? "error" : undefined}
										help={form.getError("Colour")}
										style={form.fieldItemStyle("Colour")}
									>
										<Select {...field} allowClear showSearch filterOption={filterOption} placeholder="Colour" status={form.inputStatus("Colour")} options={[]} />
									</Form.Item>
								)}
							/>
							<Controller
								name="Structure"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Structure"
										validateStatus={form.hasError("Structure") ? "error" : undefined}
										help={form.getError("Structure")}
										style={form.fieldItemStyle("Structure")}
									>
										<Select {...field} allowClear showSearch filterOption={filterOption} placeholder="Structure" status={form.inputStatus("Structure")} options={[]} />
									</Form.Item>
								)}
							/>
						</FormFieldGroup>

						<FormFieldGroup title="Texture and Contact" columns={2}>
							<Controller
								name="Texture"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Texture"
										validateStatus={form.hasError("Texture") ? "error" : undefined}
										help={form.getError("Texture")}
										style={form.fieldItemStyle("Texture")}
									>
										<Select {...field} allowClear showSearch filterOption={filterOption} placeholder="Texture" status={form.inputStatus("Texture")} options={[]} />
									</Form.Item>
								)}
							/>
							<Controller
								name="ContactRelation"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Contact Relation"
										validateStatus={form.hasError("ContactRelation") ? "error" : undefined}
										help={form.getError("ContactRelation")}
										style={form.fieldItemStyle("ContactRelation")}
									>
										<Select {...field} allowClear showSearch filterOption={filterOption} placeholder="Contact" status={form.inputStatus("ContactRelation")} options={[]} />
									</Form.Item>
								)}
							/>
						</FormFieldGroup>
					</>
				)}

				{/* ============================================================
				    ALTERATION SECTION (Alteration + Everything)
				    ============================================================ */}
				{showAlt && (
					<FormFieldGroup title="Alteration Intensity (0–5)" columns={3}>
						{(["Mag", "CD", "CF", "AC", "CA", "SI", "TUR", "GR"] as const).map((fieldName) => (
							<Controller
								key={fieldName}
								name={fieldName as any}
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label={fieldName}
										validateStatus={form.hasError(fieldName) ? "error" : undefined}
										help={form.getError(fieldName)}
										style={form.fieldItemStyle(fieldName)}
									>
										<Select
											{...field}
											allowClear
											showSearch
											filterOption={filterOption}
											placeholder="0-5"
											status={form.inputStatus(fieldName)}
											options={ALT_INT_OPTIONS}
										/>
									</Form.Item>
								)}
							/>
						))}
					</FormFieldGroup>
				)}

				{/* ============================================================
				    MINERALIZATION + VEINS SECTION (Veins + Everything)
				    ============================================================ */}
				{showVeins && (
					<>
						<FormFieldGroup title="Mineralization" columns={3}>
							<Controller
								name="Py"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Py"
										validateStatus={form.hasError("Py") ? "error" : undefined}
										help={form.getError("Py")}
										style={form.fieldItemStyle("Py")}
									>
										<Input {...field} value={field.value ?? ""} placeholder="%" status={form.inputStatus("Py")} />
									</Form.Item>
								)}
							/>
							<Controller
								name="PyMode1"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Py Mode"
										validateStatus={form.hasError("PyMode1") ? "error" : undefined}
										help={form.getError("PyMode1")}
										style={form.fieldItemStyle("PyMode1")}
									>
										<Select {...field} allowClear showSearch filterOption={filterOption} placeholder="Mode" status={form.inputStatus("PyMode1")} options={MIN_STYLE_OPTIONS} />
									</Form.Item>
								)}
							/>
							<Controller
								name="Cp"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="Cp"
										validateStatus={form.hasError("Cp") ? "error" : undefined}
										help={form.getError("Cp")}
										style={form.fieldItemStyle("Cp")}
									>
										<Input {...field} value={field.value ?? ""} placeholder="%" status={form.inputStatus("Cp")} />
									</Form.Item>
								)}
							/>
						</FormFieldGroup>

						<FormFieldGroup title="Veins" columns={3}>
							{(["QC", "PQC", "QPC", "BQP", "QT"] as const).map((fieldName) => (
								<Controller
									key={fieldName}
									name={fieldName as any}
									control={formControl}
									render={({ field }) => (
										<Form.Item
											label={fieldName}
											validateStatus={form.hasError(fieldName) ? "error" : undefined}
											help={form.getError(fieldName)}
											style={form.fieldItemStyle(fieldName)}
										>
											<InputNumber
												{...field}
												style={{ width: "100%" }}
												min={0}
												precision={1}
												placeholder="0.0"
												addonAfter="%"
												status={form.inputStatus(fieldName)}
											/>
										</Form.Item>
									)}
								/>
							))}
							<Controller
								name="VG"
								control={formControl}
								render={({ field }) => (
									<Form.Item
										label="VG"
										validateStatus={form.hasError("VG") ? "error" : undefined}
										help={form.getError("VG")}
										style={form.fieldItemStyle("VG")}
									>
										<Input {...field} value={field.value ?? ""} placeholder="Visible Gold" status={form.inputStatus("VG")} />
									</Form.Item>
								)}
							/>
						</FormFieldGroup>
					</>
				)}

				{/* Comments — always visible */}
				<FormFieldGroup title="Notes" columns={1}>
					<Controller
						name="Comments"
						control={formControl}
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
