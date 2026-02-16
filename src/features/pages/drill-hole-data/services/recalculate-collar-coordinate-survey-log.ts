/**
 * RecalculateCollarCoordinate Algorithm
 *
 * Client-side port of the SQL stored procedure DrillHole.RecalculateCollarCoordinate.
 * Determines the best (highest priority) Easting, Northing, RL from a collection of surveys.
 *
 * Algorithm:
 * 1. Filter to active (ActiveInd=true) and validated (Validated=true) surveys
 * 2. Best NE: Filter where East/Northing not null, sort by SurveyMethod.Priority ASC, then SurveyOnDt DESC, take first
 * 3. Best RL: Filter where RL not null, sort by SurveyMethod.RLPriority ASC, then SurveyOnDt DESC, take first
 * 4. Return: Best actuals + reference IDs + timestamp
 *
 * IMPORTANT: Lower Priority number = higher priority. Priority 0 beats Priority 1.
 *
 * @module drill-hole-data/services
 */

import type { CollarCoordinateSurveyLog, SurveyMethod } from "#src/data-access/api/database/data-contracts";

/**
 * Output of collar coordinate recalculation
 */
export interface CollarActuals {
	Easting: number | null;
	Northing: number | null;
	RL: number | null;
	Grid: string | null;
	NECollarSurveyId: string | null; // CollarCoordinateSurveyLogId of the best NE survey
	RLCollarSurveyId: string | null; // CollarCoordinateSurveyLogId of the best RL survey
	CoordinateDerivedOnDt: string; // ISO timestamp
}

/**
 * Recalculate the best collar coordinates from a collection of surveys.
 *
 * @param surveys - Array of CollarCoordinateSurveyLog records (surveys)
 * @param surveyMethods - Array of SurveyMethod lookup records
 * @returns CollarActuals with the best (highest priority) coordinates
 */
export function recalculateCollarCoordinate(
	surveys: CollarCoordinateSurveyLog[],
	surveyMethods: SurveyMethod[]
): CollarActuals {
	console.log("[recalculateCollarCoordinate] 🔄 INPUT:", {
		surveyCount: surveys.length,
		methodCount: surveyMethods.length,
		methodSample: surveyMethods.slice(0, 3).map(m => ({
			Code: m.Code,
			Priority: m.Priority,
			RLPriority: m.RLPriority,
		})),
		surveySample: surveys.slice(0, 3).map(s => ({
			id: s.CollarCoordinateSurveyLogId?.substring(0, 8),
			method: s.SurveyMethod,
			easting: s.Easting,
			northing: s.Northing,
			rl: s.RL,
			validated: s.Validated,
			activeInd: s.ActiveInd,
			surveyOnDt: s.SurveyOnDt,
		})),
	});

	// Build a map for O(1) lookup: SurveyMethod.Code → { Priority, RLPriority }
	const methodMap = new Map<string, { Priority: number | null; RLPriority: number | null }>();
	for (const method of surveyMethods) {
		methodMap.set(method.Code, {
			Priority: method.Priority ?? null,
			RLPriority: method.RLPriority ?? null,
		});
	}

	// Filter to active and validated surveys
	const activeSurveys = surveys.filter(
		(s) => s.ActiveInd !== false && s.Validated === true
	);

	console.log("[recalculateCollarCoordinate] 🔍 FILTERED:", {
		activeSurveyCount: activeSurveys.length,
		filteredOut: surveys.length - activeSurveys.length,
		activeDetails: activeSurveys.map(s => ({
			id: s.CollarCoordinateSurveyLogId?.substring(0, 8),
			method: s.SurveyMethod,
			validated: s.Validated,
			activeInd: s.ActiveInd,
			methodPriority: methodMap.get(s.SurveyMethod)?.Priority ?? "NOT_FOUND",
			methodRLPriority: methodMap.get(s.SurveyMethod)?.RLPriority ?? "NOT_FOUND",
		})),
	});

	// ========================================================================
	// Best NE (Easting/Northing)
	// ========================================================================
	const neCandidates = activeSurveys
		.filter((s) => s.Easting != null && s.Northing != null)
		.sort((a, b) => {
			// Primary: SurveyMethod.Priority (lower = better, nulls = 999)
			const aPriority = methodMap.get(a.SurveyMethod)?.Priority ?? 999;
			const bPriority = methodMap.get(b.SurveyMethod)?.Priority ?? 999;

			if (aPriority !== bPriority) {
				return aPriority - bPriority;
			}

			// Secondary: SurveyOnDt DESC (newer = better)
			const aDate = a.SurveyOnDt ? new Date(a.SurveyOnDt).getTime() : 0;
			const bDate = b.SurveyOnDt ? new Date(b.SurveyOnDt).getTime() : 0;

			if (aDate !== bDate) {
				return bDate - aDate;
			}

			// Tertiary: CollarCoordinateSurveyLogId ASC (tiebreaker)
			return a.CollarCoordinateSurveyLogId.localeCompare(b.CollarCoordinateSurveyLogId);
		});

	const bestNE = neCandidates[0] ?? null;

	console.log("[recalculateCollarCoordinate] 🎯 NE CANDIDATES:", {
		candidateCount: neCandidates.length,
		sorted: neCandidates.map(c => ({
			id: c.CollarCoordinateSurveyLogId?.substring(0, 8),
			method: c.SurveyMethod,
			priority: methodMap.get(c.SurveyMethod)?.Priority ?? "NOT_FOUND",
			easting: c.Easting,
			northing: c.Northing,
			date: c.SurveyOnDt,
		})),
		bestNE: bestNE ? {
			id: bestNE.CollarCoordinateSurveyLogId?.substring(0, 8),
			method: bestNE.SurveyMethod,
			priority: methodMap.get(bestNE.SurveyMethod)?.Priority,
			easting: bestNE.Easting,
			northing: bestNE.Northing,
		} : "NONE",
	});

	// ========================================================================
	// Best RL
	// ========================================================================
	const rlCandidates = activeSurveys
		.filter((s) => s.RL != null)
		.sort((a, b) => {
			// Primary: SurveyMethod.RLPriority (lower = better, nulls = 999)
			const aPriority = methodMap.get(a.SurveyMethod)?.RLPriority ?? 999;
			const bPriority = methodMap.get(b.SurveyMethod)?.RLPriority ?? 999;

			if (aPriority !== bPriority) {
				return aPriority - bPriority;
			}

			// Secondary: SurveyOnDt DESC (newer = better)
			const aDate = a.SurveyOnDt ? new Date(a.SurveyOnDt).getTime() : 0;
			const bDate = b.SurveyOnDt ? new Date(b.SurveyOnDt).getTime() : 0;

			if (aDate !== bDate) {
				return bDate - aDate;
			}

			// Tertiary: CollarCoordinateSurveyLogId ASC (tiebreaker)
			return a.CollarCoordinateSurveyLogId.localeCompare(b.CollarCoordinateSurveyLogId);
		});

	const bestRL = rlCandidates[0] ?? null;

	console.log("[recalculateCollarCoordinate] 🎯 RL CANDIDATES:", {
		candidateCount: rlCandidates.length,
		bestRL: bestRL ? {
			id: bestRL.CollarCoordinateSurveyLogId?.substring(0, 8),
			method: bestRL.SurveyMethod,
			rlPriority: methodMap.get(bestRL.SurveyMethod)?.RLPriority,
			rl: bestRL.RL,
		} : "NONE",
	});

	console.log("[recalculateCollarCoordinate] 🏁 FINAL RESULT:", {
		easting: bestNE?.Easting ?? null,
		northing: bestNE?.Northing ?? null,
		rl: bestRL?.RL ?? null,
		grid: bestNE?.Grid ?? null,
		neMethod: bestNE?.SurveyMethod ?? "none",
		rlMethod: bestRL?.SurveyMethod ?? "none",
	});

	// ========================================================================
	// Build Result
	// ========================================================================
	return {
		Easting: bestNE?.Easting ?? null,
		Northing: bestNE?.Northing ?? null,
		RL: bestRL?.RL ?? null,
		Grid: bestNE?.Grid ?? null,
		NECollarSurveyId: bestNE?.CollarCoordinateSurveyLogId ?? null,
		RLCollarSurveyId: bestRL?.CollarCoordinateSurveyLogId ?? null,
		CoordinateDerivedOnDt: new Date().toISOString(),
	};
}

/**
 * Unit test helper: Sort surveys by NE priority
 * @internal
 */
export function sortSurveysByNEPriority(
	surveys: CollarCoordinateSurveyLog[],
	surveyMethods: SurveyMethod[]
): CollarCoordinateSurveyLog[] {
	const methodMap = new Map<string, { Priority: number | null; RLPriority: number | null }>();
	for (const method of surveyMethods) {
		methodMap.set(method.Code, {
			Priority: method.Priority ?? null,
			RLPriority: method.RLPriority ?? null,
		});
	}

	return [...surveys].sort((a, b) => {
		const aPriority = methodMap.get(a.SurveyMethod)?.Priority ?? 999;
		const bPriority = methodMap.get(b.SurveyMethod)?.Priority ?? 999;
		if (aPriority !== bPriority) return aPriority - bPriority;

		const aDate = a.SurveyOnDt ? new Date(a.SurveyOnDt).getTime() : 0;
		const bDate = b.SurveyOnDt ? new Date(b.SurveyOnDt).getTime() : 0;
		if (aDate !== bDate) return bDate - aDate;

		return a.CollarCoordinateSurveyLogId.localeCompare(b.CollarCoordinateSurveyLogId);
	});
}
