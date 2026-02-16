/**
 * Survey Collision Detection Utility
 *
 * Identifies depth-level collisions across multiple downhole surveys.
 * A collision occurs when 2+ active SurveyLogs from *different* Surveys
 * share the same Depth value.
 *
 * PERFORMANCE:
 * - O(n) where n = total survey logs across all surveys
 * - Typical scale: 3 surveys × 50 logs ≈ 150 records (negligible)
 * - Result is memoised in the store; recomputed only on data mutation
 *
 * @module drill-hole-data/utils/collision-detector
 */

// import type {   } from "../types/data-contracts";
import type { CollisionGroup, CollisionMap, SurveyMetadata } from "../types/survey-types";
import { Survey, SurveyLog } from "#src/data-access/api/database/data-contracts.js";

// ============================================================================
// Core Detection
// ============================================================================

/**
 * Detect depth collisions across all active surveys for a collar.
 *
 * Algorithm:
 *   1. Flatten all active logs from active surveys
 *   2. Group by Depth
 *   3. Keep only groups with 2+ logs from different SurveyIds
 *
 * @param surveys - All Survey entities for one collar (including inactive)
 * @returns CollisionMap keyed by depth
 */
export function detectCollisions(surveys: Survey[]): CollisionMap {
	// Defensive: ensure surveys is actually an array
	if (!Array.isArray(surveys)) {
		console.warn(`[collision-detector] ⚠️ detectCollisions received non-array surveys`);
		return {};
	}

	const depthMap = new Map<number, SurveyLog[]>();

	for (const survey of surveys) {
		// Skip entire surveys that have been superseded
		if (survey.ActiveInd === false) continue;

		const logs = survey.surveyLogs ?? [];
		for (const log of logs) {
			// Skip individual logs that have been superseded
			if (log.ActiveInd === false) continue;

			const bucket = depthMap.get(log.Depth);
			if (bucket) {
				bucket.push(log);
			} else {
				depthMap.set(log.Depth, [log]);
			}
		}
	}

	const collisions: CollisionMap = {};

	depthMap.forEach((logs, depth) => {
		// A collision requires 2+ logs from *different* surveys
		const uniqueSurveyIds = new Set(logs.map((l) => l.SurveyId));
		if (uniqueSurveyIds.size < 2) return;

		const activeLogs = logs.filter((l) => l.ActiveInd !== false);

		collisions[depth] = {
			depth,
			logs,
			isResolved: activeLogs.length <= 1,
			activeCount: activeLogs.length,
			surveyIds: Array.from(uniqueSurveyIds),
		};
	});

	return collisions;
}

// ============================================================================
// Union View
// ============================================================================

/**
 * Build the "Current" (union) view: all active logs from all active surveys,
 * sorted by depth ascending.
 *
 * @param surveys - All Survey entities for one collar
 * @returns Sorted array of active SurveyLog entries
 */
export function getUnionView(surveys: Survey[]): SurveyLog[] {
	if (!Array.isArray(surveys)) return [];

	const allLogs: SurveyLog[] = [];

	for (const survey of surveys) {
		if (survey.ActiveInd === false) continue;

		const logs = survey.surveyLogs ?? [];
		for (const log of logs) {
			if (log.ActiveInd !== false) {
				allLogs.push(log);
			}
		}
	}

	return allLogs.sort((a, b) => a.Depth - b.Depth);
}

/**
 * Get logs for a single selected survey (not the union).
 *
 * @param surveys  - All Survey entities
 * @param surveyId - The specific SurveyId to view
 * @returns Sorted array of SurveyLog entries (active + inactive shown)
 */
export function getSingleSurveyView(surveys: Survey[], surveyId: string): SurveyLog[] {
	if (!Array.isArray(surveys)) return [];
	const survey = surveys.find((s) => s.SurveyId === surveyId);
	if (!survey) return [];

	return [...(survey.surveyLogs ?? [])].sort((a, b) => a.Depth - b.Depth);
}

// ============================================================================
// Collision Queries
// ============================================================================

/**
 * Check if there are any unresolved collisions.
 * Used for validation before workflow transitions (submit, approve).
 */
export function hasUnresolvedCollisions(collisions: CollisionMap): boolean {
	return Object.values(collisions).some((c) => !c.isResolved);
}

/**
 * Count total unresolved collisions.
 */
export function countUnresolvedCollisions(collisions: CollisionMap): number {
	return Object.values(collisions).filter((c) => !c.isResolved).length;
}

/**
 * Get the collision group for a specific depth (if any).
 */
export function getCollisionAtDepth(collisions: CollisionMap, depth: number): CollisionGroup | undefined {
	return collisions[depth];
}

/**
 * Check whether a specific SurveyLog is involved in a collision.
 */
export function isLogInCollision(collisions: CollisionMap, log: SurveyLog): boolean {
	const group = collisions[log.Depth];
	if (!group) return false;
	return group.activeCount > 1;
}

// ============================================================================
// Survey Metadata Builder
// ============================================================================

/**
 * Compute summary metadata for each survey (used in SurveySelector dropdown).
 *
 * @param surveys    - All Survey entities for one collar
 * @param collisions - Pre-computed collision map
 * @returns Array of SurveyMetadata, sorted by survey name
 */
export function buildSurveyMetadata(
	surveys: Survey[],
	collisions: CollisionMap,
): SurveyMetadata[] {
	// Defensive: ensure surveys is actually an array
	if (!Array.isArray(surveys)) {
		console.warn(`[collision-detector] ⚠️ buildSurveyMetadata received non-array surveys (type: ${typeof surveys})`);
		return [];
	}

	return surveys.map((survey) => {
		const logs = survey.surveyLogs ?? [];
		const activeLogs = logs.filter((l) => l.ActiveInd !== false);
		const depths = activeLogs.map((l) => l.Depth);
		const maxDepth = depths.length > 0 ? Math.max(...depths) : 0;

		// Count how many of this survey's depths appear in collisions
		const collisionDepths = new Set(Object.keys(collisions).map(Number));
		const myCollisions = depths.filter((d) => collisionDepths.has(d)).length;

		return {
			surveyId: survey.SurveyId,
			surveyName: survey.SurveyNm || survey.CreatedBy || "Unknown",
			createdBy: survey.CreatedBy || "Unknown",
			createdOnDt: survey.CreatedOnDt || "",
			maxDepth,
			logCount: logs.length,
			collisionCount: myCollisions,
			isSuperseded: survey.ActiveInd === false,
		};
	}).sort((a, b) => a.surveyName.localeCompare(b.surveyName));
}
