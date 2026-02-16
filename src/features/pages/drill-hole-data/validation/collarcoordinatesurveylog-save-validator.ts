/**
 * CollarCoordinateSurveyLog Save Validator (Tier 2)
 *
 * Soft validation that DOES NOT BLOCK saves.
 * Provides business rule warnings:
 * - Missing recommended fields
 * - Data quality checks
 *
 * @module drill-hole-data/validation
 */

import {
	checkMissingRecommended,
	collectErrors,
	createSaveWarning,
} from "./validation-helpers";

import type { SaveValidationError } from "../types/data-contracts";

/**
 * Create CollarCoordinateSurveyLog save validator
 *
 * Returns a function that validates CollarCoordinateSurveyLog data
 * against business rules. Warnings DO NOT BLOCK saves.
 *
 * @returns Validator function
 *
 * @example
 * const validator = createCollarCoordinateSurveyLogSaveValidator();
 * const warnings = validator(row);
 * if (warnings.length > 0) {
 *   console.warn("Data quality warnings:", warnings);
 * }
 */
export function createCollarCoordinateSurveyLogSaveValidator() {
	return (data: any): SaveValidationError[] => {
		const warnings: SaveValidationError[] = [];

		// ================================================================
		// Missing Recommended Fields
		// ================================================================

		warnings.push(
			...collectErrors([
				checkMissingRecommended(data.Grid, "Grid", "Grid"),
				checkMissingRecommended(data.SurveyCompany, "SurveyCompany", "Survey Company"),
				checkMissingRecommended(data.SurveyBy, "SurveyBy", "Survey By"),
				checkMissingRecommended(data.Instrument, "Instrument", "Instrument"),
			]),
		);

		// ================================================================
		// Business Rule Warnings
		// ================================================================

		// Warning: RL populated without RLSource
		if (data.RL !== undefined && data.RL !== null && !data.RLSource) {
			warnings.push(
				createSaveWarning(
					"RLSource",
					"RL Source should be specified when RL value is entered",
					"MISSING_RL_SOURCE",
				),
			);
		}

		// Warning: Survey not validated
		if (data.Validated === false) {
			warnings.push(
				createSaveWarning(
					"Validated",
					"Survey has not been validated - consider validation before final approval",
					"NOT_VALIDATED",
				),
			);
		}

		// Warning: Low priority survey method
		if (data.Priority && data.Priority > 3) {
			warnings.push(
				createSaveWarning(
					"SurveyMethod",
					`Survey method has priority ${data.Priority} - coordinates may not be selected as best`,
					"LOW_PRIORITY_METHOD",
				),
			);
		}

		return warnings;
	};
}
