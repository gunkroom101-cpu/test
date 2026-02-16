/**
 * DrillMethodLog Validation Schemas
 *
 * Fields from API interface:
 * - DrillMethodLogId (PK)
 * - DrillMethodId (FK)
 * - DepthFrom (required, number)
 * - DepthTo (required, number, > DepthFrom)
 * - Organization (required, string)
 * - DrillCompany (required, string - Machinery lookup)
 * - DrillRigType (string - Machinery lookup)
 * - DrillSize (required, string - DrillSize lookup)
 * - DrillType (required, string - DrillType lookup)
 * - SampleType (required, string - SampleType lookup)
 * - Driller1 (optional, string - Person lookup)
 * - Driller2 (optional, string - Person lookup)
 * - StartDt (optional, datetime)
 * - EndDt (optional, datetime)
 * - Comments (optional, string)
 *
 * @module drill-hole-data/validation
 */

import { z } from "zod";
import {
	uuid,
	nvarchar,
	stringOptional,
	metadataFields,
	depthIntervalFields,
	validateDepthInterval,
} from "./base-schemas";

export const drillMethodLogSchema = z.object({
	DrillMethodLogId: uuid,
	DrillMethodId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	DrillCompany: nvarchar(100).min(1, "Drill Company is required"),
	DrillRigType: stringOptional,
	DrillSize: nvarchar(100).min(1, "Drill Size is required"),
	DrillType: nvarchar(100).min(1, "Drill Type is required"),
	SampleType: nvarchar(100).min(1, "Sample Type is required"),

	Driller1: stringOptional,
	Driller2: stringOptional,
	StartDt: z.string().optional().nullable(),
	EndDt: z.string().optional().nullable(),
	Comments: stringOptional,
})
	.merge(depthIntervalFields)
	.merge(metadataFields)
	.refine(validateDepthInterval, {
		message: "DepthTo must be greater than DepthFrom",
		path: ["DepthTo"],
	});

export type DrillMethodLogData = z.infer<typeof drillMethodLogSchema>;

export function createEmptyDrillMethodLogData(): Partial<DrillMethodLogData> {
	return {
		DrillMethodLogId: crypto.randomUUID(),
		DrillMethodId: crypto.randomUUID(),
		Organization: "",
		DrillCompany: "",
		DrillRigType: "",
		DrillSize: "",
		DrillType: "",
		SampleType: "",
		DepthFrom: 0,
		DepthTo: 0,
		RowStatus: 0,
		ActiveInd: true,
	};
}
