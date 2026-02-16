/**
 * Store Loaders
 *
 * Data loading logic for the store.
 * Handles fetching data from service layer and updating store state.
 *
 * @module drill-hole-data/store
 */

import { SectionKey } from "../types/data-contracts";
import type { StoreApi } from "zustand";
import { createAllSections } from "./section-factory";
import { loadDrillHoleData } from "../services/drill-hole-data-service";
import { mapDrillHoleAggregateToStore } from "./section-mappers";

/**
 * Load drill hole data into store
 *
 * @param set - Zustand set function
 * @param get - Zustand get function
 * @param drillPlanId - Drill plan ID to load
 * @param forceRefresh - Skip cache and fetch from API
 */
export async function loadDrillHole(
	set: any,
	get: any,
	drillPlanId: string,
	forceRefresh: boolean = false,
): Promise<void> {
	console.log(`[StoreLoaders] 📂 Loading drill hole:`, {
		drillPlanId,
		forceRefresh,
		timestamp: new Date().toISOString(),
	});
	set({ isLoading: true, error: null });


	// ================================================================
	// PRIORITY 2: Clear the ENTIRE store before loading new data
	// ================================================================
	set((state: any) => {
		state.isLoading = true;
		state.isLoaded = false;
		state.error = null;
		state.drillPlanId = drillPlanId;

		// Clear core data
		state.vwCollar = null;
		state.vwDrillPlan = null;
		state.collarRowStatus = 0;

		// Clear single-object sections
		const singleSections = ['rigSetup', 'collarCoordinateSurveyLog', 'dispatch'] as const;
		for (const key of singleSections) {
			if (state.sections[key]) {
				state.sections[key].data = null;
				state.sections[key].originalData = null;
				state.sections[key].isDirty = false;
				if ('isFirstUse' in state.sections[key]) {
					state.sections[key].isFirstUse = false;
				}
			}
		}

		// Clear array sections
		const arraySections = [
			'collarCoordinateSurveyLog',
			'cycloneCleaningLog', 'drillMethodLog',
			'geologyCombinedLog', 'allSamples', 'shearLog', 'structureLog',
			'coreRecoveryRunLog', 'fractureCountLog', 'magSusLog',
			'metaDataLog', 'rockMechanicLog', 'rockQualityDesignationLog',
			'specificGravityPtLog', 'survey',
		] as const;
		for (const key of arraySections) {
			if (state.sections[key]) {
				state.sections[key].data = [];
				state.sections[key].originalData = [];
				if (state.sections[key].rowMetadata) state.sections[key].rowMetadata = {};
				if (state.sections[key].rowVersions) state.sections[key].rowVersions = {};
				state.sections[key].isDirty = false;
			}
		}

		// Clear survey slice state
		state.selectedSurveyId = "current";
		state.collisions = {};

		// Close any open drawer
		state.isDrawerOpen = false;
		state.selectedRow = null;
		state.selectedSection = null;

		console.log(`[StoreLoaders] 🧹 Entire store cleared for new drill hole`);
	});

	try {
		// Fetch data from service
		console.log(`[StoreLoaders] 🔄 Calling loadDrillHoleData service...`);
		const aggregate = await loadDrillHoleData(drillPlanId, forceRefresh);

		console.log(`[StoreLoaders] ✅ Data loaded successfully:`, {
			drillPlanId,
			aggregateKeys: Object.keys(aggregate),
			sections: Object.keys(aggregate).filter(k =>
				!['drillPlanId', 'loadedAt', 'modifiedAt', 'staleSections', 'sectionVersions', 'rowVersions'].includes(k)
			),
		});

		// Map API data to store format
		console.log(`[StoreLoaders] 🗺️ Mapping aggregate to store format...`);
		const mappedSections = mapDrillHoleAggregateToStore(aggregate);

		console.log(`[StoreLoaders] 🗺️ Mapping complete:`, {
			hasRigSetup: !!mappedSections.rigSetup,
			hasCollarCoordinateSurveyLog: !!mappedSections.collarCoordinateSurveyLog,
			hasGeologyCombinedLog: !!mappedSections.geologyCombinedLog,
			hasSurvey: !!mappedSections.survey,
			surveyCount: mappedSections.survey?.length ?? 0,
			hasAllSamples: !!mappedSections.allSamples,
			hasVwCollar: !!mappedSections.vwCollar,
			hasVwDrillPlan: !!mappedSections.vwDrillPlan,
		});

		// Update store state
		console.log(`[StoreLoaders] 📝 Updating store state...`);
		set((state: any) => {
			// Update single-object sections
				// If rigSetup doesn't exist, leave it null (no default creation)
				if (mappedSections.rigSetup) {
					console.log(`[StoreLoaders] 📝 Setting rigSetup data (from API)`);
					state.sections.rigSetup.data = mappedSections.rigSetup;
					state.sections.rigSetup.originalData = mappedSections.rigSetup;
					state.sections.rigSetup.isDirty = false;
				} else {
					console.log(`[StoreLoaders] 📝 No rigSetup exists - leaving as null`);
					state.sections.rigSetup.data = null;
					state.sections.rigSetup.originalData = null;
					state.sections.rigSetup.isDirty = false;
				}

			// If collarCoordinateSurveyLog doesn't exist, create default
			if (mappedSections.collarCoordinateSurveyLog) {
				console.log(`[StoreLoaders] 📝 Setting collarCoordinateSurveyLog data (from API)`);
				state.sections.collarCoordinateSurveyLog.data = mappedSections.collarCoordinateSurveyLog;
				state.sections.collarCoordinateSurveyLog.originalData = mappedSections.collarCoordinateSurveyLog;
				state.sections.collarCoordinateSurveyLog.isDirty = false;
			} else {
				console.log(`[StoreLoaders] 📝 No collarCoordinateSurveyLog exists — leaving section with null data`);
				state.sections.collarCoordinateSurveyLog.data = null;
				state.sections.collarCoordinateSurveyLog.originalData = null;
				state.sections.collarCoordinateSurveyLog.isDirty = false;
			}

			// Update array sections — set data, originalData, rowMetadata, rowVersions for each
			const arraySections = [
				'collarCoordinateSurveyLog',
				'cycloneCleaningLog', 'drillMethodLog',
				'geologyCombinedLog', 'allSamples', 'shearLog', 'structureLog',
				'coreRecoveryRunLog', 'fractureCountLog', 'magSusLog',
				'metaDataLog', 'rockMechanicLog', 'rockQualityDesignationLog', 'specificGravityPtLog',
			] as const;

			for (const key of arraySections) {
				const mapped = (mappedSections as any)[key];
				if (mapped && state.sections[key]) {
					console.log(`[StoreLoaders] 📝 Setting ${key} data:`, {
						rowCount: mapped.data.length,
						metadataCount: Object.keys(mapped.metadata).length,
						versionCount: Object.keys(mapped.versions).length,
					});
					state.sections[key].data = mapped.data;
					state.sections[key].originalData = mapped.data;
					state.sections[key].rowMetadata = mapped.metadata;
					state.sections[key].rowVersions = mapped.versions;
					state.sections[key].isDirty = false;
				}
			}

			// Update survey section (Survey[] with nested surveyLogs)
			if (mappedSections.survey) {
				console.log(`[StoreLoaders] 📝 Setting survey data:`, {
					surveyCount: mappedSections.survey.length,
					totalLogs: mappedSections.survey.reduce((sum: number, s: any) => sum + (s.surveyLogs?.length ?? 0), 0),
				});
				state.sections.survey.data = mappedSections.survey;
				state.sections.survey.originalData = mappedSections.survey;
				state.sections.survey.isDirty = false;

				// 🔍 DIAGNOSTIC: Survey store checkpoint
				console.log(`🔍 [SURVEYLOG TRACE] store-loaders — after setting survey section:`, {
					surveyCount: state.sections.survey.data?.length ?? 0,
					logsPerSurvey: (state.sections.survey.data || []).map((s: any) => ({
						id: s.SurveyId,
						name: s.SurveyNm,
						logCount: s.surveyLogs?.length ?? 0,
					})),
				});
			} else {
				console.warn(`🔍 [SURVEYLOG TRACE] store-loaders — mappedSections.survey is FALSY:`, {
					value: mappedSections.survey,
					type: typeof mappedSections.survey,
				});
			}

			// Update dispatch section (single-object, like rigSetup/collarCoordinateSurveyLog)
			if (mappedSections.dispatch && state.sections.dispatch) {
				console.log(`[StoreLoaders] 📝 Setting dispatch data (from API)`);
				state.sections.dispatch.data = mappedSections.dispatch;
				state.sections.dispatch.originalData = mappedSections.dispatch;
				state.sections.dispatch.isDirty = false;
			}

			// Update core data
			console.log(`[StoreLoaders] 📝 Setting core data (vwCollar, vwDrillPlan)`);
			console.log(`[StoreLoaders] 📝 vwCollar from mappedSections:`, {
				hasData: !!mappedSections.vwCollar,
				collarId: mappedSections.vwCollar?.CollarId,
				fullData: JSON.stringify(mappedSections.vwCollar, null, 2),
			});
			console.log(`[StoreLoaders] 📝 vwDrillPlan from mappedSections:`, {
				hasData: !!mappedSections.vwDrillPlan,
				drillPlanId: mappedSections.vwDrillPlan?.vwDrillPlanId,
			});
			state.vwCollar = mappedSections.vwCollar;
			state.vwDrillPlan = mappedSections.vwDrillPlan;
			state.collarRowStatus = mappedSections.vwCollar?.RowStatus?.Code || 0;

			// Verify state was set
			console.log(`[StoreLoaders] ✅ State after setting core data:`, {
				hasVwCollar: !!state.vwCollar,
				vwCollarId: state.vwCollar?.CollarId,
				hasVwDrillPlan: !!state.vwDrillPlan,
			});

			// Update state flags
			console.log(`[StoreLoaders] 📝 Setting state flags (isLoaded, isLoading, error)`);
			state.drillPlanId = drillPlanId;
			state.isLoaded = true;
			state.isLoading = false;
			state.error = null;
			state.loadedAt = mappedSections.loadedAt;
			state.modifiedAt = mappedSections.modifiedAt;
		});

		console.log(`[StoreLoaders] ✅ Store updated successfully:`, {
			drillPlanId,
			isLoaded: true,
			isLoading: false,
		});
	} catch (error) {
		console.error(`[StoreLoaders] ❌ Failed to load drill hole:`, {
			drillPlanId,
			error,
		});

		set({
			isLoading: false,
			isLoaded: false,
			error: error instanceof Error ? error.message : "Failed to load drill hole data",
		});

		throw error;
	}
}

/**
 * Unload drill hole data from store
 *
 * Resets store to initial state.
 *
 * @param set - Zustand set function
 */
export function unloadDrillHole(set: any): void {
	console.log(`[StoreLoaders] 🔄 Unloading drill hole data (full reset including sections)`);

	set({
		// Identity & loading state
		drillPlanId: null,
		isLoaded: false,
		isLoading: false,
		error: null,
		loadedAt: null,
		modifiedAt: null,

		// Core data
		vwCollar: null,
		vwDrillPlan: null,
		collarRowStatus: 0,

		// UI state
		activeTab: "Drilling",
		activeLens: {
			Drilling: "RigSheet",
			Geology: "Litho",
			Geotech: "CoreRecoveryRun",
			Sampling: "Sample",
		},
		tabInitialized: {
			Drilling: true,
			Geology: false,
			Geotech: false,
			Sampling: false,
			QAQC: false,
			SignOff: false,
			Summary: false,
		},

		// Drawer state
		isDrawerOpen: false,
		selectedRow: null,
		selectedSection: null,
		drawerMode: "edit",

		// CRITICAL: Reset ALL section data to prevent cross-contamination
		// between drill holes. Without this, data from hole X persists
		// when navigating to hole Y.
		sections: createAllSections(),

		// Survey slice state
		selectedSurveyId: "current",
		collisions: {},
	});

	console.log(`[StoreLoaders] ✅ Store fully reset (sections cleared)`);
}

/**
 * Refresh drill hole data
 *
 * Forces a refresh from the API, bypassing cache.
 *
 * @param set - Zustand set function
 * @param get - Zustand get function
 */
export async function refreshDrillHole(set: any, get: any): Promise<void> {
	const drillPlanId = get().drillPlanId;

	if (!drillPlanId) {
		console.warn(`[StoreLoaders] ⚠️ Cannot refresh - no drill plan loaded`);
		return;
	}

	console.log(`[StoreLoaders] 🔄 Refreshing drill hole:`, drillPlanId);

	await loadDrillHole(set, get, drillPlanId, true); // forceRefresh = true
}


/**
 * Refresh a single section while preserving unsaved state in other sections.
 */
export async function refreshSection(set: any, get: any, sectionKey: SectionKey): Promise<void> {
	const drillPlanId = get().drillPlanId;

	if (!drillPlanId) {
		console.warn(`[StoreLoaders] ⚠️ Cannot refresh section - no drill plan loaded`, { sectionKey });
		return;
	}

	console.log(`[StoreLoaders] 🔄 Refreshing section`, { sectionKey, drillPlanId });

	const previousSections = get().sections;
	const preservedBySection = Object.entries(previousSections).reduce((acc: any, [key, section]: [string, any]) => {
		acc[key] = {
			data: section.data,
			originalData: section.originalData,
			rowMetadata: section.rowMetadata,
			rowVersions: section.rowVersions,
			isDirty: section.isDirty,
		};
		return acc;
	}, {});

	await loadDrillHole(set, get, drillPlanId, true);

	set((state: any) => {
		Object.entries(preservedBySection).forEach(([key, preserved]: [string, any]) => {
			if (key !== sectionKey) {
				state.sections[key].data = preserved.data;
				state.sections[key].originalData = preserved.originalData;
				state.sections[key].rowMetadata = preserved.rowMetadata;
				state.sections[key].rowVersions = preserved.rowVersions;
				state.sections[key].isDirty = preserved.isDirty;
			}
		});
	});

	console.log(`[StoreLoaders] ✅ Section refresh complete`, { sectionKey });
}
