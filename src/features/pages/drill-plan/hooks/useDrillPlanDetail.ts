/**
 * useDrillPlanDetail Hook
 *
 * Provides detail view data for a single drill plan.
 * Uses the drill-plan store which routes through dataLayer.
 *
 * @module features/pages/drill-plan/hooks
 */

import { useCallback, useEffect } from "react";
import { useDrillPlanStore } from "../store/drill-plan-store";

export function useDrillPlanDetail(planId: string | undefined) {
	const {
		currentPlan,
		isLoading,
		isSaving,
		error,
		loadPlanById,
		updatePlan,
		deletePlan,
	} = useDrillPlanStore();

	useEffect(() => {
		if (planId) {
			loadPlanById(planId);
		}
	}, [planId, loadPlanById]);

	const refresh = useCallback(() => {
		if (planId) loadPlanById(planId);
	}, [planId, loadPlanById]);

	return {
		plan: currentPlan,
		isLoading,
		isSaving,
		error,
		updatePlan,
		deletePlan,
		refresh,
	};
}
