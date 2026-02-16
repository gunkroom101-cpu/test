/**
 * CollarCoordinateSurveyLog Validation Schemas
 *
 * Zod schemas for the CollarCoordinateSurveyLog drawer form.
 * Used by useDrawerForm for onChange visual validation feedback.
 * Does NOT block saves — the store's two-tier validators handle that.
 *
 * @module drill-hole-data/validation
 */

import {
	booleanOptional,
	decimalNumberOptional,
	isoDateTimeOptional,
	metadataFields,
	nvarchar,
	nvarcharOptional,
	stringOptional,
	uuid,
} from "./base-schemas";

import { z } from "zod";

/**
 * CollarCoordinateSurveyLog Zod Schema
 *
 * Maps to API type CollarCoordinateSurveyLog (which represents the
 * DrillHole.CollarCoordinateSurveyLog SQL table).
 *
 * Field mapping:
 * - East/North (API) = Easting/Northing (SQL)
 * - CollarCoordinateSurveyLogId (API) = CollarSurveyId (SQL)
 */
export const collarCoordinateSurveyLogSchema = z.object({
	CollarCoordinateSurveyLogId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),
	CollarId: uuid,
	DataSource: nvarchar(50).optional().default("WEB"),

	// Coordinate fields
	Easting: decimalNumberOptional,
	Northing: decimalNumberOptional,
	RL: decimalNumberOptional,
	RLSource: nvarcharOptional(50),

	// Survey details
	Grid: nvarcharOptional(50),
	SurveyMethod: nvarchar(50).min(1, "Survey Method is required"),
	SurveyCompany: nvarcharOptional(50),
	SurveyBy: nvarcharOptional(50),
	Instrument: nvarcharOptional(50),
	SurveyOnDt: isoDateTimeOptional,

	// Priority and status
	Priority: z.number().int().min(0).default(1),
	PriorityStatus: nvarchar(50).optional().default("PRIMARY"),
	ValidatedStatus: z.number().int().min(0).max(2).optional().default(0),
	Validated: booleanOptional,
	IsDeleted: booleanOptional,

	// Geometry (not validated — pass-through)
	GeoPoint: z.any().optional(),
	GeoPointWGS: z.any().optional(),

	// Comments
	Comments: nvarcharOptional(1000),
}).merge(metadataFields);

/**
 * TypeScript type inferred from schema
 */
export type CollarCoordinateSurveyLogData = z.infer<typeof collarCoordinateSurveyLogSchema>;

/**
 * Factory function for empty CollarCoordinateSurveyLog data (drawer create mode)
 */
export function createEmptyCollarCoordinateSurveyLogDrawerData(): Partial<CollarCoordinateSurveyLogData> {
	return {
		CollarCoordinateSurveyLogId: crypto.randomUUID(),
		Organization: "",
		CollarId: "",
		DataSource: "WEB",
		Priority: 1,
		PriorityStatus: "PRIMARY",
		ValidatedStatus: 0,
		Validated: true, // New GPS readings are considered valid by default
		IsDeleted: false,
		RowStatus: 0,
		ActiveInd: true,
		ReportIncludeInd: true,
		SurveyOnDt: new Date().toISOString().split("T")[0],
	};
}

/**
 * Validate CollarCoordinateSurveyLog data against schema
 */
export function validateCollarCoordinateSurveyLogSchema(data: unknown): CollarCoordinateSurveyLogData {
	return collarCoordinateSurveyLogSchema.parse(data);
}

/**
 * Safe validate CollarCoordinateSurveyLog data
 */
export function safeValidateCollarCoordinateSurveyLogSchema(data: unknown) {
	return collarCoordinateSurveyLogSchema.safeParse(data);
}
