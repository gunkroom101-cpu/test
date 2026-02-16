/**
 * CycloneCleaningLog Validation Schemas
 *
 * Fields from API interface:
 * - CycloneCleaningLogId (PK)
 * - CycloneCleaningId (FK)
 * - Depth (required, number)
 * - Rod_Number (required, integer)
 * - Organization (required, string)
 * - DriLatitudeLongitudeOperator (required, string - Person lookup)
 * - LoggedBy (required, string - Person lookup)
 * - LoggedDt (optional, datetime)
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
	decimalNumber,
	metadataFields,
} from "./base-schemas";

export const cycloneCleaningLogSchema = z.object({
	CycloneCleaningLogId: uuid,
	CycloneCleaningId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	Depth: decimalNumber.min(0, "Depth must be >= 0"),
	Rod_Number: intNumber.min(0, "Rod Number must be >= 0"),

	DriLatitudeLongitudeOperator: nvarchar(100).min(1, "Operator is required"),
	LoggedBy: nvarchar(100).min(1, "Logged By is required"),
	LoggedDt: z.string().optional().nullable(),
	Comments: stringOptional,
	DataSource: stringOptional,
})
	.merge(metadataFields);

export type CycloneCleaningLogData = z.infer<typeof cycloneCleaningLogSchema>;

export function createEmptyCycloneCleaningLogData(): Partial<CycloneCleaningLogData> {
	return {
		CycloneCleaningLogId: crypto.randomUUID(),
		CycloneCleaningId: crypto.randomUUID(),
		Organization: "",
		Depth: 0,
		Rod_Number: 0,
		DriLatitudeLongitudeOperator: "",
		LoggedBy: "",
		DataSource: "WEB",
		LoggedDt: new Date().toISOString(),
		RowStatus: 0,
		ActiveInd: true,
	};
}
