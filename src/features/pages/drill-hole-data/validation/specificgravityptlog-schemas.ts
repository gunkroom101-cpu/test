/**
 * SpecificGravityPtLog Validation Schemas
 *
 * @module drill-hole-data/validation
 */

import { z } from "zod";
import {
	uuid,
	nvarchar,
	stringOptional,
	decimalNumber,
	metadataFields,
	loggingEventFields,
} from "./base-schemas";

export const specificGravityPtLogSchema = z.object({
	SpecificGravityPtLogId: uuid,
	CollarId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	Depth: decimalNumber.min(0, "Depth must be >= 0"),
	SpecificGravity: decimalNumber.min(0, "Specific Gravity must be > 0"),
	Method: stringOptional,

	Comments: stringOptional,
})
	.merge(loggingEventFields)
	.merge(metadataFields);

export type SpecificGravityPtLogData = z.infer<typeof specificGravityPtLogSchema>;

export function createEmptySpecificGravityPtLogData(): Partial<SpecificGravityPtLogData> {
	return {
		SpecificGravityPtLogId: crypto.randomUUID(),
		Organization: "",
		CollarId: "",
		LoggingEventId: crypto.randomUUID(),
		DataSource: "WEB",
		LoggedDt: new Date().toISOString(),
		Priority: 1,
		Depth: 0,
		SpecificGravity: 0,
		RowStatus: 0,
		ActiveInd: true,
	};
}
