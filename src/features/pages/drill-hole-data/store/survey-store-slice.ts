/**
 * Survey Store Slice
 *
 * Manages survey-specific state that layers on top of the standard
 * section store provided by section-factory.
 *
 * The standard section store handles `data: Survey[]`, `isDirty`, `rowMetadata` etc.
 * This slice adds:
 *   - selectedSurveyId  (which survey/union view is active)
 *   - collisions         (computed collision map)
 *   - reconciliation actions
 *   - addSurvey / addSurveyLog for the lens-bar "New Survey" / "Add Interval" buttons
 *
 * Integration:
 *   The main drill-hole-data-store merges this slice via spread.
 *   All survey actions operate on `state.sections.survey.data` (Survey[]).
 *
 * @module drill-hole-data/store/survey-store-slice
 */

import type { Survey, SurveyLog } from "../types/data-contracts";
import type { CollisionMap } from "../types/survey-types";
import { detectCollisions, getUnionView, getSingleSurveyView } from "../utils/collision-detector";
import { applyRowSupersedeToSurveys, applySurveySupersede } from "../utils/survey-reconciliation";

// ============================================================================
// Slice Interface
// ============================================================================

export interface SurveyStoreSlice {
	// --- State ---
	selectedSurveyId: string;
	collisions: CollisionMap;

	// --- Actions ---
	setSelectedSurvey: (surveyId: string) => void;
	recomputeCollisions: () => void;

	/** Row-level reconciliation: promote one log, supersede others at same depth */
	reconcileRow: (winnerLogId: string) => void;

	/** Survey-level reconciliation: promote one entire survey */
	reconcileSurvey: (winnerSurveyId: string, loserSurveyIds: string[]) => void;

	/** Add a new Survey (with its first SurveyLog) to the section data */
	addSurvey: (survey: Survey) => void;

	/**
	 * Add a SurveyLog to an existing Survey.
	 * If no surveyId is provided, uses the currently selected survey.
	 * Falls back to the first active survey if "current" (union) is selected.
	 */
	addSurveyLog: (log: SurveyLog, surveyId?: string) => void;

	/**
	 * Update a SurveyLog with partial data and mark section as dirty
	 * Used for cell edits in the survey grid
	 */
	updateSurveyLog: (surveyLogId: string, updates: Partial<SurveyLog>) => void;

	/**
	 * Resolve the target surveyId for "Add Interval".
	 * Returns the selected survey's ID, or the first active survey ID if union view.
	 * Returns null if no surveys exist.
	 */
	getTargetSurveyId: () => string | null;

	// --- Selectors ---
	getActiveSurveyLogs: () => SurveyLog[];
	getCollisionCount: () => number;
	getUnresolvedCollisionCount: () => number;
	getSurveys: () => Survey[];
}

// ============================================================================
// Slice Creator
// ============================================================================

/**
 * Create the survey store slice.
 *
 * @param set - Zustand set function (with Immer)
 * @param get - Zustand get function
 * @returns Slice object to spread into the main store
 */
export function createSurveyStoreSlice(
	set: (fn: (state: any) => void) => void,
	get: () => any,
): SurveyStoreSlice {
	return {
		// ================================================================
		// Initial State
		// ================================================================

		selectedSurveyId: "current",
		collisions: {},

		// ================================================================
		// Actions
		// ================================================================

		setSelectedSurvey: (surveyId: string) => {
			console.log("[SurveyStore] 🔄 Survey view changed:", { to: surveyId });
			set((state: any) => {
				state.selectedSurveyId = surveyId;
			});
		},

		recomputeCollisions: () => {
			const state = get();
			const surveys = getSurveysFromState(state);
			const collisions = detectCollisions(surveys);

			console.log("[SurveyStore] 🔍 Collisions recomputed:", {
				total: Object.keys(collisions).length,
				unresolved: Object.values(collisions).filter((c: any) => !c.isResolved).length,
			});

			set((draft: any) => {
				draft.collisions = collisions;
			});
		},

		reconcileRow: (winnerLogId: string) => {
			const state = get();
			const surveys = getSurveysFromState(state);

			console.log("[SurveyStore] ✅ Row-level reconcile:", { winnerLogId });

			const updatedSurveys = applyRowSupersedeToSurveys(surveys, winnerLogId);

			set((draft: any) => {
				const section = draft.sections?.survey;
				if (section) {
					section.data = updatedSurveys;
					section.isDirty = true;
				}
			});

			// Recompute after mutation
			get().recomputeCollisions();
		},

		reconcileSurvey: (winnerSurveyId: string, loserSurveyIds: string[]) => {
			const state = get();
			const surveys = getSurveysFromState(state);

			console.log("[SurveyStore] 🔨 Survey-level reconcile:", {
				winner: winnerSurveyId,
				losers: loserSurveyIds,
			});

			const updatedSurveys = applySurveySupersede(surveys, winnerSurveyId, loserSurveyIds);

			set((draft: any) => {
				const section = draft.sections?.survey;
				if (section) {
					section.data = updatedSurveys;
					section.isDirty = true;
				}
			});

			// Recompute after mutation
			get().recomputeCollisions();
		},

		// ================================================================
		// Survey / SurveyLog Creation Actions
		// ================================================================

		addSurvey: (survey: Survey) => {
			console.log("[SurveyStore] 🆕 Adding new Survey:", {
				surveyId: survey.SurveyId,
				surveyName: survey.SurveyNm,
				logCount: survey.surveyLogs?.length ?? 0,
			});

			set((draft: any) => {
				const section = draft.sections?.survey;
				if (section) {
					if (!Array.isArray(section.data)) {
						section.data = [];
					}
					section.data.push(survey);
					section.isDirty = true;
				}
			});

			// Auto-select the new survey and recompute collisions
			get().setSelectedSurvey(survey.SurveyId);
			get().recomputeCollisions();
		},

		addSurveyLog: (log: SurveyLog, surveyId?: string) => {
			const targetId = surveyId || get().getTargetSurveyId();

			if (!targetId) {
				console.warn("[SurveyStore] ⚠️ Cannot add SurveyLog: no target survey found");
				return;
			}

			console.log("[SurveyStore] ➕ Adding SurveyLog:", {
				surveyLogId: log.SurveyLogId,
				targetSurveyId: targetId,
				depth: log.Depth,
			});

			set((draft: any) => {
				const section = draft.sections?.survey;
				if (!section || !Array.isArray(section.data)) return;

				const survey = section.data.find(
					(s: Survey) => s.SurveyId === targetId,
				);
				if (!survey) {
					console.warn("[SurveyStore] ⚠️ Target survey not found:", targetId);
					return;
				}

				if (!Array.isArray(survey.surveyLogs)) {
					survey.surveyLogs = [];
				}

				// Ensure the log references the correct survey
				log.SurveyId = targetId;
				survey.surveyLogs.push(log);
				section.isDirty = true;
			});

			// Recompute collisions after adding
				get().recomputeCollisions();
			},
	
			updateSurveyLog: (surveyLogId: string, updates: Partial<SurveyLog>) => {
				console.log("[SurveyStore] 📝 Updating SurveyLog:", {
					surveyLogId,
					updates: Object.keys(updates),
				});
	
				set((draft: any) => {
					const section = draft.sections?.survey;
					if (!section || !Array.isArray(section.data)) {
						console.warn("[SurveyStore] ⚠️ Survey section data is not an array");
						return;
					}
	
					let found = false;
	
					// Update the survey logs in place using Immer
					for (const survey of section.data) {
						if (Array.isArray(survey.surveyLogs)) {
							for (let i = 0; i < survey.surveyLogs.length; i++) {
								const log = survey.surveyLogs[i];
								if (log.SurveyLogId === surveyLogId) {
									// Apply updates to the log
									Object.assign(log, updates);
									found = true;
	
									// Mark row as dirty in metadata
									if (section.rowMetadata && section.rowMetadata[surveyLogId]) {
										section.rowMetadata[surveyLogId].isDirty = true;
										section.rowMetadata[surveyLogId].validationStatus = "NotValidated";
									}
	
									break;
								}
							}
							if (found) break;
						}
					}
	
					if (found) {
						section.isDirty = true;
						console.log("[SurveyStore] ✅ SurveyLog updated");
					} else {
						console.warn("[SurveyStore] ⚠️ SurveyLog not found:", { surveyLogId });
					}
				});
	
				// Recompute collisions after update (call after set completes)
				setTimeout(() => get().recomputeCollisions(), 0);
			},
	
			getTargetSurveyId: (): string | null => {
			const state = get();
			const selectedId = state.selectedSurveyId || "current";

			// If a specific survey is selected, use it
			if (selectedId !== "current") {
				return selectedId;
			}

			// In union view, fall back to the first active survey
			const surveys = getSurveysFromState(state);
			const activeSurvey = surveys.find(
				(s: Survey) => s.ActiveInd !== false,
			);
			return activeSurvey?.SurveyId ?? null;
		},

		// ================================================================
		// Selectors
		// ================================================================

		getActiveSurveyLogs: (): SurveyLog[] => {
			const state = get();
			const surveys = getSurveysFromState(state);
			const selectedId = state.selectedSurveyId || "current";

			if (selectedId === "current") {
				return getUnionView(surveys);
			}
			return getSingleSurveyView(surveys, selectedId);
		},

		getCollisionCount: (): number => {
			return Object.keys(get().collisions ?? {}).length;
		},

		getUnresolvedCollisionCount: (): number => {
			const collisions = get().collisions ?? {};
			return Object.values(collisions).filter((c: any) => !c.isResolved).length;
		},

		getSurveys: (): Survey[] => {
			return getSurveysFromState(get());
		},
	};
}

// ============================================================================
// Internal Helpers
// ============================================================================

/**
 * Extract the Survey[] from store state.
 * Handles both direct array and section-wrapped formats.
 */
function getSurveysFromState(state: any): Survey[] {
	const sectionData = state.sections?.survey?.data;
	if (Array.isArray(sectionData)) return sectionData;
	return [];
}
