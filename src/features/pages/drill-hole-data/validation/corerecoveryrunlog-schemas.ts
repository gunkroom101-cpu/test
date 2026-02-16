/**
 * CoreRecoveryRunLog Validation Schemas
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
	intNumberOptional,
	metadataFields,
	depthIntervalFields,
	loggingEventFields,
	validateDepthInterval,
} from "./base-schemas";

export const coreRecoveryRunLogSchema = z.object({
	CoreRecoveryRunLogId: uuid,
	CollarId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	Run: intNumberOptional,
	CoreDiameter: stringOptional,
	DrillLength: decimalNumberOptional,
	CoreRecovered: decimalNumberOptional,
	RecoveryPercent: decimalNumberOptional,

	Comments: stringOptional,
})
	.merge(depthIntervalFields)
	.merge(loggingEventFields)
	.merge(metadataFields)
	.refine(validateDepthInterval, {
		message: "DepthTo must be greater than DepthFrom",
		path: ["DepthTo"],
	});

export type CoreRecoveryRunLogData = z.infer<typeof coreRecoveryRunLogSchema>;

export function createEmptyCoreRecoveryRunLogData(): Partial<CoreRecoveryRunLogData> {
	return {
		CoreRecoveryRunLogId: crypto.randomUUID(),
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
