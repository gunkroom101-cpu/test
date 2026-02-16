/**
 * useDrillProgramDetail Hook
 *
 * Provides detail view data for a single drill program.
 * Loads by ID and exposes update/delete actions.
 *
 * @module features/pages/drill-program/hooks
 */

import { useEffect } from "react";
import { useDrillProgramStore } from "../store/drill-program-store";

export function useDrillProgramDetail(programId: string | undefined) {
	const {
		selectedProgram,
		isLoading,
		isSaving,
		error,
		loadProgramById,
		updateProgram,
		deleteProgram,
	} = useDrillProgramStore();

	useEffect(() => {
		if (programId) {
			loadProgramById(programId);
		}
	}, [programId, loadProgramById]);

	return {
		program: selectedProgram,
		isLoading,
		isSaving,
		error,
		updateProgram,
		deleteProgram,
	};
}
