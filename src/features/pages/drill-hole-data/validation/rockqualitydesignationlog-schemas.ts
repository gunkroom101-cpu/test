/**
 * RockQualityDesignationLog Validation Schemas
 *
 * @module drill-hole-data/validation
 */

import { z } from "zod";
import {
	uuid,
	nvarchar,
	stringOptional,
	decimalNumberOptional,
	metadataFields,
	depthIntervalFields,
	loggingEventFields,
	validateDepthInterval,
	createLookupSchema,
} from "./base-schemas";

export const rockQualityDesignationLogSchema = z.object({
	RockQualityDesignationLogId: uuid,
	CollarId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	RQD_Percent: decimalNumberOptional,
	RockQuality: createLookupSchema("RockQuality", false),

	Comments: stringOptional,
})
	.merge(depthIntervalFields)
	.merge(loggingEventFields)
	.merge(metadataFields)
	.refine(validateDepthInterval, {
		message: "DepthTo must be greater than DepthFrom",
		path: ["DepthTo"],
	});

export type RockQualityDesignationLogData = z.infer<typeof rockQualityDesignationLogSchema>;

export function createEmptyRockQualityDesignationLogData(): Partial<RockQualityDesignationLogData> {
	return {
		RockQualityDesignationLogId: crypto.randomUUID(),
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
