/**
 * useDrillPatternDetail Hook
 *
 * Provides detail view data for a single drill pattern.
 * Loads by ID and exposes update/delete actions.
 *
 * @module features/pages/drill-pattern/hooks
 */

import { useEffect } from "react";
import { useDrillPatternStore } from "../store/drill-pattern-store";

export function useDrillPatternDetail(patternId: string | undefined) {
	const {
		selectedPattern,
		isLoading,
		isSaving,
		error,
		loadPatternById,
		updatePattern,
		deletePattern,
	} = useDrillPatternStore();

	useEffect(() => {
		if (patternId) {
			loadPatternById(patternId);
		}
	}, [patternId, loadPatternById]);

	return {
		pattern: selectedPattern,
		isLoading,
		isSaving,
		error,
		updatePattern,
		deletePattern,
	};
}
