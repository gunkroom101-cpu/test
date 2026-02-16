/**
 * RockMechanicLog Validation Schemas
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
} from "./base-schemas";

export const rockMechanicLogSchema = z.object({
	RockMechanicLogId: uuid,
	CollarId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	UCS_MPa: decimalNumberOptional,
	TensileStrength_MPa: decimalNumberOptional,
	YoungsModulus_GPa: decimalNumberOptional,
	PoissonsRatio: decimalNumberOptional,

	Comments: stringOptional,
})
	.merge(depthIntervalFields)
	.merge(loggingEventFields)
	.merge(metadataFields)
	.refine(validateDepthInterval, {
		message: "DepthTo must be greater than DepthFrom",
		path: ["DepthTo"],
	});

export type RockMechanicLogData = z.infer<typeof rockMechanicLogSchema>;

export function createEmptyRockMechanicLogData(): Partial<RockMechanicLogData> {
	return {
		RockMechanicLogId: crypto.randomUUID(),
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
