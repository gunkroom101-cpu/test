/**
 * useRigSetupLookups Hook
 *
 * Provides lookup data for the Rig Setup Sheet form.
 * Uses useLookups() which loads from Dexie once on mount (no LiveQuery).
 *
 * Filtered functions (getCompanies, getMachinery) are plain functions —
 * safe to call anywhere including inside useMemo.
 */

import { useMemo } from "react";

import { RigSetupLookups } from "../types/rigsheet-types";
import { useLookups } from "#src/data-access/hooks/useLookups.js";

/**
 * Get all lookup options needed for the Rig Sheet form
 *
 * @returns {RigSetupLookups} Lookup data and loading state
 */
export function useRigSetupLookups(): RigSetupLookups {
	const allLookups = useLookups();

	// getCompanies and getMachinery are plain filter functions — safe in useMemo
	return useMemo(() => {
		const person = allLookups.Person;
		const drillCompanies = allLookups.getCompanies("DRILLING");
		const machinery = allLookups.getMachinery("DRILLING");

		const isLoading
			= person.length === 0
			&& drillCompanies.length === 0
			&& machinery.length === 0;

		return {
			person,
			drillCompanies,
			machinery,
			isLoading,
		};
	}, [allLookups]);
}

/**
 * Get filtered machinery options based on drilling contractor
 *
 * @param {string | undefined} drillingContractor - Company code to filter by
 * @returns {Array<{value: string, label: string}>} Filtered machinery options
 */
export function useFilteredMachinery(drillingContractor: string | undefined) {
	const allLookups = useLookups();

	// getMachinery is a plain filter function — safe in useMemo
	return useMemo(() => {
		if (!drillingContractor) {
			return allLookups.Machinery;
		}
		return allLookups.getMachinery(drillingContractor);
	}, [drillingContractor, allLookups]);
}
