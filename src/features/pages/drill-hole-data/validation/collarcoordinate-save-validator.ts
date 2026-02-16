/**
 * CollarCoordinateSurveyLog Save Validator (Tier 2)
 *
 * Soft validation that DOES NOT BLOCK saves.
 *
 * @module drill-hole-data/validation
 */

import {
	checkMissingRecommended,
	collectErrors,
	createSaveWarning,
} from "./validation-helpers";

import type { CollarCoordinateData } from "./collarcoordinate-schemas";
import type { SaveValidationError } from "../types/data-contracts";

/**
 * Create CollarCoordinateSurveyLog save validator
 */
export function createCollarCoordinateSaveValidator() {
	return (data: CollarCoordinateData): SaveValidationError[] => {
		const warnings: SaveValidationError[] = [];

		// Recommended fields
		warnings.push(
			...collectErrors([
				checkMissingRecommended(data.Easting, "Easting", "Easting"),
				checkMissingRecommended(data.Northing, "Northing", "Northing"),
				checkMissingRecommended(data.RL, "RL", "Reduced Level (Elevation)"),
				checkMissingRecommended(data.SurveyBy, "SurveyBy", "Surveyed By"),
				checkMissingRecommended(data.Instrument, "Instrument", "Instrument"),
				checkMissingRecommended(data.SurveyOnDt, "SurveyOnDt", "Survey Date"),
			])
		);

		// Check if coordinates are complete (all three provided is best)
		const hasEasting = data.Easting !== null && data.Easting !== undefined;
		const hasNorthing = data.Northing !== null && data.Northing !== undefined;
		const hasRL = data.RL !== null && data.RL !== undefined;

		if (!hasEasting || !hasNorthing || !hasRL) {
			warnings.push(
				createSaveWarning(
					"Easting",
					"Complete 3D coordinates (Easting, Northing, RL) recommended for accurate positioning",
					"INCOMPLETE_COORDINATES"
				)
			);
		}

		// Check if validated status matches validated flag
		if (data.Validated && data.ValidatedStatus === 0) {
			warnings.push(
				createSaveWarning(
					"ValidatedStatus",
					"Validated flag is true but status is 'NotValidated' - inconsistent validation state",
					"INCONSISTENT_VALIDATION"
				)
			);
		}

		// Check if RL source is provided when RL is present
		if (hasRL && (!data.RLSource || data.RLSource.trim() === "")) {
			warnings.push(
				createSaveWarning(
					"RLSource",
					"RL Source recommended when elevation is provided",
					"MISSING_RL_SOURCE"
				)
			);
		}

		// Check for unusual coordinate values (assuming typical mining coordinates)
		if (data.Easting !== null && data.Easting !== undefined) {
			if (data.Easting < -180 || data.Easting > 180000000) {
				warnings.push(
					createSaveWarning(
						"Easting",
						"Easting value seems unusual - verify coordinate system",
						"UNUSUAL_COORDINATE"
					)
				);
			}
		}

		if (data.Northing !== null && data.Northing !== undefined) {
			if (data.Northing < -90 || data.Northing > 90000000) {
				warnings.push(
					createSaveWarning(
						"Northing",
						"Northing value seems unusual - verify coordinate system",
						"UNUSUAL_COORDINATE"
					)
				);
			}
		}

		console.log(`[CollarCoordinateSurveyLog Save Validator] ${warnings.length === 0 ? "✅ NO WARNINGS" : "⚠️ HAS WARNINGS"}:`, {
			warningCount: warnings.length,
		});

		return warnings;
	};
}
