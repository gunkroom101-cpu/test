/**
 * useLookups Hook
 *
 * Provides access to all lookup and classification tables.
 * Loads data once from Dexie on mount — no LiveQuery needed since
 * lookup tables are static reference data synced at startup.
 *
 * Usage:
 * const { HoleStatus, Organization, DrillType } = useLookups();
 * // All are LookupOption[] arrays ready for dropdowns
 *
 * const drillCompanies = useLookups().getCompanies("DRILLING");
 * // Filtered lookups — plain functions, NOT hooks
 */

import {
	getFilteredLookupOptions,
	getLookupOptions,
	getRawLookupRecords,
} from "../services/lookupService";
import { useEffect, useState } from "react";

import type { LookupOption } from "../types/lookupTypes";

// ============================================================================
// Types
// ============================================================================

interface LookupState {
	HoleStatus: LookupOption[];
	HoleType: LookupOption[];
	HolePurpose: LookupOption[];
	HolePurposeDetail: LookupOption[];
	DrillType: LookupOption[];
	DrillSize: LookupOption[];
	RigType: LookupOption[];
	Lithology: LookupOption[];
	Weathering: LookupOption[];
	AltCode: LookupOption[];
	AltInt: LookupOption[];
	AltStyle: LookupOption[];
	MinCode: LookupOption[];
	MinInt: LookupOption[];
	MinStyle: LookupOption[];
	Grid: LookupOption[];
	SurveyReliability: LookupOption[];
	DownHoleSurveyMethod: LookupOption[];
	SurveyMethod: LookupOption[];
	SampleType: LookupOption[];
	SampleMethod: LookupOption[];
	SampleCondition: LookupOption[];
	SampleClassification: LookupOption[];
	RowStatus: LookupOption[];
	ApprovalStatus: LookupOption[];
	Company: LookupOption[];
	Person: LookupOption[];
	Units: LookupOption[];
	Instrument: LookupOption[];
	Machinery: LookupOption[];
	Organization: LookupOption[];
	Project: LookupOption[];
	Target: LookupOption[];
	SubTarget: LookupOption[];
	Phase: LookupOption[];
	Prospect: LookupOption[];
	Tenement: LookupOption[];
	Zone: LookupOption[];
	Pit: LookupOption[];
	Section: LookupOption[];
	Casing: LookupOption[];
	CasingClass: LookupOption[];
	CasingSize: LookupOption[];
}

const EMPTY_STATE: LookupState = {
	HoleStatus: [],
	HoleType: [],
	HolePurpose: [],
	HolePurposeDetail: [],
	DrillType: [],
	DrillSize: [],
	RigType: [],
	Lithology: [],
	Weathering: [],
	AltCode: [],
	AltInt: [],
	AltStyle: [],
	MinCode: [],
	MinInt: [],
	MinStyle: [],
	Grid: [],
	SurveyReliability: [],
	DownHoleSurveyMethod: [],
	SurveyMethod: [],
	SampleType: [],
	SampleMethod: [],
	SampleCondition: [],
	SampleClassification: [],
	RowStatus: [],
	ApprovalStatus: [],
	Company: [],
	Person: [],
	Units: [],
	Instrument: [],
	Machinery: [],
	Organization: [],
	Project: [],
	Target: [],
	SubTarget: [],
	Phase: [],
	Prospect: [],
	Tenement: [],
	Zone: [],
	Pit: [],
	Section: [],
	Casing: [],
	CasingClass: [],
	CasingSize: [],
};

// ============================================================================
// Singleton cache — shared across all hook instances
// ============================================================================

let _cache: LookupState | null = null;
let _loadPromise: Promise<LookupState> | null = null;

/**
 * Load all lookup tables once from Dexie.
 * Returns cached result on subsequent calls.
 */
async function loadAllLookups(): Promise<LookupState> {
	if (_cache) return _cache;
	if (_loadPromise) return _loadPromise;

	_loadPromise = (async () => {
		const [
			HoleStatus,
			HoleType,
			HolePurpose,
			HolePurposeDetail,
			DrillType,
			DrillSize,
			RigType,
			Lithology,
			Weathering,
			AltCode,
			AltInt,
			AltStyle,
			MinCode,
			MinInt,
			MinStyle,
			Grid,
			SurveyReliability,
			DownHoleSurveyMethod,
			SurveyMethod,
			SampleType,
			SampleMethod,
			SampleCondition,
			SampleClassification,
			RowStatus,
			ApprovalStatus,
			Company,
			Person,
			Units,
			Instrument,
			Machinery,
			Organization,
			Project,
			Target,
			SubTarget,
			Phase,
			Prospect,
			Tenement,
			Zone,
			Pit,
			Section,
			Casing,
			CasingClass,
			CasingSize,
		] = await Promise.all([
			getLookupOptions("Lookup_HoleStatus"),
			getLookupOptions("Lookup_HoleType"),
			getLookupOptions("Lookup_HolePurpose"),
			getLookupOptions("Lookup_HolePurposeDetail"),
			getLookupOptions("Lookup_DrillType"),
			getLookupOptions("Lookup_DrillSize"),
			getLookupOptions("Lookup_RigType"),
			getLookupOptions("Lookup_Lithology"),
			getLookupOptions("Lookup_Weathering"),
			getLookupOptions("Lookup_AltCode"),
			getLookupOptions("Lookup_AltInt"),
			getLookupOptions("Lookup_AltStyle"),
			getLookupOptions("Lookup_MinCode"),
			getLookupOptions("Lookup_MinInt"),
			getLookupOptions("Lookup_MinStyle"),
			getLookupOptions("Lookup_Grid"),
			getLookupOptions("Lookup_SurveyReliability"),
			getLookupOptions("Lookup_DownHoleSurveyMethod"),
			getLookupOptions("Lookup_SurveyMethod"),
			getLookupOptions("Lookup_SampleType"),
			getLookupOptions("Lookup_SampleMethod"),
			getLookupOptions("Lookup_SampleCondition"),
			getLookupOptions("Lookup_SampleClassification"),
			getLookupOptions("Lookup_RowStatus"),
			getLookupOptions("Lookup_ApprovalStatus"),
			getLookupOptions("Lookup_Company"),
			getLookupOptions("Lookup_Person"),
			getLookupOptions("Lookup_Units"),
			getLookupOptions("Lookup_Instrument"),
			getLookupOptions("Lookup_Machinery"),
			getLookupOptions("Classification_Organization"),
			getLookupOptions("Classification_Project"),
			getLookupOptions("Classification_Target"),
			getLookupOptions("Classification_SubTarget"),
			getLookupOptions("Classification_Phase"),
			getLookupOptions("Classification_Prospect"),
			getLookupOptions("Classification_Tenement"),
			getLookupOptions("Classification_Zone"),
			getLookupOptions("Classification_Pit"),
			getLookupOptions("Classification_Section"),
			getLookupOptions("Lookup_Casing"),
			getLookupOptions("Lookup_CasingClass"),
			getLookupOptions("Lookup_CasingSize"),
		]);

		const state: LookupState = {
			HoleStatus,
			HoleType,
			HolePurpose,
			HolePurposeDetail,
			DrillType,
			DrillSize,
			RigType,
			Lithology,
			Weathering,
			AltCode,
			AltInt,
			AltStyle,
			MinCode,
			MinInt,
			MinStyle,
			Grid,
			SurveyReliability,
			DownHoleSurveyMethod,
			SurveyMethod,
			SampleType,
			SampleMethod,
			SampleCondition,
			SampleClassification,
			RowStatus,
			ApprovalStatus,
			Company,
			Person,
			Units,
			Instrument,
			Machinery,
			Organization,
			Project,
			Target,
			SubTarget,
			Phase,
			Prospect,
			Tenement,
			Zone,
			Pit,
			Section,
			Casing,
			CasingClass,
			CasingSize,
		};

		_cache = state;
		_loadPromise = null;
		console.log("[USE-LOOKUPS] ✅ All lookup tables loaded");
		return state;
	})();

	return _loadPromise;
}



// ============================================================================
// Filtered lookup helpers — plain functions, NOT hooks
// ============================================================================

/**
 * Filter Company options by CompanyType.
 * Uses the `extra.CompanyType` field stored on each LookupOption.
 */
function filterCompanies(allCompanies: LookupOption[], companyType?: string): LookupOption[] {
	if (!companyType) return allCompanies;
	return allCompanies.filter(c => c.extra?.CompanyType === companyType);
}

/**
 * Filter Machinery options by Company code.
 * Uses the `extra.Company` field stored on each LookupOption.
 */
function filterMachinery(allMachinery: LookupOption[], company?: string): LookupOption[] {
	if (!company) return allMachinery;
	return allMachinery.filter(m => m.extra?.Company === company);
}

/**
 * Filter SubTarget options by Target.
 */
function filterSubTargets(allSubTargets: LookupOption[], target?: string): LookupOption[] {
	if (!target) return allSubTargets;
	return allSubTargets.filter(st => st.extra?.Target === target);
}

/**
 * Filter Prospect options by Project.
 */
function filterProspects(allProspects: LookupOption[], project?: string): LookupOption[] {
	if (!project) return allProspects;
	return allProspects.filter(p => p.extra?.Project === project);
}

/**
 * Filter HolePurposeDetail options by HolePurpose.
 */
function filterHolePurposeDetails(allDetails: LookupOption[], holePurpose?: string): LookupOption[] {
	if (!holePurpose) return allDetails;
	return allDetails.filter(d => d.extra?.HolePurpose === holePurpose);
}

// ============================================================================
// Main hook
// ============================================================================

/**
 * Main lookup hook — provides access to all lookup tables.
 * Loads once from Dexie on mount. No LiveQuery — lookups are static reference data.
 *
 * Filtered functions (getCompanies, getMachinery, etc.) are plain functions
 * that filter in-memory data. They are NOT hooks and can be called anywhere.
 */
export function useLookups() {
	const [state, setState] = useState<LookupState>(() => _cache || EMPTY_STATE);

	useEffect(() => {
		let cancelled = false;

		loadAllLookups().then((loaded) => {
			if (!cancelled) {
				setState(loaded);
			}
		});

		return () => { cancelled = true; };
	}, []);



	// Filtered lookups for hierarchical dropdowns
	const getCompanies = (companyType?: string) => {
		const companies =
			companyType
				? getFilteredLookupOptions("Lookup_Company", "CompanyType", companyType)
				: getLookupOptions("Lookup_Company");


		return companies || [];
	};

	const getMachinery = (company?: string) => {
		const machinery =
			company
				? getFilteredLookupOptions("Lookup_Machinery", "Company", company)
				: getLookupOptions("Lookup_Machinery");


		return machinery || [];
	};

	const getSubTargets = (target?: string) => {
		const subTargets =
			target
				? getFilteredLookupOptions("Classification_SubTarget", "Target", target)
				: getLookupOptions("Classification_SubTarget");

		return subTargets || [];
	};

	const getProspects = (project?: string) => {
		const prospects =
			project
				? getFilteredLookupOptions("Classification_Prospect", "Project", project)
				: getLookupOptions("Classification_Prospect");


		return prospects || [];
	};

	const getHolePurposeDetails = (holePurpose?: string) => {
		const details =
			holePurpose
				? getFilteredLookupOptions("Lookup_HolePurposeDetail", "HolePurpose", holePurpose)
				: getLookupOptions("Lookup_HolePurposeDetail");


		return details || [];
	};

	return {
		// Standard lookups
		OrientationTools: [] as LookupOption[],
		HoleStatus: state.HoleStatus,
		HoleType: state.HoleType,
		HolePurpose: state.HolePurpose,
		HolePurposeDetail: state.HolePurposeDetail,
		DrillType: state.DrillType,
		DrillSize: state.DrillSize,
		RigType: state.RigType,
		Lithology: state.Lithology,
		Weathering: state.Weathering,
		AltCode: state.AltCode,
		AltInt: state.AltInt,
		AltStyle: state.AltStyle,
		MinCode: state.MinCode,
		MinInt: state.MinInt,
		MinStyle: state.MinStyle,
		Grid: state.Grid,
		SurveyReliability: state.SurveyReliability,
		DownHoleSurveyMethod: state.DownHoleSurveyMethod,
		SurveyMethod: state.SurveyMethod,
		SampleType: state.SampleType,
		SampleMethod: state.SampleMethod,
		SampleCondition: state.SampleCondition,
		SampleClassification: state.SampleClassification,
		RowStatus: state.RowStatus,
		ApprovalStatus: state.ApprovalStatus,

		// Special pattern lookups
		Company: state.Company,
		Person: state.Person,
		Units: state.Units,
		Instrument: state.Instrument,
		Machinery: state.Machinery,

		// Classification lookups
		Organization: state.Organization,
		Project: state.Project,
		Target: state.Target,
		SubTarget: state.SubTarget,
		Phase: state.Phase,
		Prospect: state.Prospect,
		Tenement: state.Tenement,
		Zone: state.Zone,
		Pit: state.Pit,
		Section: state.Section,

		// Casing lookups (for MetaDataLog)
		Casing: state.Casing,
		CasingClass: state.CasingClass,
		CasingSize: state.CasingSize,

		// Filtered lookups — plain functions, NOT hooks
		getCompanies: (companyType?: string) => filterCompanies(state.Company, companyType),
		getMachinery: (company?: string) => filterMachinery(state.Machinery, company),
		getSubTargets: (target?: string) => filterSubTargets(state.SubTarget, target),
		getProspects: (project?: string) => filterProspects(state.Prospect, project),
		getHolePurposeDetails: (holePurpose?: string) => filterHolePurposeDetails(state.HolePurposeDetail, holePurpose),
	};
}

// ============================================================================
// Single-table hooks (kept for backward compatibility)
// ============================================================================

/**
 * Hook to access a single lookup table by name.
 * Loads once from Dexie — no LiveQuery.
 *
 * @param tableName - Name of the lookup table
 * @returns Array of LookupOption objects
 */
export function useLookup(tableName: string): LookupOption[] {
	const [options, setOptions] = useState<LookupOption[]>([]);

	useEffect(() => {
		let cancelled = false;
		getLookupOptions(tableName).then((result) => {
			if (!cancelled) setOptions(result);
		});
		return () => { cancelled = true; };
	}, [tableName]);

	return options;
}

/**
 * Hook to access filtered lookup options.
 * Loads once from Dexie — no LiveQuery.
 *
 * @param tableName - Name of the lookup table
 * @param filterField - Field to filter by
 * @param filterValue - Value to match
 * @returns Array of filtered LookupOption objects
 */
export function useFilteredLookup(
	tableName: string,
	filterField: string,
	filterValue: any,
): LookupOption[] {
	const [options, setOptions] = useState<LookupOption[]>([]);

	useEffect(() => {
		let cancelled = false;
		const loadFn = filterValue != null
			? getFilteredLookupOptions(tableName, filterField, filterValue)
			: getLookupOptions(tableName);

		loadFn.then((result) => {
			if (!cancelled) setOptions(result);
		});
		return () => { cancelled = true; };
	}, [tableName, filterField, filterValue]);

	return options;
}

/**
 * Hook to access raw SurveyMethod records from Dexie.
 * Returns full records with Priority, RLPriority, Type fields.
 * Used by recalculateCollarCoordinate algorithm.
 *
 * @returns Array of raw SurveyMethod records (Code, Description, Priority, RLPriority, Type, etc.)
 */
export function useSurveyMethodRecords(): any[] {
	const [records, setRecords] = useState<any[]>([]);

	useEffect(() => {
		let cancelled = false;
		getRawLookupRecords("Lookup_SurveyMethod").then((result) => {
			if (!cancelled) setRecords(result);
		});
		return () => { cancelled = true; };
	}, []);

	return records;
}

console.log("[USE-LOOKUPS] ⚛️ useLookups hook loaded");
