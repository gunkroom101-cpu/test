/**
 * StructureLog Validation Schemas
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
	loggingEventFields,
	createLookupSchema,
} from "./base-schemas";

export const structureLogSchema = z.object({
	StructureLogId: uuid,
	CollarId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),

	Depth: decimalNumber.min(0, "Depth must be >= 0"),
	StructureType: createLookupSchema("StructureType", true),
	Dip: decimalNumberOptional,
	DipDirection: decimalNumberOptional,
	Roughness: createLookupSchema("Roughness", false),
	Infill: createLookupSchema("Infill", false),

	Comments: stringOptional,
})
	.merge(loggingEventFields)
	.merge(metadataFields);

export type StructureLogData = z.infer<typeof structureLogSchema>;

export function createEmptyStructureLogData(): Partial<StructureLogData> {
	return {
		StructureLogId: crypto.randomUUID(),
		Organization: "",
		CollarId: "",
		LoggingEventId: crypto.randomUUID(),
		DataSource: "WEB",
		LoggedDt: new Date().toISOString(),
		Priority: 1,
		Depth: 0,
		RowStatus: 0,
		ActiveInd: true,
	};
}
