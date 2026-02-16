/**
 * MetaDataLog Validation Schemas
 *
 * Fields from API interface:
 * - MetaDataLogId (PK)
 * - MetaDataId (FK)
 * - DepthFrom (required, number)
 * - DepthTo (required, number, > DepthFrom)
 * - Organization (required, string)
 * - Casing (required, string - Casing lookup)
 * - CasingClass (required, string - CasingClass lookup)
 * - CasingSize (required, string - CasingSize lookup)
 * - CasingDepth (optional, number)
 * - Redox (optional, string)
 * - LoggingEventId (FK)
 * - Priority (required, integer)
 * - IntervalLength (optional, computed)
 * - JsonData (optional, JSON)
 * - Comments (optional, string)
 * - DataSource (auto: WEB)
 *
 * @module drill-hole-data/validation
 */

import { z } from "zod";
import {
	uuid,
	nvarchar,
	stringOptional,
	intNumber,
	decimalNumberOptional,
	metadataFields,
	depthIntervalFields,
	validateDepthInterval,
} from "./base-schemas";

export const metaDataLogSchema = z.object({
	MetaDataLogId: uuid,
	MetaDataId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	Casing: nvarchar(100).min(1, "Casing is required"),
	CasingClass: nvarchar(100).min(1, "Casing Class is required"),
	CasingSize: nvarchar(100).min(1, "Casing Size is required"),
	CasingDepth: decimalNumberOptional,

	LoggingEventId: uuid,
	Priority: intNumber.min(0, "Priority must be >= 0"),

	Redox: stringOptional,
	IntervalLength: decimalNumberOptional,
	JsonData: stringOptional,
	Comments: stringOptional,
	DataSource: stringOptional,
})
	.merge(depthIntervalFields)
	.merge(metadataFields)
	.refine(validateDepthInterval, {
		message: "DepthTo must be greater than DepthFrom",
		path: ["DepthTo"],
	});

export type MetaDataLogData = z.infer<typeof metaDataLogSchema>;

export function createEmptyMetaDataLogData(): Partial<MetaDataLogData> {
	return {
		MetaDataLogId: crypto.randomUUID(),
		MetaDataId: crypto.randomUUID(),
		LoggingEventId: crypto.randomUUID(),
		Organization: "",
		Casing: "",
		CasingClass: "",
		CasingSize: "",
		DataSource: "WEB",
		Priority: 1,
		DepthFrom: 0,
		DepthTo: 0,
		RowStatus: 0,
		ActiveInd: true,
	};
}
