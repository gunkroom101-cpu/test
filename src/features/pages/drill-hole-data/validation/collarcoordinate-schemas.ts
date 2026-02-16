/**
 * CollarCoordinateSurveyLog Validation Schemas
 *
 * Zod schemas for CollarCoordinateSurveyLog entity validation.
 *
 * @module drill-hole-data/validation
 */

import {
	booleanOptional,
	createLookupSchema,
	decimalNumberOptional,
	intNumberOptional,
	isoDateTimeOptional,
	metadataFields,
	nvarchar,
	stringOptional,
	uuid,
} from "./base-schemas";

import { z } from "zod";

/**
 * CollarCoordinateSurveyLog Zod Schema
 *
 * Complete validation schema for CollarCoordinateSurveyLog entity.
 * Note: This should be displayed as a FORM (not grid), showing only most accurate coordinate.
 */
export const collarCoordinateSchema = z.object({
	CollarCoordinateSurveyLogId: uuid,
	Organization: nvarchar(30).min(1, "Organization is required"),
	CollarId: uuid,
	DataSource: nvarchar(50),

	// Coordinate fields
	Easting: decimalNumberOptional,
	Northing: decimalNumberOptional,
	RL: decimalNumberOptional, // Reduced Level (elevation)
	RLSource: stringOptional,

	// Survey details
	Grid: createLookupSchema("Grid", true),
	SurveyMethod: createLookupSchema("SurveyMethod", true),
	SurveyCompany: createLookupSchema("Company", true),
	SurveyBy: createLookupSchema("Person", false), // Optional
	Instrument: createLookupSchema("Instrument", false), // Optional
	SurveyOnDt: isoDateTimeOptional,

	// Priority and status
	Priority: z.number().int().min(1).max(100),
	PriorityStatus: nvarchar(50),
	ValidatedStatus: z.number().int().min(0).max(2), // 0=NotValidated, 1=Valid, 2=Invalid
	Validated: booleanOptional,
	IsDeleted: booleanOptional,

	// Geometry (stored as JSON/binary - not validated here)
	GeoPoint: z.any().optional(),
	GeoPointWGS: z.any().optional(),

	// Comments
	Comments: stringOptional,
}).merge(metadataFields);

/**
 * TypeScript type inferred from schema
 */
export type CollarCoordinateData = z.infer<typeof collarCoordinateSchema>;

/**
 * Factory function for empty CollarCoordinateSurveyLog data
 */
export function createEmptyCollarCoordinateData(): Partial<CollarCoordinateData> {
	return {
		CollarCoordinateSurveyLogId: crypto.randomUUID(),
		Organization: "",
		CollarId: "",
		DataSource: "WEB",
		Priority: 1,
		PriorityStatus: "PRIMARY",
		ValidatedStatus: 0,
		Validated: false,
		IsDeleted: false,
		RowStatus: 0,
		ActiveInd: true,
		ReportIncludeInd: true,
	};
}

/**
 * Validate CollarCoordinateSurveyLog data against schema
 */
export function validateCollarCoordinateSchema(data: unknown): CollarCoordinateData {
	return collarCoordinateSchema.parse(data);
}

/**
 * Safe validate CollarCoordinateSurveyLog data
 */
export function safeValidateCollarCoordinateSchema(data: unknown) {
	return collarCoordinateSchema.safeParse(data);
}
