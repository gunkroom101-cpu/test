/**
 * Drill Plan Lookup Cache
 *
 * Provides lookup options for Drill Plan forms using useLookups hook.
 *
 * Migrated from Migrate/src/pages/drill-plan/lookups/drill-plan-lookups.ts
 * - Replaced LookupResolver → useLookups hook
 * - Returns reactive data from existing data layer
 *
 * @module features/pages/drill-plan/lookups
 */

import { useLookups } from "../../../../data-access/hooks/useLookups";

export interface DrillPlanLookups {
	organizations: Array<{ value: string; label: string }>;
	projects: Array<{ value: string; label: string }>;
	prospects: Array<{ value: string; label: string }>;
	targets: Array<{ value: string; label: string }>;
	subTargets: Array<{ value: string; label: string }>;
	pits: Array<{ value: string; label: string }>;
	phases: Array<{ value: string; label: string }>;
	zones: Array<{ value: string; label: string }>;
	tenements: Array<{ value: string; label: string }>;
	holeTypes: Array<{ value: string; label: string }>;
	holeStatus: Array<{ value: string; label: string }>;
	holePurposes: Array<{ value: string; label: string }>;
	holePurposeDetails: Array<{ value: string; label: string }>;
	drillTypes: Array<{ value: string; label: string }>;
	grids: Array<{ value: string; label: string }>;
	persons: Array<{ value: string; label: string }>;
}

/**
 * React hook for drill plan lookups using existing useLookups
 * Returns reactive data that updates when lookup tables change
 */
export function useDrillPlanLookups(): DrillPlanLookups {
	const {
		Organization,
		Project,
		Prospect,
		Target,
		SubTarget,
		Pit,
		Phase,
		Zone,
		Tenement,
		HoleType,
		HoleStatus,
		HolePurpose,
		HolePurposeDetail,
		DrillType,
		Grid,
		Person,
	} = useLookups();

	return {
		organizations: Organization || [],
		projects: Project || [],
		prospects: Prospect || [],
		targets: Target || [],
		subTargets: SubTarget || [],
		pits: Pit || [],
		phases: Phase || [],
		zones: Zone || [],
		tenements: Tenement || [],
		holeTypes: HoleType || [],
		holeStatus: HoleStatus || [],
		holePurposes: HolePurpose || [],
		holePurposeDetails: HolePurposeDetail || [],
		drillTypes: DrillType || [],
		grids: Grid || [],
		persons: Person || [],
	};
}
