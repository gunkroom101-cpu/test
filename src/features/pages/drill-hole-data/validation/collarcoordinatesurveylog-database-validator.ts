/**
 * CollarCoordinateSurveyLog Database Validator (Tier 1)
 *
 * Hard validation that BLOCKS saves.
 * Enforces database constraints:
 * - Required fields (CollarCoordinateSurveyLogId, CollarId, Organization, SurveyMethod, SurveyOnDt)
 * - Data type constraints (numeric E/N/RL)
 *
 * @module drill-hole-data/validation
 */

import {
	collectErrors,
	createDatabaseError,
	validateRequired,
} from "./validation-helpers";

import type { DatabaseValidationError } from "../types/data-contracts";

/**
 * Create CollarCoordinateSurveyLog database validator
 *
 * Returns a function that validates CollarCoordinateSurveyLog data
 * against database constraints. Errors from this validator BLOCK saves.
 *
 * @returns Validator function
 *
 * @example
 * const validator = createCollarCoordinateSurveyLogDatabaseValidator();
 * const errors = validator(row);
 * if (errors.length > 0) {
 *   console.error("Cannot save - database validation failed:", errors);
 * }
 */
export function createCollarCoordinateSurveyLogDatabaseValidator() {
	return (data: any): DatabaseValidationError[] => {
		const errors: DatabaseValidationError[] = [];

		console.log("[CollarCoordSurvey DB Validator] 🔍 Validating:", {
			CollarCoordinateSurveyLogId: data.CollarCoordinateSurveyLogId?.substring(0, 8),
			CollarId: data.CollarId?.substring(0, 8),
			Organization: data.Organization,
			SurveyMethod: data.SurveyMethod,
			SurveyOnDt: data.SurveyOnDt,
			EastType: typeof data.Easting,
			NorthType: typeof data.Northing,
			RLType: typeof data.RL,
		});

		// ================================================================
		// Required Fields
		// ================================================================

		errors.push(
			...collectErrors([
				validateRequired(data.CollarCoordinateSurveyLogId, "CollarCoordinateSurveyLogId", "Collar Coordinate ID"),
				validateRequired(data.CollarId, "CollarId", "Collar ID"),
				validateRequired(data.Organization, "Organization", "Organization"),
				validateRequired(data.SurveyMethod, "SurveyMethod", "Survey Method"),
				validateRequired(data.SurveyOnDt, "SurveyOnDt", "Survey Date"),
			]),
		);

		// ================================================================
		// Numeric Field Constraints
		// ================================================================

		if (data.easting !== undefined && data.easting !== null && typeof data.easting !== "number") {
			errors.push(createDatabaseError("Easting", "Easting must be a number", "INVALID_TYPE"));
		}

		if (data.northing !== undefined && data.northing !== null && typeof data.northing !== "number") {
			errors.push(createDatabaseError("Northing", "Northing must be a number", "INVALID_TYPE"));
		}

		if (data.RL !== undefined && data.RL !== null && typeof data.RL !== "number") {
			errors.push(createDatabaseError("RL", "RL must be a number", "INVALID_TYPE"));
		}

		console.log("[CollarCoordSurvey DB Validator] 📋 RESULT:", {
			errorCount: errors.length,
			errors: errors.map(e => `${e.field}: ${e.message}`),
		});

		return errors;
	};
}
