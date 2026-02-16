/**
 * MagSusLog Validation Schemas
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
} from "./base-schemas";

export const magSusLogSchema = z.object({
	MagSusLogId: uuid,
	CollarId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	MagneticSusceptibility: decimalNumber,

	Comments: stringOptional,
})
	.merge(depthIntervalFields)
	.merge(loggingEventFields)
	.merge(metadataFields)
	.refine(validateDepthInterval, {
		message: "DepthTo must be greater than DepthFrom",
		path: ["DepthTo"],
	});

export type MagSusLogData = z.infer<typeof magSusLogSchema>;

export function createEmptyMagSusLogData(): Partial<MagSusLogData> {
	return {
		MagSusLogId: crypto.randomUUID(),
		Organization: "",
		CollarId: "",
		LoggingEventId: crypto.randomUUID(),
		DataSource: "WEB",
		LoggedDt: new Date().toISOString(),
		Priority: 1,
		DepthFrom: 0,
		DepthTo: 0,
		MagneticSusceptibility: 0,
		RowStatus: 0,
		ActiveInd: true,
	};
}
