/**
 * useDrillPlanList Hook
 *
 * Provides list view data and actions for drill plans.
 * Uses the drill-plan store which routes through dataLayer.
 *
 * @module features/pages/drill-plan/hooks
 */

import { useEffect } from "react";
import { useDrillPlanStore } from "../store/drill-plan-store";

export function useDrillPlanList() {
	const {
		plans,
		isLoading,
		error,
		pagination,
		activeFilter,
		loadPlans,
		loadPage,
		getFilteredPlans,
	} = useDrillPlanStore();

	// Load plans on mount
	useEffect(() => {
		loadPlans(1, 100);
	}, [loadPlans]);

	return {
		plans: getFilteredPlans(),
		rawPlans: plans,
		isLoading,
		error,
		pagination,
		activeFilter,
		loadPage,
	};
}
