/**
 * ShearLog Validation Schemas
 *
 * @module drill-hole-data/validation
 */

import { z } from "zod";
import {
	uuid,
	nvarchar,
	stringOptional,
	decimalNumber,
	decimalNumberOptional,
	metadataFields,
	depthIntervalFields,
	loggingEventFields,
	validateDepthInterval,
	createLookupSchema,
} from "./base-schemas";

export const shearLogSchema = z.object({
	ShearLogId: uuid,
	CollarId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	ShearType: createLookupSchema("ShearType", false),
	ShearIntensity: createLookupSchema("ShearIntensity", false),
	ShearOrientation: stringOptional,

	Comments: stringOptional,
})
	.merge(depthIntervalFields)
	.merge(loggingEventFields)
	.merge(metadataFields)
	.refine(validateDepthInterval, {
		message: "DepthTo must be greater than DepthFrom",
		path: ["DepthTo"],
	});

export type ShearLogData = z.infer<typeof shearLogSchema>;

export function createEmptyShearLogData(): Partial<ShearLogData> {
	return {
		ShearLogId: crypto.randomUUID(),
		Organization: "",
		CollarId: "",
		LoggingEventId: crypto.randomUUID(),
		DataSource: "WEB",
		LoggedDt: new Date().toISOString(),
		Priority: 1,
		DepthFrom: 0,
		DepthTo: 0,
		RowStatus: 0,
		ActiveInd: true,
	};
}
