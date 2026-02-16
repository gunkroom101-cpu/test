/**
 * Survey Reconciliation Actions
 *
 * Pure functions that produce new state when a reconciliation decision is made.
 * Two strategies are supported:
 *
 * 1. **Row-level supersede** ("Precision Mining")
 *    Resolve one collision at a single depth by choosing a winner log.
 *
 * 2. **Survey-level supersede** ("Sledgehammer")
 *    Declare an entire survey as the winner; all other surveys are deactivated.
 *
 * These functions are pure — they return new arrays/objects without mutating
 * the originals. The store layer calls these and feeds the result into Immer.
 *
 * @module drill-hole-data/utils/survey-reconciliation
 */

import type { Survey, SurveyLog } from "../types/data-contracts";
import type { ReconciliationAction, ReconciliationSummary } from "../types/survey-types";

// ============================================================================
// Row-Level Supersede
// ============================================================================

/**
 * Apply a row-level supersede at a single depth.
 *
 * - The winner log gets `ActiveInd = true`, `SupersededById = undefined`
 * - All other logs at that depth get `ActiveInd = false`, `SupersededById = winnerId`
 *
 * @param logsAtDepth - All SurveyLog entries at the collision depth
 * @param winnerId    - SurveyLogId of the chosen winner
 * @returns New array with updated ActiveInd / SupersededById
 */
export function applyRowSupersede(
	logsAtDepth: SurveyLog[],
	winnerId: string,
): SurveyLog[] {
	return logsAtDepth.map((log) => {
		if (log.SurveyLogId === winnerId) {
			return {
				...log,
				ActiveInd: true,
				SupersededById: undefined,
			};
		}
		return {
			...log,
			ActiveInd: false,
			SupersededById: winnerId,
		};
	});
}

/**
 * Apply a row-level supersede to the full survey array.
 *
 * Finds the collision depth from the winner log, then patches every survey's
 * `surveyLogs` array so the correct logs are promoted / superseded.
 *
 * @param surveys  - All Survey entities (will not be mutated)
 * @param winnerId - SurveyLogId of the chosen winner
 * @returns New Survey[] with patched surveyLogs
 */
export function applyRowSupersedeToSurveys(
	surveys: Survey[],
	winnerId: string,
): Survey[] {
	// Locate the winner log to find its depth
	let winnerDepth: number | null = null;
	for (const survey of surveys) {
		for (const log of survey.surveyLogs ?? []) {
			if (log.SurveyLogId === winnerId) {
				winnerDepth = log.Depth;
				break;
			}
		}
		if (winnerDepth !== null) break;
	}

	if (winnerDepth === null) {
		console.warn("[survey-reconciliation] Winner log not found:", winnerId);
		return surveys;
	}

	const depth = winnerDepth;

	return surveys.map((survey) => ({
		...survey,
		surveyLogs: (survey.surveyLogs ?? []).map((log) => {
			// Only touch logs at the collision depth
			if (log.Depth !== depth) return log;

			if (log.SurveyLogId === winnerId) {
				return { ...log, ActiveInd: true, SupersededById: undefined };
			}
			return { ...log, ActiveInd: false, SupersededById: winnerId };
		}),
	}));
}

// ============================================================================
// Survey-Level Supersede
// ============================================================================

/**
 * Apply a survey-level supersede.
 *
 * - The winning survey and all its logs become `ActiveInd = true`
 * - Losing surveys and all their logs become `ActiveInd = false`
 *
 * @param surveys         - All Survey entities
 * @param winnerSurveyId  - SurveyId that wins
 * @param loserSurveyIds  - SurveyIds that lose
 * @returns New Survey[] with patched state
 */
export function applySurveySupersede(
	surveys: Survey[],
	winnerSurveyId: string,
	loserSurveyIds: string[],
): Survey[] {
	const loserSet = new Set(loserSurveyIds);

	return surveys.map((survey) => {
		if (survey.SurveyId === winnerSurveyId) {
			// Winner: activate everything
			return {
				...survey,
				ActiveInd: true,
				SupersededById: undefined,
				surveyLogs: (survey.surveyLogs ?? []).map((log) => ({
					...log,
					ActiveInd: true,
					SupersededById: undefined,
				})),
			};
		}

		if (loserSet.has(survey.SurveyId)) {
			// Loser: deactivate everything
			return {
				...survey,
				ActiveInd: false,
				SupersededById: winnerSurveyId,
				surveyLogs: (survey.surveyLogs ?? []).map((log) => ({
					...log,
					ActiveInd: false,
					SupersededById: winnerSurveyId,
				})),
			};
		}

		// Unrelated survey — leave untouched
		return survey;
	});
}

// ============================================================================
// Reconciliation Summary (for confirmation modals)
// ============================================================================

/**
 * Build a human-readable summary of what a reconciliation action will do.
 * Shown in the confirmation modal before the user commits.
 *
 * @param action  - The proposed reconciliation action
 * @param surveys - All Survey entities (for name lookups)
 * @returns Summary with affected counts and message text
 */
export function getReconciliationSummary(
	action: ReconciliationAction,
	surveys: Survey[],
): ReconciliationSummary {
	if (action.type === "survey") {
		const loserSurveys = surveys.filter((s) =>
			action.loserIds.includes(s.SurveyId),
		);
		const totalRows = loserSurveys.reduce(
			(sum, s) => sum + (s.surveyLogs?.length ?? 0),
			0,
		);
		const names = loserSurveys.map(
			(s) => s.SurveyNm || s.CreatedBy || s.SurveyId,
		);

		return {
			affectedRows: totalRows,
			affectedSurveyNames: names,
			message:
				`This will supersede ${loserSurveys.length} survey(s) ` +
				`and deactivate ${totalRows} log entries. ` +
				`Affected surveys: ${names.join(", ")}.`,
		};
	}

	// Row-level
	const depthLabel = action.affectedDepths?.length
		? action.affectedDepths.map((d) => `${d}m`).join(", ")
		: "unknown depth";

	return {
		affectedRows: action.loserIds.length,
		affectedSurveyNames: [],
		message:
			`This will supersede ${action.loserIds.length} conflicting ` +
			`log(s) at depth ${depthLabel}.`,
	};
}

// ============================================================================
// Undo Support (restore a superseded log)
// ============================================================================

/**
 * Reactivate a previously superseded log at a given depth.
 * Sets `ActiveInd = true` and clears `SupersededById` on the target log.
 *
 * NOTE: This does NOT deactivate any existing active log at the same depth.
 * After calling this, the collision detector will flag the depth again.
 *
 * @param surveys - All Survey entities
 * @param logId   - SurveyLogId to reactivate
 * @returns New Survey[] with patched state
 */
export function reactivateSurveyLog(
	surveys: Survey[],
	logId: string,
): Survey[] {
	return surveys.map((survey) => ({
		...survey,
		surveyLogs: (survey.surveyLogs ?? []).map((log) => {
			if (log.SurveyLogId !== logId) return log;
			return { ...log, ActiveInd: true, SupersededById: undefined };
		}),
	}));
}
