/**
 * useSurveyData Hook
 *
 * Provides access to survey data, the selected survey view, and survey
 * metadata for the SurveySelector dropdown.
 *
 * Automatically recomputes collisions when the survey data changes.
 *
 * @module drill-hole-data/hooks/useSurveyData
 */

import { useEffect, useMemo } from "react";

import type { Survey, SurveyLog } from "../types/data-contracts";
import type { SurveyMetadata } from "../types/survey-types";
import { buildSurveyMetadata } from "../utils/collision-detector";
import { useDrillHoleDataStore } from "../store";

export interface UseSurveyDataReturn {
	/** All Survey entities for the current collar */
	surveys: Survey[];
	/** Currently selected survey ID ("current" for union view) */
	selectedSurveyId: string;
	/** The active SurveyLog[] based on selected view */
	activeLogs: SurveyLog[];
	/** Metadata for each survey (used in SurveySelector) */
	surveyMetadata: SurveyMetadata[];
	/** Number of active (non-superseded) surveys */
	activeSurveyCount: number;
	/** Total SurveyLog count across all surveys */
	totalLogCount: number;
	/** Whether the section is read-only */
	isReadOnly: boolean;
	/** Whether the section has unsaved changes */
	isDirty: boolean;
	/** Change the selected survey view */
	setSelectedSurvey: (surveyId: string) => void;
}

export function useSurveyData(): UseSurveyDataReturn {
	// ========================================================================
	// Store Selectors
	// ========================================================================

	const surveys = useDrillHoleDataStore(
		(state) => ((state.sections as any)?.survey?.data as Survey[]) ?? [],
	);
	const isDirty = useDrillHoleDataStore(
		(state) => (state.sections as any)?.survey?.isDirty ?? false,
	);
	const selectedSurveyId = useDrillHoleDataStore(
		(state) => (state as any).selectedSurveyId ?? "current",
	);
	const collisions = useDrillHoleDataStore(
		(state) => (state as any).collisions ?? {},
	);
	const canEdit = useDrillHoleDataStore((state) => state.canEdit);
	const setSelectedSurvey = useDrillHoleDataStore(
		(state) => (state as any).setSelectedSurvey,
	);
	const getActiveSurveyLogs = useDrillHoleDataStore(
		(state) => (state as any).getActiveSurveyLogs,
	);
	const recomputeCollisions = useDrillHoleDataStore(
		(state) => (state as any).recomputeCollisions,
	);

	// ========================================================================
	// Auto-recompute collisions when survey data changes
	// ========================================================================

	useEffect(() => {
		if (surveys.length > 0 && recomputeCollisions) {
			recomputeCollisions();
		}
	}, [surveys, recomputeCollisions]);

	// ========================================================================
	// Derived Data
	// ========================================================================

	const activeLogs: SurveyLog[] = useMemo(() => {
		if (getActiveSurveyLogs) {
			const logs = getActiveSurveyLogs();
			// 🔍 DIAGNOSTIC: Hook checkpoint
			console.log(`🔍 [SURVEYLOG TRACE] useSurveyData — getActiveSurveyLogs():`, {
				selectedSurveyId,
				surveyCount: surveys.length,
				activeLogCount: logs.length,
				logIds: logs.slice(0, 5).map((l: any) => l.SurveyLogId),
			});
			return logs;
		}
		console.warn(`🔍 [SURVEYLOG TRACE] useSurveyData — getActiveSurveyLogs is UNDEFINED`);
		return [];
	}, [getActiveSurveyLogs, selectedSurveyId, surveys]);

	const surveyMetadata: SurveyMetadata[] = useMemo(() => {
		return buildSurveyMetadata(surveys, collisions);
	}, [surveys, collisions]);

	const activeSurveyCount = useMemo(() => {
		return surveys.filter((s) => s.ActiveInd !== false).length;
	}, [surveys]);

	const totalLogCount = useMemo(() => {
		return surveys.reduce(
			(sum, s) => sum + (s.surveyLogs?.length ?? 0),
			0,
		);
	}, [surveys]);

	const isReadOnly = !canEdit("survey" as any);

	return {
		surveys,
		selectedSurveyId,
		activeLogs,
		surveyMetadata,
		activeSurveyCount,
		totalLogCount,
		isReadOnly,
		isDirty,
		setSelectedSurvey,
	};
}
