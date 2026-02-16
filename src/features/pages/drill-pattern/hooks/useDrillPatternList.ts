/**
 * useDrillPatternList Hook
 *
 * Provides list view data and actions for drill patterns.
 * Loads data on mount and exposes pagination controls.
 *
 * @module features/pages/drill-pattern/hooks
 */

import { useEffect } from "react";
import { useDrillPatternStore } from "../store/drill-pattern-store";

export function useDrillPatternList() {
	const {
		patterns,
		isLoading,
		error,
		pagination,
		programFilter,
		loadPatterns,
		loadPage,
	} = useDrillPatternStore();

	// Load patterns on mount
	useEffect(() => {
		loadPatterns(1, 20);
	}, [loadPatterns]);

	return {
		patterns,
		isLoading,
		error,
		pagination,
		programFilter,
		loadPage,
	};
}
