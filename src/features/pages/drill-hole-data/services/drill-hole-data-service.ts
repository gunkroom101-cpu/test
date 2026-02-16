/**
 * Drill-Hole-Data Service
 *
 * Service layer for drill-hole-data module data operations.
 * Implements offline-first pattern with Dexie → API sync.
 *
 * CRITICAL REQUIREMENTS:
 * - Use VwCollar, VwDrillPlan, AllSamples (NOT base tables)
 * - HoleId = DrillPlanId = CollarId (all equivalent)
 * - This service does NOT create collars/plans
 * - Offline-first: Dexie cache → API fallback → Update cache
 *
 * FLOW:
 * 1. Check Dexie cache first (unless forceRefresh)
 * 2. If cache miss or stale, fetch from API
 * 3. Update cache with API response
 * 4. Return data to store
 * 5. Queue writes for background sync
 *
 * @module drill-hole-data/services
 */

import { ActionResult, AllSamples, CollarCoordinateSurveyLog, CoreRecoveryRunLog, CycloneCleaning, CycloneCleaningLog, DrillHoleDataAggregate, DrillMethod, DrillMethodLog, DrillPlanStatusHistory, FractureCountLog, GeologyCombinedLog, LabDispatch, MagSusLog, MetaDataLog, RigSetup, RockMechanicLog, RockQualityDesignationLog, RowVersionMap, SectionKey, ShearLog, SpecificGravityPtLog, StructureLog, Survey, SurveyLog, VwCollar, VwDrillPlan } from "../types/data-contracts";

import { collarService } from "#src/data-access/services/collarService.js";
import dataLayer from "#src/data-access/services/dbService.js";

// import { db } from "#src/lib/db/dexie";
// import { apiClient } from "#src/services/apiClient";
// import type {
// 	DrillHoleDataAggregate,
// 	SectionKey,
// 	RowVersionMap,
// 	ActionResult,
// } from "../types/data-contracts";
// import type {
// 	VwCollar,
// 	VwDrillPlan,
// 	AllSamples,
// 	RigSetup,
// 	CollarCoordinateSurveyLog,
// 	GeologyCombinedLog,
// } from "#src/data-access/api/database/data-contracts.js";

// ============================================================================
// Type Definitions
// ============================================================================

/**
 * API response structure for drill hole data
 * Complete structure with all sections loaded via collarService
 */
interface DrillHoleDataResponse {

	DrillHoleId: string;
	vwCollar: VwCollar | undefined;
	vwDrillPlan: VwDrillPlan | undefined;

	// Setup sections
	rigSetup: RigSetup | null;
	collarCoordinateSurveyLog: CollarCoordinateSurveyLog[];
	cycloneCleaning: CycloneCleaning[];
	cycloneCleaningLog: CycloneCleaningLog[];
	drillMethod: DrillMethod[];
	drillMethodLog: DrillMethodLog[];
	metaDataLog: MetaDataLog[];
	survey: Survey[];
	surveyLog: SurveyLog[];
	// Geology sections
	geologyCombinedLog: GeologyCombinedLog[];
	shearLog: ShearLog[];
	structureLog: StructureLog[];

	// Geotech sections
	coreRecoveryRunLog: CoreRecoveryRunLog[];
	fractureCountLog: FractureCountLog[];
	magSusLog: MagSusLog[];
	rockMechanicLog: RockMechanicLog[];
	rockQualityDesignationLog: RockQualityDesignationLog[];
	specificGravityPtLog: SpecificGravityPtLog[];

	// Sampling sections
	allSamples: AllSamples[];
	labDispatch: LabDispatch[];

	// Planning sections
	drillPlanStatusHistory: DrillPlanStatusHistory[];
}

/**
 * Save result from API
 */
interface SaveResponse {
	success: boolean;
	message: string;
	errors?: string[];
	updatedData?: any;
	rv?: string; // Updated rowversion
}

// ============================================================================
// Core Data Loading
// ============================================================================

/**
 * Load complete drill hole data aggregate
 *
 * SIMPLIFIED: collarService → dbService handles online/offline mode automatically
 * - Online mode: Fetches from API, caches in individual Dexie tables
 * - Offline mode: Queries individual Dexie tables
 *
 * @param drillPlanId - Drill plan ID (same as CollarId, DrillHoleId)
 * @param forceRefresh - Not used (dbService handles caching)
 * @returns Complete drill hole data aggregate
 *
 * @example
 * const data = await loadDrillHoleData("550e8400-e29b-41d4-a716-446655440000");
 */
export async function loadDrillHoleData(
	drillPlanId: string,
	forceRefresh: boolean = false,
): Promise<DrillHoleDataAggregate> {
	console.log(`📂 [DrillHoleData Service] Loading drill hole data:`, {
		drillPlanId,
		forceRefresh,
		timestamp: new Date().toISOString(),
	});

	const startTime = performance.now();

	try {
		// collarService handles online/offline mode automatically
		// dbService caches in individual Dexie tables
		const apiData = await fetchDrillHoleDataFromApi(drillPlanId);

		// Transform to aggregate
		const aggregate = transformApiToAggregate(apiData);

		console.log(`✅ [DrillHoleData Service] Loaded successfully:`, {
			drillPlanId,
			duration: `${(performance.now() - startTime).toFixed(0)}ms`,
			sections: Object.keys(aggregate).filter(k =>
				!['drillPlanId', 'loadedAt', 'modifiedAt', 'staleSections', 'sectionVersions', 'rowVersions'].includes(k)
			),
		});

		return aggregate;
	} catch (error) {
		console.error(`❌ [DrillHoleData Service] Failed to load drill hole data:`, {
			drillPlanId,
			error,
		});
		throw error;
	}
}

/**
 * Fetch drill hole data using collarService
 *
 * REENGINEERED: Now uses collarService for complete data loading
 * - Loads all 18+ sections via dedicated functions
 * - Leverages dbService for offline/online mode handling
 * - Parallel loading with Promise.all for performance
 * - Type-safe with proper TypeScript types
 *
 * @param drillPlanId - Drill plan ID (same as CollarId, HoleId)
 * @returns API response with complete drill hole data
 */
async function fetchDrillHoleDataFromApi(drillPlanId: string): Promise<DrillHoleDataResponse> {
	console.log(`🌐 [DrillHoleData Service] fetchDrillHoleDataFromApi START:`, {
		drillPlanId,
		timestamp: new Date().toISOString(),
	});

	try {
		// CRITICAL: CollarId = DrillPlanId = HoleId (all equivalent)
		const collarId = drillPlanId;

		const startTime = performance.now();

		// Load all sections in parallel using collarService
		console.log(`🔄 [DrillHoleData Service] Calling collarService methods in parallel...`);

		const [
			vwCollar,
			vwDrillPlanArray,
			rigSetupArray,
			collarCoordinateSurveyLogArray,
			cycloneCleaning,
			cycloneCleaningLog,
			drillMethod,
			drillMethodLog,
			metaDataLog,
			survey,
			surveyLog,
			geologyCombinedLog,
			shearLog,
			structureLog,
			coreRecoveryRunLog,
			fractureCountLog,
			magSusLog,
			rockMechanicLog,
			rockQualityDesignationLog,
			specificGravityPtLog,
			labDispatch,
			allSamples,
			drillPlanStatusHistory,
		] = await Promise.all([
			collarService.getCollarByCollarId(collarId),
			collarService.getDrillPlanByCollarId(collarId),
			collarService.getRigSetupByCollarId(collarId),
			collarService.getCollarCoordinateSurveyLogByCollarId(collarId),
			collarService.getCycloneCleaningByCollarId(collarId),
			collarService.getCycloneCleaningLogByCollarId(collarId),
			collarService.getDrillMethodByCollarId(collarId),
			collarService.getDrillMethodLogByCollarId(collarId),
			collarService.getMetaDataLogByCollarId(collarId),
			collarService.getSurveyByCollarId(collarId),
			collarService.getSurveyLogByCollarId(collarId),
			collarService.getGeologyCombinedLogByCollarId(collarId),
			collarService.getShearLogByCollarId(collarId),
			collarService.getStructureLogByCollarId(collarId),
			collarService.getCoreRecoveryRunLogByCollarId(collarId),
			collarService.getFractureCountLogByCollarId(collarId),
			collarService.getMagSusLogByCollarId(collarId),
			collarService.getRockMechanicLogByCollarId(collarId),
			collarService.getRockQualityDesignationLogByCollarId(collarId),
			collarService.getSpecificGravityPtLogByCollarId(collarId),
			collarService.getLabDispatchByCollarId(collarId),
			collarService.getAllSamplesByCollarId(collarId),
			collarService.getDrillPlanStatusHistoryByCollarId(collarId),
		]);

		const duration = performance.now() - startTime;

		// Extract single objects from arrays (RigSetup, CollarCoordinateSurveyLog, VwDrillPlan)
		const rigSetup = rigSetupArray || null;
		const collarCoordinateSurveyLog = collarCoordinateSurveyLogArray[0] || null;
		const vwDrillPlan = vwDrillPlanArray[0] || undefined;

		// 🔍 DIAGNOSTIC: SurveyLog load checkpoint
		console.log(`🔍 [SURVEYLOG TRACE] fetchDrillHoleDataFromApi — after Promise.all:`, {
			collarId,
			surveyCount: survey?.length ?? 0,
			surveyLogCount: surveyLog?.length ?? 0,
			surveyIds: survey?.map((s: any) => s.SurveyId) ?? [],
			surveyLogSurveyIds: surveyLog?.map((sl: any) => sl.SurveyId) ?? [],
			surveyLogIds: surveyLog?.map((sl: any) => sl.SurveyLogId) ?? [],
		});

		console.log(`✅ [DrillHoleData Service] All sections loaded successfully:`, {
			duration: `${duration.toFixed(0)}ms`,
			collarId,
			hasVwCollar: !!vwCollar,
			hasVwDrillPlan: !!vwDrillPlan,
			hasRigSetup: !!rigSetup,
			hasCollarCoordinateSurveyLog: !!collarCoordinateSurveyLog,
			sectionCounts: {
				cycloneCleaning: cycloneCleaning.length,
				drillMethod: drillMethod.length,
				metaDataLog: metaDataLog.length,
				survey: survey.length,
				surveyLog: surveyLog.length,
				geologyCombinedLog: geologyCombinedLog.length,
				shearLog: shearLog.length,
				structureLog: structureLog.length,
				coreRecoveryRunLog: coreRecoveryRunLog.length,
				fractureCountLog: fractureCountLog.length,
				magSusLog: magSusLog.length,
				rockMechanicLog: rockMechanicLog.length,
				rockQualityDesignationLog: rockQualityDesignationLog.length,
				specificGravityPtLog: specificGravityPtLog.length,
				labDispatch: labDispatch.length,
				allSamples: allSamples.length,
				drillPlanStatusHistory: drillPlanStatusHistory.length,
			},
		});

		return {
			DrillHoleId: collarId,
			vwCollar,
			vwDrillPlan,
			rigSetup,
			collarCoordinateSurveyLog: collarCoordinateSurveyLogArray,
			cycloneCleaning,
			cycloneCleaningLog,
			drillMethod,
			drillMethodLog,
			metaDataLog,
			survey,
			surveyLog,
			geologyCombinedLog,
			shearLog,
			structureLog,
			coreRecoveryRunLog,
			fractureCountLog,
			magSusLog,
			rockMechanicLog,
			rockQualityDesignationLog,
			specificGravityPtLog,
			labDispatch,
			allSamples,
			drillPlanStatusHistory,
		};
	} catch (error) {
		console.error(`❌ [DrillHoleData Service] Failed to fetch via collarService:`, {
			drillPlanId,
			error,
			errorMessage: error instanceof Error ? error.message : 'Unknown error',
			errorStack: error instanceof Error ? error.stack : undefined,
		});
		throw new Error(`Failed to fetch drill hole data: ${error instanceof Error ? error.message : 'Unknown error'}`);
	}
}

/**
 * Transform API response to DrillHoleDataAggregate
 *
 * SIMPLIFIED: Direct mapping since collarService returns properly typed data
 *
 * @param apiData - API response from collarService
 * @returns Drill hole data aggregate
 */
function transformApiToAggregate(apiData: DrillHoleDataResponse): DrillHoleDataAggregate {
	const now = new Date();

	// 🔍 DIAGNOSTIC: Aggregate transform checkpoint
	console.log(`🔍 [SURVEYLOG TRACE] transformApiToAggregate — ENTRY:`, {
		drillPlanId: apiData.DrillHoleId,
		surveyCount: apiData.survey?.length ?? 0,
		surveyLogCount: apiData.surveyLog?.length ?? 0,
		surveyLogSample: apiData.surveyLog?.slice(0, 2)?.map((sl: any) => ({ id: sl.SurveyLogId, surveyId: sl.SurveyId, depth: sl.Depth })) ?? [],
	});

	console.log(`🔄 [DrillHoleData Service] Transforming to aggregate:`, {
		drillPlanId: apiData.DrillHoleId,
		vwCollarId: apiData.vwCollar?.vwCollarId,
		vwDrillPlanId: apiData.vwDrillPlan?.vwDrillPlanId,
	});

	const aggregate: DrillHoleDataAggregate = {
		drillPlanId: apiData.DrillHoleId,

		// Core data
		vwCollar: apiData.vwCollar || null,
		vwDrillPlan: apiData.vwDrillPlan || null,

		// Setup sections
		rigSetup: apiData.rigSetup,
		collarCoordinateSurveyLog: apiData.collarCoordinateSurveyLog,
		cycloneCleaning: apiData.cycloneCleaning,
		cycloneCleaningLog: apiData.cycloneCleaningLog,
		drillMethod: apiData.drillMethod,
		drillMethodLog: apiData.drillMethodLog,
		metaDataLog: apiData.metaDataLog,
		survey: apiData.survey,
		surveyLog: apiData.surveyLog,
		// Geology sections
		geologyCombinedLog: apiData.geologyCombinedLog,
		shearLog: apiData.shearLog,
		structureLog: apiData.structureLog,

		// Geotech sections
		coreRecoveryRunLog: apiData.coreRecoveryRunLog,
		fractureCountLog: apiData.fractureCountLog,
		magSusLog: apiData.magSusLog,
		rockMechanicLog: apiData.rockMechanicLog,
		rockQualityDesignationLog: apiData.rockQualityDesignationLog,
		specificGravityPtLog: apiData.specificGravityPtLog,

		// Sampling sections
		allSamples: apiData.allSamples,
		labDispatch: apiData.labDispatch,

		// Planning sections
		drillPlanStatusHistory: apiData.drillPlanStatusHistory,

		// Metadata
		loadedAt: now,
		modifiedAt: now,
		staleSections: [],
		sectionVersions: extractSectionVersions(apiData),
		rowVersions: extractRowVersions(apiData),

	};

	console.log(`✅ [DrillHoleData Service] Aggregate complete:`, {
		drillPlanId: aggregate.drillPlanId,
		totalSections: Object.keys(aggregate).filter(k =>
			!['drillPlanId', 'loadedAt', 'modifiedAt', 'staleSections', 'sectionVersions', 'rowVersions'].includes(k)
		).length,
		arraySectionCounts: {
			geologyCombinedLog: aggregate.geologyCombinedLog.length,
			structureLog: aggregate.structureLog.length,
			coreRecoveryRunLog: aggregate.coreRecoveryRunLog.length,
			allSamples: aggregate.allSamples.length,
		},
	});

	return aggregate;
}

/**
 * Extract section-level rowversions from API data
 */
function extractSectionVersions(apiData: DrillHoleDataResponse): Record<string, string> {
	return {
		rigSetup: apiData.rigSetup?.rv || "",
		vwCollar: apiData.vwCollar?.rv || "",
		vwDrillPlan: apiData.vwDrillPlan?.rv || "",
	};
}

/**
 * Extract row-level rowversions from API data
 */
function extractRowVersions(apiData: DrillHoleDataResponse): Record<SectionKey, RowVersionMap> {
	return {
		collarCoordinateSurveyLog: createRowVersionMap(apiData.collarCoordinateSurveyLog, "CollarCoordinateSurveyLogId"),
		cycloneCleaningLog: createRowVersionMap(apiData.cycloneCleaningLog, "CycloneCleaningLogId"),
		drillMethodLog: createRowVersionMap(apiData.drillMethodLog, "DrillMethodLogId"),
		geologyCombinedLog: createRowVersionMap(apiData.geologyCombinedLog, "GeologyCombinedLogId"),
		metaDataLog: createRowVersionMap(apiData.metaDataLog, "MetaDataLogId"),
		shearLog: createRowVersionMap(apiData.shearLog, "ShearLogId"),
		surveyLog: createRowVersionMap(apiData.surveyLog, "SurveyLogId"),
		structureLog: createRowVersionMap(apiData.structureLog, "StructureLogId"),
		coreRecoveryRunLog: createRowVersionMap(apiData.coreRecoveryRunLog, "CoreRecoveryRunLogId"),
		fractureCountLog: createRowVersionMap(apiData.fractureCountLog, "FractureCountLogId"),
		magSusLog: createRowVersionMap(apiData.magSusLog, "MagSusLogId"),
		rockMechanicLog: createRowVersionMap(apiData.rockMechanicLog, "RockMechanicLogId"),
		rockQualityDesignationLog: createRowVersionMap(apiData.rockQualityDesignationLog, "RockQualityDesignationLogId"),
		specificGravityPtLog: createRowVersionMap(apiData.specificGravityPtLog, "SpecificGravityPtLogId"),
		allSamples: createRowVersionMap(apiData.allSamples, "SampleId"),
	} as any;
}

/**
 * Create row version map from array
 */
function createRowVersionMap<
	T extends { rv?: string },
	K extends keyof T
>(
	rows: T[] | null | undefined | { data?: T[] },
	idField: K,
): RowVersionMap {
	// Handle wrapped response {data: [...], meta: {...}}
	let actualRows: T[] | null | undefined = rows as T[];

	if (rows && typeof rows === 'object' && 'data' in rows && Array.isArray((rows as any).data)) {
		actualRows = (rows as any).data;
	}

	if (!Array.isArray(actualRows)) {
		console.warn("createRowVersionMap received non-array:", rows);
		return {};
	}

	return Object.fromEntries(
		actualRows
			.filter(row => row[idField] != null)
			.map(row => [String(row[idField]), row.rv ?? ""])
	);
}


// ============================================================================
// Dexie Cache Operations
// ============================================================================

/**
 * Get drill hole data from Dexie cache
 *
 * SIMPLIFIED: No separate cache needed - individual tables ARE the cache
 * Data is already cached in individual Dexie tables by dbService
 * collarService handles online/offline mode automatically
 *
 * @param drillPlanId - Drill plan ID
 * @returns Cached aggregate built from individual tables
 */
async function getDrillHoleDataFromCache(
	drillPlanId: string,
): Promise<DrillHoleDataAggregate | null> {
	try {
		console.log(`💾 [DrillHoleData Service] Loading from individual Dexie tables:`, drillPlanId);

		// Load all sections from individual Dexie tables
		// collarService handles online/offline mode automatically
		const collarId = drillPlanId; // CollarId = DrillPlanId

		const [
			vwCollarArray,
			vwDrillPlanArray,
			rigSetupArray,
			collarCoordinateSurveyLogArray,
			cycloneCleaningArray,
			cycloneCleaningLogArray,
			drillMethodArray,
			drillMethodLogArray,
			metaDataLogArray,
			surveyArray,
			surveyLogArray,
			geologyCombinedLogArray,
			shearLogArray,
			structureLogArray,
			coreRecoveryRunLogArray,
			fractureCountLogArray,
			magSusLogArray,
			rockMechanicLogArray,
			rockQualityDesignationLogArray,
			specificGravityPtLogArray,
			labDispatchArray,
			allSamplesArray,
			drillPlanStatusHistoryArray,
		] = await Promise.all([
			collarService.getCollarByCollarId(collarId).then(c => c ? [c] : []),
			collarService.getDrillPlanByCollarId(collarId),
			collarService.getRigSetupByCollarId(collarId),
			collarService.getCollarCoordinateSurveyLogByCollarId(collarId),
			collarService.getCycloneCleaningByCollarId(collarId),
			collarService.getCycloneCleaningLogByCollarId(collarId),
			collarService.getDrillMethodByCollarId(collarId),
			collarService.getDrillMethodLogByCollarId(collarId),
			collarService.getMetaDataLogByCollarId(collarId),
			collarService.getSurveyByCollarId(collarId),
			collarService.getSurveyLogByCollarId(collarId),
			collarService.getGeologyCombinedLogByCollarId(collarId),
			collarService.getShearLogByCollarId(collarId),
			collarService.getStructureLogByCollarId(collarId),
			collarService.getCoreRecoveryRunLogByCollarId(collarId),
			collarService.getFractureCountLogByCollarId(collarId),
			collarService.getMagSusLogByCollarId(collarId),
			collarService.getRockMechanicLogByCollarId(collarId),
			collarService.getRockQualityDesignationLogByCollarId(collarId),
			collarService.getSpecificGravityPtLogByCollarId(collarId),
			collarService.getLabDispatchByCollarId(collarId),
			collarService.getAllSamplesByCollarId(collarId),
			collarService.getDrillPlanStatusHistoryByCollarId(collarId),
		]);

		// Build aggregate from individual table data
		const aggregate: DrillHoleDataAggregate = {
			drillPlanId,
			vwCollar: vwCollarArray[0] || null,
			vwDrillPlan: vwDrillPlanArray[0] || null,
			rigSetup: rigSetupArray || null,
			collarCoordinateSurveyLog: collarCoordinateSurveyLogArray ?? [],
			cycloneCleaning: cycloneCleaningArray,
			cycloneCleaningLog: cycloneCleaningLogArray,
			drillMethod: drillMethodArray,
			drillMethodLog: drillMethodLogArray,
			metaDataLog: metaDataLogArray,
			survey: surveyArray,
			surveyLog: surveyLogArray,
			geologyCombinedLog: geologyCombinedLogArray,
			shearLog: shearLogArray,
			structureLog: structureLogArray,
			coreRecoveryRunLog: coreRecoveryRunLogArray,
			fractureCountLog: fractureCountLogArray,
			magSusLog: magSusLogArray,
			rockMechanicLog: rockMechanicLogArray,
			rockQualityDesignationLog: rockQualityDesignationLogArray,
			specificGravityPtLog: specificGravityPtLogArray,
			allSamples: allSamplesArray,
			labDispatch: labDispatchArray,
			drillPlanStatusHistory: drillPlanStatusHistoryArray,
			loadedAt: new Date(),
			modifiedAt: new Date(),
			staleSections: [],
			sectionVersions: {},
			rowVersions: {} as any,
		};

		console.log(`✅ [DrillHoleData Service] Loaded from individual tables:`, {
			drillPlanId,
			hasVwCollar: !!aggregate.vwCollar,
			hasVwDrillPlan: !!aggregate.vwDrillPlan,
			hasRigSetup: !!aggregate.rigSetup,
			hasCollarCoordinateSurveyLog: !!aggregate.collarCoordinateSurveyLog,
			geologyCombinedLogCount: aggregate.geologyCombinedLog.length,
			allSamplesCount: aggregate.allSamples.length,
		});

		return aggregate;
	} catch (error) {
		console.error(`❌ [DrillHoleData Service] Failed to load from tables:`, {
			drillPlanId,
			error,
			errorMessage: error instanceof Error ? error.message : 'Unknown error',
		});
		return null;
	}
}

// ============================================================================
// Section Save Operations
// ============================================================================

/**
 * Save section data (single-object sections like RigSetup)
 *
 * Pattern:
 * 1. Save to Dexie immediately (offline-first)
 * 2. Queue for background API sync
 * 3. Return success result
 *
 * @param drillPlanId - Drill plan ID
 * @param sectionKey - Section identifier
 * @param data - Section data to save
 * @returns Save result
 *
 * @example
 * const result = await saveSectionData(drillPlanId, "rigSetup", rigSetupData);
 */
// export async function saveSectionData(
// 	drillPlanId: string,
// 	sectionKey: SectionKey,
// 	data: any,
// ): Promise<ActionResult> {

// 	console.log(`💾 [DrillHoleData Service] Saving section:`, {
// 		drillPlanId,
// 		sectionKey,
// 		isArray: Array.isArray(data),
// 		dataKeys: Array.isArray(data) ? "array" : Object.keys(data || {}),
// 		fullData: data,
// 		timestamp: new Date().toISOString(),
// 	});

// 	try {
// 		// const dataLayer = (await import("#src/data-access/services/dbService.js")).default;








// 		const saveSingle = async (row: any, idField: string, createMethod: string, updateMethod: string) => {
// 			const isUpdate = row?.['rv'] ? true : false;
// 			const id = row?.[idField];

// 			console.log(`[DrillHoleData Service] 🔄 saveSingle called:`, {
// 				idField,
// 				id,
// 				isUpdate,
// 				createMethod,
// 				updateMethod,
// 				rowData: row,
// 			});

// 			if (isUpdate && (dataLayer as any)[updateMethod]) {
// 				console.log(`[DrillHoleData Service] 📤 Calling update method: ${updateMethod}`);
// 				const result = await (dataLayer as any)[updateMethod](id, row);
// 				console.log(`[DrillHoleData Service] ✅ Update result:`, result);
// 				return result;
// 			}
// 			if ((dataLayer as any)[createMethod]) {
// 				console.log(`[DrillHoleData Service] 📤 Calling create method: ${createMethod}`);
// 				const result = await (dataLayer as any)[createMethod](row);
// 				console.log(`[DrillHoleData Service] ✅ Create result:`, result);
// 				return result;
// 			}
// 			console.warn(`[DrillHoleData Service] ⚠️ No method found, returning row as-is`);
// 			return row;
// 		};

// 		if (sectionKey === SectionKey.RigSetup) {
// 			console.log(`[DrillHoleData Service] 🎯 Processing RigSetup section`);
// 			const saved = await saveSingle(data, "RigSetupId", "rigSetupControllerCreate", "rigSetupControllerUpdate");
// 			console.log(`[DrillHoleData Service] ✅ RigSetup saved:`, saved);
// 			return { success: true, message: "Saved successfully", data: saved };
// 		}
// 		if (sectionKey === SectionKey.CollarCoordinateSurveyLog) {
// 			console.log(`[DrillHoleData Service] 🎯 Processing CollarCoordinateSurveyLog section`);
// 			const saved = await saveSingle(data, "CollarCoordinateSurveyLogId", "collarCoordinateControllerCreate", "collarCoordinateControllerUpdate");
// 			console.log(`[DrillHoleData Service] ✅ CollarCoordinateSurveyLog saved:`, saved);
// 			return { success: true, message: "Saved successfully", data: saved };
// 		}
// 		if (sectionKey === SectionKey.Dispatch) {
// 			console.log(`[DrillHoleData Service] 🎯 Processing Dispatch section`);
// 			const saved = await saveSingle(data, "LabDispatchId", "labDispatchControllerCreate", "labDispatchControllerUpdate");
// 			console.log(`[DrillHoleData Service] ✅ Dispatch saved:`, saved);
// 			return { success: true, message: "Saved successfully", data: saved };
// 		}

// 		const arrayConfig: Record<string, { idField: string; createMethod: string; updateMethod: string }> = {
// 			[SectionKey.CollarCoordinateSurveyLog]: { idField: "CollarCoordinateSurveyLogId", createMethod: "collarCoordinateControllerCreate", updateMethod: "collarCoordinateControllerUpdate" },
// 			[SectionKey.GeologyCombinedLog]: { idField: "GeologyCombinedLogId", createMethod: "geologyCombinedLogControllerCreate", updateMethod: "geologyCombinedLogControllerUpdate" },
// 			[SectionKey.ShearLog]: { idField: "ShearLogId", createMethod: "shearLogControllerCreate", updateMethod: "shearLogControllerUpdate" },
// 			[SectionKey.StructureLog]: { idField: "StructureLogId", createMethod: "structureLogControllerCreate", updateMethod: "structureLogControllerUpdate" },
// 			[SectionKey.CoreRecoveryRunLog]: { idField: "CoreRecoveryRunLogId", createMethod: "coreRecoveryRunLogControllerCreate", updateMethod: "coreRecoveryRunLogControllerUpdate" },
// 			[SectionKey.FractureCountLog]: { idField: "FractureCountLogId", createMethod: "fractureCountLogControllerCreate", updateMethod: "fractureCountLogControllerUpdate" },
// 			[SectionKey.MagSusLog]: { idField: "MagSusLogId", createMethod: "magSusLogControllerCreate", updateMethod: "magSusLogControllerUpdate" },
// 			[SectionKey.RockMechanicLog]: { idField: "RockMechanicLogId", createMethod: "rockMechanicLogControllerCreate", updateMethod: "rockMechanicLogControllerUpdate" },
// 			[SectionKey.RockQualityDesignationLog]: { idField: "RockQualityDesignationLogId", createMethod: "rockQualityDesignationLogControllerCreate", updateMethod: "rockQualityDesignationLogControllerUpdate" },
// 			[SectionKey.SpecificGravityPtLog]: { idField: "SpecificGravityPtLogId", createMethod: "specificGravityPtLogControllerCreate", updateMethod: "specificGravityPtLogControllerUpdate" },
// 			[SectionKey.AllSamples]: { idField: "SampleId", createMethod: "allSamplesControllerCreate", updateMethod: "allSamplesControllerUpdate" },
// 		};

// 		const config = arrayConfig[sectionKey];
// 		if (config) {
// 			console.log(`[DrillHoleData Service] 🎯 Processing array section: ${sectionKey}`);
// 			const rows = Array.isArray(data) ? data : [];
// 			console.log(`[DrillHoleData Service] 📊 Array has ${rows.length} rows to save`);
// 			const savedRows = await Promise.all(rows.map((row: any) => saveSingle(row, config.idField, config.createMethod, config.updateMethod)));
// 			console.log(`[DrillHoleData Service] ✅ All rows saved:`, savedRows);
// 			return { success: true, message: `Saved ${savedRows.length} rows`, data: savedRows };
// 		}

// 		// Survey section: Save Survey[] with nested SurveyLog[]
// 		// Each Survey is saved, then each of its SurveyLogs is saved
// 		if (sectionKey === SectionKey.Survey) {
// 			console.log(`[DrillHoleData Service] 🎯 Processing Survey section`);
// 			const surveys = Array.isArray(data) ? data : [];
// 			console.log(`[DrillHoleData Service] 📊 ${surveys.length} surveys to save`);

// 			const savedSurveys: any[] = [];
// 			for (const survey of surveys) {
// 				// Save the Survey entity itself
// 				const savedSurvey = await saveSingle(survey, "SurveyId", "surveyControllerCreate", "surveyControllerUpdate");

// 				// Save each SurveyLog under this Survey
// 				const logs = Array.isArray(survey.surveyLogs) ? survey.surveyLogs : [];
// 				const savedLogs: any[] = [];
// 				for (const log of logs) {
// 					// Ensure the log references the correct survey
// 					const updatedLog = {
// 						...log,
// 						SurveyId: savedSurvey?.SurveyId ?? survey.SurveyId
// 					};

// 					const savedLog = await saveSingle(updatedLog, "SurveyLogId", "surveyLogControllerCreate", "surveyLogControllerUpdate");
// 					savedLogs.push(savedLog);
// 				}

// 				savedSurveys.push({
// 					...savedSurvey,
// 					surveyLogs: savedLogs,
// 				});
// 			}

// 			console.log(`[DrillHoleData Service] ✅ Survey section saved:`, {
// 				surveyCount: savedSurveys.length,
// 				totalLogs: savedSurveys.reduce((sum, s) => sum + (s.surveyLogs?.length ?? 0), 0),
// 			});

// 			return { success: true, message: `Saved ${savedSurveys.length} surveys`, data: savedSurveys };
// 		}

// 		console.warn(`⚠️ [DrillHoleData Service] No save handler for section: ${sectionKey}`);
// 		return { success: true, message: "No save handler configured", data };
// 	} catch (error) {
// 		console.error(`❌ [DrillHoleData Service] Failed to save section:`, { drillPlanId, sectionKey, error });
// 		return {
// 			success: false,
// 			message: error instanceof Error ? error.message : "Save failed",
// 			errors: [error instanceof Error ? error.message : "Unknown error"],
// 		};
// 	}
// }

// /**
//  * Save row data (array sections like GeologyCombinedLog)
//  *
//  * @param drillPlanId - Drill plan ID
//  * @param sectionKey - Section identifier
//  * @param rowId - Row identifier
//  * @param rowData - Row data to save
//  * @returns Save result
//  */
// export async function saveRowData(
// 	drillPlanId: string,
// 	sectionKey: SectionKey,
// 	rowId: string,
// 	rowData: any,
// ): Promise<ActionResult> {
// 	console.log(`💾 [DrillHoleData Service] Saving row:`, {
// 		drillPlanId,
// 		sectionKey,
// 		rowId,
// 		timestamp: new Date().toISOString(),
// 	});

// 	try {
// 		// Data is automatically saved to individual Dexie tables by dbService
// 		// No separate cache needed - individual tables ARE the cache
// 		// Sync is handled by Dexie hooks (syncStatus, ModifiedOnDt)

// 		return {
// 			success: true,
// 			message: "Row saved successfully",
// 		};
// 	} catch (error) {
// 		console.error(`❌ [DrillHoleData Service] Failed to save row:`, {
// 			drillPlanId,
// 			sectionKey,
// 			rowId,
// 			error,
// 		});

// 		return {
// 			success: false,
// 			message: error instanceof Error ? error.message : "Save failed",
// 			errors: [error instanceof Error ? error.message : "Unknown error"],
// 		};
// 	}
// }

/**
 * Get row ID field name for section
 */
// function getRowIdField(sectionKey: SectionKey): string {
// 	const fieldMap: Record<string, string> = {
// 		geologyCombinedLog: "GeologyCombinedLogId",
// 		shearLog: "ShearLogId",
// 		structureLog: "StructureLogId",
// 		coreRecoveryRunLog: "CoreRecoveryRunLogId",
// 		fractureCountLog: "FractureCountLogId",
// 		magSusLog: "MagSusLogId",
// 		rockMechanicLog: "RockMechanicLogId",
// 		rockQualityDesignationLog: "RockQualityDesignationLogId",
// 		specificGravityPtLog: "SpecificGravityPtLogId",
// 		allSamples: "SampleId",
// 		survey: "SurveyLogId",
// 		surveyLog: "SurveyLogId",
// 	};

// 	return fieldMap[sectionKey] || "Id";
// }

// Removed: queueSectionSync function
// Sync is handled automatically by Dexie hooks (syncStatus, ModifiedOnDt)
// Each table tracks its own changes via creating/updating hooks

// ============================================================================
// Helper Functions
// ============================================================================

// Removed: drillHoleDataExistsInCache
// Check individual tables directly if needed

// Removed: Cache helper functions
// No separate cache - individual Dexie tables ARE the cache
// To clear data, clear individual tables if needed
