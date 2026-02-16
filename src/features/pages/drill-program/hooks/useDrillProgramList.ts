/**
 * useDrillProgramList Hook
 *
 * Provides list view data and actions for drill programs.
 * Loads data on mount and exposes pagination controls.
 *
 * @module features/pages/drill-program/hooks
 */

import { useEffect } from "react";
import { useDrillProgramStore } from "../store/drill-program-store";

export function useDrillProgramList() {
	const {
		programs,
		isLoading,
		error,
		pagination,
		loadPrograms,
		loadPage,
	} = useDrillProgramStore();

	// Load programs on mount
	useEffect(() => {
		loadPrograms(1, 20);
	}, [loadPrograms]);

	return {
		programs,
		isLoading,
		error,
		pagination,
		loadPage,
	};
}
