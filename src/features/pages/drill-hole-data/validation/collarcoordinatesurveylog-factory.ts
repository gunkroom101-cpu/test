/**
 * CollarCoordinateSurveyLog Factory Functions
 *
 * Factory functions for creating empty/default CollarCoordinateSurveyLog data.
 *
 * @module drill-hole-data/validation
 */

import type { CollarCoordinateSurveyLog } from "../types/data-contracts";

/**
 * Create empty CollarCoordinateSurveyLog row
 */
export function createEmptyCollarCoordinateSurveyLogData(
	overrides?: Partial<CollarCoordinateSurveyLog>,
): CollarCoordinateSurveyLog {
	return {
		CollarCoordinateSurveyLogId: crypto.randomUUID(),
		CollarId: overrides?.CollarId || "",
		Organization: overrides?.Organization || "",
		Easting: undefined,
		Northing: undefined,
		RL: undefined,
		Grid: undefined,
		SurveyMethod: undefined,
		SurveyCompany: undefined,
		SurveyBy: undefined,
		Instrument: undefined,
		SurveyOnDt: new Date().toISOString().split("T")[0],
		RLSource: undefined,
		Priority: 1,
		Validated: false,
		Comments: "",
		RowStatus: 0,
		CreatedOnDt: new Date().toISOString(),
		CreatedBy: "system",
		rv: "",
		...overrides,
	} as CollarCoordinateSurveyLog;
}

/**
 * Create empty array for array section
 */
export function createEmptyCollarCoordinateSurveyLogArrayData(): CollarCoordinateSurveyLog[] {
	return [];
}
