/**
 * Dispatch Validation Schemas
 *
 * Defines Zod schemas for validating LabDispatch and SampleDispatch data.
 * Handles validation for sample dispatch batches sent to laboratories.
 *
 * Migrated from Migrate/src/pages/drill-hole/validation/dispatch-schemas.ts
 * - No changes to validation logic (pure business rules)
 * - Types align with data-contracts.ts (API source of truth)
 *
 * @module drill-hole-data/validation
 */

import { z } from "zod";

/**
 * Dispatch status values
 * Used for status workflow validation
 */
export const DispatchStatusValues = [
	"Draft",
	"Submitted",
	"InTransit",
	"Received",
	"Processing",
	"Complete",
] as const;

export type DispatchStatus = typeof DispatchStatusValues[number];

/**
 * Lab Dispatch validation schema
 *
 * Validates dispatch header information including lab details, sample types,
 * instructions, addresses, and authorization.
 */
export const labDispatchSchema = z.object({
	// Primary Keys
	LabDispatchId: z.string().uuid("Invalid dispatch ID format"),
	DispatchNumber: z.string().optional(),
	Organization: z.string().min(1, "Organization is required"),

	// Drill Hole Context
	CollarId: z.string().uuid("Invalid collar ID format"),
	HoleNm: z.string().optional(),
	Project: z.string().optional(),

	// Laboratory Details
	LabCode: z.string().min(1, "Lab code is required"),
	ClientCode: z.string().optional(),

	// Dispatch Details
	DispatchedDt: z.string().optional(),
	SubmittedBy: z.string().min(1, "Submitted by is required"),
	CourierName: z.string().optional(),
	WaybillNo: z.string().optional(),

	// Authorization
	AuthorizedByName: z.string().min(1, "Authorization name is required"),

	// Summary
	TotalSampleCount: z.number().nonnegative("Sample count cannot be negative").default(0),
	TotalWeight: z.number().nonnegative("Total weight cannot be negative").optional(),

	// Status
	DispatchStatus: z.string().default("Draft"),

	// Standard Metadata
	ActiveInd: z.boolean().default(true),
	RowStatus: z.number().default(0),
	rv: z.string().optional(),
});

/**
 * Infer TypeScript type from lab dispatch schema
 */
export type LabDispatchFormData = z.infer<typeof labDispatchSchema>;

/**
 * Create empty Lab Dispatch data with sensible defaults
 */
export function createEmptyLabDispatchData(): Partial<LabDispatchFormData> {
	return {
		LabDispatchId: crypto.randomUUID(),
		DispatchNumber: "",
		Organization: "",
		CollarId: "",
		HoleNm: "",
		Project: "",
		LabCode: "",
		ClientCode: "",
		DispatchedDt: new Date().toISOString().split("T")[0],
		SubmittedBy: "",
		CourierName: "",
		WaybillNo: "",
		AuthorizedByName: "",
		TotalSampleCount: 0,
		TotalWeight: 0,
		DispatchStatus: "Draft",
		ActiveInd: true,
		RowStatus: 0,
	};
}

/**
 * Validate dispatch status transition
 *
 * Ensures status changes follow the defined workflow
 */
export function isValidDispatchStatusTransition(
	currentStatus: DispatchStatus,
	newStatus: DispatchStatus,
): boolean {
	const transitions: Record<DispatchStatus, DispatchStatus[]> = {
		Draft: ["Submitted"],
		Submitted: ["InTransit", "Draft"],
		InTransit: ["Received", "Submitted"],
		Received: ["Processing", "InTransit"],
		Processing: ["Complete", "Received"],
		Complete: [],
	};

	return transitions[currentStatus]?.includes(newStatus) ?? false;
}
