/**
 * Survey Collision Reconciliation Types
 *
 * Domain types for downhole survey management with collision detection
 * and reconciliation support.
 *
 * BUSINESS CONTEXT:
 * Multiple surveyors (Joe, Jane, Bud) can each submit a Survey with
 * SurveyLog[] entries. When two logs share the same Depth, a "collision"
 * exists and must be resolved before the section can be submitted.
 *
 * @module drill-hole-data/types/survey-types
 */

import type { Survey, SurveyLog } from "./data-contracts";

// ============================================================================
// Collision Detection Types
// ============================================================================

/**
 * Represents a group of conflicting SurveyLog entries at the same depth.
 *
 * When the "Current" (union) view is active, the grid groups all active
 * logs by depth. Any depth with more than one active log from different
 * surveys is flagged as a collision.
 */
export interface CollisionGroup {
	/** The depth at which the collision occurs */
	depth: number;
	/** All SurveyLog entries at this depth (from different surveys) */
	logs: SurveyLog[];
	/** True when all-but-one logs have been superseded (ActiveInd = false) */
	isResolved: boolean;
	/** Count of logs where ActiveInd !== false */
	activeCount: number;
	/** Distinct SurveyId values involved in the collision */
	surveyIds: string[];
}

/**
 * Map of depth → collision group.
 * Only depths with 2+ active logs from different surveys appear here.
 */
export type CollisionMap = Record<number, CollisionGroup>;

// ============================================================================
// Survey Metadata
// ============================================================================

/**
 * Summary metadata for a single Survey, used in the SurveySelector dropdown.
 */
export interface SurveyMetadata {
	surveyId: string;
	surveyName: string;
	createdBy: string;
	createdOnDt: string;
	/** Deepest log depth in this survey */
	maxDepth: number;
	/** Total number of SurveyLog entries */
	logCount: number;
	/** Number of depths in this survey that collide with another survey */
	collisionCount: number;
	/** Whether the entire survey has been superseded */
	isSuperseded: boolean;
}

// ============================================================================
// Reconciliation Action Types
// ============================================================================

/**
 * Describes a reconciliation decision.
 *
 * - `type: 'row'`    → row-level supersede at a single depth
 * - `type: 'survey'` → survey-level supersede (sledgehammer approach)
 */
export interface ReconciliationAction {
	type: "row" | "survey";
	/** The SurveyLogId (row) or SurveyId (survey) that wins */
	winnerId: string;
	/** The SurveyLogIds (row) or SurveyIds (survey) that lose */
	loserIds: string[];
	/** Depths affected (informational, for confirmation UI) */
	affectedDepths?: number[];
}

/**
 * Summary produced before the user confirms a reconciliation action.
 */
export interface ReconciliationSummary {
	affectedRows: number;
	affectedSurveyNames: string[];
	message: string;
}

// ============================================================================
// Survey Store Slice State
// ============================================================================

/**
 * Additional state tracked by the survey store slice,
 * layered on top of the standard section store.
 */
export interface SurveySliceState {
	/** Currently selected survey view: "current" for union, or a SurveyId */
	selectedSurveyId: string;
	/** Computed collision index (keyed by depth) */
	collisions: CollisionMap;
}

// ============================================================================
// Re-exports for convenience
// ============================================================================

export type { Survey, SurveyLog };
