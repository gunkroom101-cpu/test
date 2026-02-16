/**
 * useSurveyCollisions Hook
 *
 * Provides collision-specific state and actions for the Survey section.
 * Used by CollisionResolutionModal and SurveyGrid to display/resolve conflicts.
 *
 * @module drill-hole-data/hooks/useSurveyCollisions
 */

import { useMemo, useCallback } from "react";

import type { CollisionGroup, CollisionMap } from "../types/survey-types";
import type { Survey, SurveyLog } from "../types/data-contracts";
import { getReconciliationSummary } from "../utils/survey-reconciliation";
import { useDrillHoleDataStore } from "../store";

export interface CollisionStats {
	total: number;
	unresolved: number;
	resolved: number;
}

export interface UseSurveyCollisionsReturn {
	/** Full collision map (keyed by depth) */
	collisions: CollisionMap;
	/** Summary statistics */
	stats: CollisionStats;
	/** Whether any collisions are unresolved */
	hasUnresolved: boolean;
	/** List of unresolved collision groups */
	unresolvedCollisions: CollisionGroup[];
	/** Get collision at a specific depth (if any) */
	getCollisionAtDepth: (depth: number) => CollisionGroup | undefined;
	/** Check if a specific log is in a collision */
	isLogInCollision: (log: SurveyLog) => boolean;
	/** Row-level reconciliation: promote one log at a depth */
	reconcileRow: (winnerLogId: string) => void;
	/** Survey-level reconciliation: promote one entire survey */
	reconcileSurvey: (winnerSurveyId: string, loserSurveyIds: string[]) => void;
	/** Get a confirmation message for a proposed reconciliation */
	getRowReconciliationSummary: (winnerLogId: string, loserLogIds: string[], depth: number) => string;
	/** Get a confirmation message for a survey-level reconciliation */
	getSurveyReconciliationSummary: (winnerSurveyId: string, loserSurveyIds: string[]) => string;
}

export function useSurveyCollisions(): UseSurveyCollisionsReturn {
	// ========================================================================
	// Store Selectors
	// ========================================================================

	const collisions = useDrillHoleDataStore(
		(state) => ((state as any).collisions ?? {}) as CollisionMap,
	);
	const surveys = useDrillHoleDataStore(
		(state) => ((state.sections as any)?.survey?.data as Survey[]) ?? [],
	);
	const reconcileRowAction = useDrillHoleDataStore(
		(state) => (state as any).reconcileRow,
	);
	const reconcileSurveyAction = useDrillHoleDataStore(
		(state) => (state as any).reconcileSurvey,
	);

	// ========================================================================
	// Derived Data
	// ========================================================================

	const stats: CollisionStats = useMemo(() => {
		const all = Object.values(collisions);
		const unresolved = all.filter((c) => !c.isResolved).length;
		const resolved = all.filter((c) => c.isResolved).length;

		return {
			total: all.length,
			unresolved,
			resolved,
		};
	}, [collisions]);

	const hasUnresolved = stats.unresolved > 0;

	const unresolvedCollisions: CollisionGroup[] = useMemo(() => {
		return Object.values(collisions)
			.filter((c) => !c.isResolved)
			.sort((a, b) => a.depth - b.depth);
	}, [collisions]);

	// ========================================================================
	// Lookup Helpers
	// ========================================================================

	const getCollisionAtDepth = useCallback(
		(depth: number): CollisionGroup | undefined => {
			return collisions[depth];
		},
		[collisions],
	);

	const isLogInCollision = useCallback(
		(log: SurveyLog): boolean => {
			const group = collisions[log.Depth];
			if (!group) return false;
			return group.activeCount > 1;
		},
		[collisions],
	);

	// ========================================================================
	// Actions
	// ========================================================================

	const reconcileRow = useCallback(
		(winnerLogId: string) => {
			if (reconcileRowAction) {
				reconcileRowAction(winnerLogId);
			}
		},
		[reconcileRowAction],
	);

	const reconcileSurvey = useCallback(
		(winnerSurveyId: string, loserSurveyIds: string[]) => {
			if (reconcileSurveyAction) {
				reconcileSurveyAction(winnerSurveyId, loserSurveyIds);
			}
		},
		[reconcileSurveyAction],
	);

	// ========================================================================
	// Summary Generators
	// ========================================================================

	const getRowReconciliationSummary = useCallback(
		(winnerLogId: string, loserLogIds: string[], depth: number): string => {
			const summary = getReconciliationSummary(
				{
					type: "row",
					winnerId: winnerLogId,
					loserIds: loserLogIds,
					affectedDepths: [depth],
				},
				surveys,
			);
			return summary.message;
		},
		[surveys],
	);

	const getSurveyReconciliationSummary = useCallback(
		(winnerSurveyId: string, loserSurveyIds: string[]): string => {
			const summary = getReconciliationSummary(
				{
					type: "survey",
					winnerId: winnerSurveyId,
					loserIds: loserSurveyIds,
				},
				surveys,
			);
			return summary.message;
		},
		[surveys],
	);

	return {
		collisions,
		stats,
		hasUnresolved,
		unresolvedCollisions,
		getCollisionAtDepth,
		isLogInCollision,
		reconcileRow,
		reconcileSurvey,
		getRowReconciliationSummary,
		getSurveyReconciliationSummary,
	};
}
