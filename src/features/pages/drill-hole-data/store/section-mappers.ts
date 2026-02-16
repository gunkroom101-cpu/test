/**
 * Section Mappers
 *
 * Transform API data to store format.
 * Maps between API response structures and internal store data structures.
 *
 * @module drill-hole-data/store
 */

import {
	AllSamples,
	CollarCoordinateSurveyLog,
	CoreRecoveryRunLog,
	CycloneCleaningLog,
	DrillHoleDataAggregate,
	DrillMethodLog,
	FractureCountLog,
	GeologyCombinedLog,
	LabDispatch,
	MagSusLog,
	MetaDataLog,
	RigSetup,
	RockMechanicLog,
	RockQualityDesignationLog,
	RowMetadata,
	RowVersionMap,
	ShearLog,
	SpecificGravityPtLog,
	StructureLog,
	Survey,
	SurveyLog,
} from "../types/data-contracts";

import { createRowMetadata } from "./section-factory";

// --- Types ---

// generic interface for rows that have standard fields
interface StandardRow {
	DepthFrom?: number;
	RowStatus?: number;
	rv?: string;
	[key: string]: any;
}

interface MappedSection<T> {
	data: T[];
	metadata: Record<string, RowMetadata>;
	versions: RowVersionMap;
}

// --- Generic Helpers ---

/**
 * Universal mapper for array-based log sections.
 * Handles: Null checks, Sorting by Depth, Metadata Extraction, Version Extraction, and Logging.
 */
function mapLogSection<T extends StandardRow>(
	rows: T[] | null | undefined,
	idField: keyof T,
	sectionName: string
): MappedSection<T> {
	// 1. Safety Check
	if (!rows || !Array.isArray(rows) || rows.length === 0) {
		console.log(`[SectionMappers] 📦 Mapping ${sectionName}: empty or invalid data`);
		return { data: [], metadata: {}, versions: {} };
	}

	console.log(`[SectionMappers] 📦 Mapping ${sectionName}`, { rowCount: rows.length });

	// 2. Sort Data (Immutable sort)
	// We sort first so the UI receives data in visual order
	const sortedRows = [...rows].sort((a, b) => (a.DepthFrom || 0) - (b.DepthFrom || 0));

	// 3. Extract Metadata & Versions
	const metadata: Record<string, RowMetadata> = {};
	const versions: RowVersionMap = {};

	for (const row of sortedRows) {
		const rowId = String(row[idField]);

		// Extract Metadata
		metadata[rowId] = createRowMetadata(rowId, row.RowStatus || 0);

		// Extract Version
		if (row.rv) {
			versions[rowId] = row.rv;
		}
	}

	return {
		data: sortedRows,
		metadata,
		versions
	};
}

// --- Single Object Mappers ---

export function mapRigSetupFromApi(apiData: RigSetup | null): RigSetup | null {
	if (!apiData) return null;
	// console.log(`[SectionMappers] 📦 Mapping RigSetup`);
	return { ...apiData };
}

// --- Survey Mapper ---

/**
 * Map Survey[] + SurveyLog[] into Survey[] with nested surveyLogs.
 * The API returns surveys and surveyLogs as separate flat arrays.
 * The store (and all downstream consumers) expects Survey[] where each
 * Survey has a `surveyLogs: SurveyLog[]` child array.
 */
export function mapSurveysFromApi(
	surveys: Survey[] | null | undefined,
	surveyLogs: SurveyLog[] | null | undefined,
): Survey[] {
	// 🔍 DIAGNOSTIC: SurveyLog join checkpoint
	console.log(`🔍 [SURVEYLOG TRACE] mapSurveysFromApi — ENTRY:`, {
		surveysIsArray: Array.isArray(surveys),
		surveyCount: surveys?.length ?? 0,
		surveyLogsIsArray: Array.isArray(surveyLogs),
		surveyLogCount: surveyLogs?.length ?? 0,
		surveyLogSample: surveyLogs?.slice(0, 2) ?? [],
	});

	if (!surveys || !Array.isArray(surveys) || surveys.length === 0) {
		console.log(`[SectionMappers] 📦 Mapping Survey: empty or no surveys`);
		return [];
	}

	const logs = Array.isArray(surveyLogs) ? surveyLogs : [];

	// Group logs by SurveyId
	const logsBySurveyId = new Map<string, SurveyLog[]>();
	for (const log of logs) {
		const sid = log.SurveyId;
		if (!sid) continue;
		if (!logsBySurveyId.has(sid)) {
			logsBySurveyId.set(sid, []);
		}
		logsBySurveyId.get(sid)!.push(log);
	}

	// Attach logs to their parent survey, sort logs by Depth
	const result = surveys.map((survey) => ({
		...survey,
		surveyLogs: (logsBySurveyId.get(survey.SurveyId) ?? [])
			.sort((a, b) => (a.Depth ?? 0) - (b.Depth ?? 0)),
	}));

	console.log(`[SectionMappers] 📦 Mapping Survey:`, {
		surveyCount: result.length,
		totalLogs: logs.length,
		surveysWithLogs: result.filter(s => s.surveyLogs.length > 0).length,
	});

	// 🔍 DIAGNOSTIC: SurveyLog join result
	console.log(`🔍 [SURVEYLOG TRACE] mapSurveysFromApi — RESULT:`, {
		surveyCount: result.length,
		logCountPerSurvey: result.map(s => ({ id: s.SurveyId, logs: s.surveyLogs?.length ?? 0 })),
		totalLogsAttached: result.reduce((sum, s) => sum + (s.surveyLogs?.length ?? 0), 0),
	});

	return result;
}

// --- Main Aggregate Mapper ---

/**
 * Map complete drill hole aggregate from API to Store
 */
export function mapDrillHoleAggregateToStore(aggregate: DrillHoleDataAggregate) {
	console.log(`[SectionMappers] 🗺️ Starting Aggregate Map for Plan: ${aggregate.drillPlanId}`);
	const startTime = performance.now();

	// Single Objects
	const mappedRigSetup = mapRigSetupFromApi(aggregate.rigSetup);
	const mappedDispatch: LabDispatch | null = aggregate.labDispatch?.[0] || null;

	// Survey (special: join Survey + SurveyLog into nested structure)
	const mappedSurveys = mapSurveysFromApi(aggregate.survey, aggregate.surveyLog);

	// Array Sections (Using the generic factory)
	const sections = {
		collarCoordinateSurveyLog: mapLogSection<CollarCoordinateSurveyLog>(aggregate.collarCoordinateSurveyLog, "CollarCoordinateSurveyLogId" as any, "CollarCoordinateSurveyLog"),
		geologyCombinedLog: mapLogSection<GeologyCombinedLog>(aggregate.geologyCombinedLog, "GeologyCombinedLogId", "Geology"),
		shearLog: mapLogSection<ShearLog>(aggregate.shearLog, "ShearLogId", "Shear"),
		structureLog: mapLogSection<StructureLog>(aggregate.structureLog, "StructureLogId", "Structure"),
		allSamples: mapLogSection<AllSamples>(aggregate.allSamples, "SampleId", "Samples"),

		coreRecoveryRunLog: mapLogSection<CoreRecoveryRunLog>(aggregate.coreRecoveryRunLog, "CoreRecoveryRunLogId", "CoreRecovery"),
		cycloneCleaningLog: mapLogSection<CycloneCleaningLog>(aggregate.cycloneCleaningLog, "CycloneCleaningLogId", "CycloneCleaning"),
		drillMethodLog: mapLogSection<DrillMethodLog>(aggregate.drillMethodLog, "DrillMethodLogId", "DrillMethod"),
		fractureCountLog: mapLogSection<FractureCountLog>(aggregate.fractureCountLog, "FractureCountLogId", "FractureCount"),
		magSusLog: mapLogSection<MagSusLog>(aggregate.magSusLog, "MagSusLogId", "MagSus"),
		metaDataLog: mapLogSection<MetaDataLog>(aggregate.metaDataLog, "MetaDataLogId", "MetaData"),
		rockMechanicLog: mapLogSection<RockMechanicLog>(aggregate.rockMechanicLog, "RockMechanicLogId", "RockMechanic"),
		rockQualityDesignationLog: mapLogSection<RockQualityDesignationLog>(aggregate.rockQualityDesignationLog, "RockQualityDesignationLogId", "RQD"),
		specificGravityPtLog: mapLogSection<SpecificGravityPtLog>(aggregate.specificGravityPtLog, "SpecificGravityPtLogId", "SpecificGravity"),
	};

	const endTime = performance.now();
	console.log(`[SectionMappers] ✅ Mapping complete in ${(endTime - startTime).toFixed(2)}ms`);

	return {
		// Single-object sections
		rigSetup: mappedRigSetup,

		dispatch: mappedDispatch,

		// Survey section (Survey[] with nested surveyLogs)
		survey: mappedSurveys,

		// Spread the mapped array sections
		...sections,

		// Core data & Metadata pass-through
		vwCollar: aggregate.vwCollar,
		vwDrillPlan: aggregate.vwDrillPlan,
		loadedAt: aggregate.loadedAt,
		modifiedAt: aggregate.modifiedAt,
		staleSections: aggregate.staleSections,
		sectionVersions: aggregate.sectionVersions,
	};
}


// /**
//  * Section Mappers
//  *
//  * Transform API data to store format.
//  * Maps between API response structures and internal store data structures.
//  *
//  * @module drill-hole-data/store
//  */

// import { AllSamples, CollarCoordinateSurveyLog, CoreRecoveryRunLog, DrillHoleDataAggregate, FractureCountLog, GeologyCombinedLog, LabDispatch, MagSusLog, RigSetup, RockMechanicLog, RockQualityDesignationLog, RowMetadata, RowVersionMap, ShearLog, SpecificGravityPtLog, StructureLog } from "../types/data-contracts";

// // import type {
// // 	DrillHoleDataAggregate,
// // 	RowMetadata,
// // 	RowVersionMap,
// // } from "../types/data-contracts";
// // import type {
// // 	RigSetup,
// // 	CollarCoordinateSurveyLog,
// // 	GeologyCombinedLog,
// // 	ShearLog,
// // 	StructureLog,
// // 	AllSamples,
// // } from "#src/api/database/data-contracts";
// // import { AllSamples } from "#src/data-access/types/simplified-types.js";
// import { createRowMetadata } from "./section-factory";

// function mapDepthSortedArray<T extends { DepthFrom?: number }>(rows: T[] | null | undefined): T[] {
// 	if (!rows || !Array.isArray(rows) || rows.length === 0) return [];
// 	return [...rows].sort((a, b) => (a.DepthFrom || 0) - (b.DepthFrom || 0));
// }

// function mapGenericArraySection<T extends { rv?: string; RowStatus?: number; DepthFrom?: number }>(rows: T[] | null | undefined, idField: keyof T) {
// 	const mappedRows = mapDepthSortedArray(rows);
// 	return {
// 		data: mappedRows,
// 		metadata: extractRowMetadataFromApi(mappedRows, idField),
// 		versions: extractRowVersionsFromApi(mappedRows, idField),
// 	};
// }

// /**
//  * Map RigSetup from API to store format
//  *
//  * @param apiData - RigSetup from API
//  * @returns Mapped data for store
//  */
// export function mapRigSetupFromApi(apiData: RigSetup | null): RigSetup | null {
// 	if (!apiData) return null;

// 	console.log(`[SectionMappers] 📦 Mapping RigSetup from API`);

// 	// RigSetup structure matches store format, just pass through
// 	return {
// 		...apiData,
// 	};
// }

// /**
//  * Map CollarCoordinateSurveyLog from API to store format
//  *
//  * @param apiData - CollarCoordinateSurveyLog from API
//  * @returns Mapped data for store
//  */
// export function mapCollarCoordinateFromApi(apiData: CollarCoordinateSurveyLog | null): CollarCoordinateSurveyLog | null {
// 	if (!apiData) return null;

// 	console.log(`[SectionMappers] 📦 Mapping CollarCoordinateSurveyLog from API`);

// 	return {
// 		...apiData,
// 	};
// }

// /**
//  * Map GeologyCombinedLog array from API to store format
//  *
//  * @param apiData - GeologyCombinedLog array from API
//  * @returns Mapped data array for store.
//  */
// export function mapGeologyCombinedLogFromApi(apiData: GeologyCombinedLog[] | null | undefined): GeologyCombinedLog[] {
// 	if (!apiData || !Array.isArray(apiData) || apiData.length === 0) {
// 		console.log(`[SectionMappers] 📦 Mapping GeologyCombinedLog from API: empty or invalid data`);
// 		return [];
// 	}

// 	console.log(`[SectionMappers] 📦 Mapping GeologyCombinedLog from API:`, {
// 		rowCount: apiData.length,
// 	});

// 	// Sort by DepthFrom (geology logs should always be sorted by depth)
// 	return [...apiData].sort((a, b) => (a.DepthFrom || 0) - (b.DepthFrom || 0));
// }

// /**
//  * Map ShearLog array from API to store format
//  */
// export function mapShearLogFromApi(apiData: ShearLog[] | null | undefined): ShearLog[] {
// 	if (!apiData || !Array.isArray(apiData) || apiData.length === 0) return [];

// 	console.log(`[SectionMappers] 📦 Mapping ShearLog from API:`, {
// 		rowCount: apiData.length,
// 	});

// 	return [...apiData].sort((a, b) => (a.DepthFrom || 0) - (b.DepthFrom || 0));
// }

// /**
//  * Map StructureLog array from API to store format
//  */
// export function mapStructureLogFromApi(apiData: StructureLog[] | null | undefined): StructureLog[] {
// 	if (!apiData || !Array.isArray(apiData) || apiData.length === 0) return [];

// 	console.log(`[SectionMappers] 📦 Mapping StructureLog from API:`, {
// 		rowCount: apiData.length,
// 	});

// 	return [...apiData].sort((a, b) => (a.DepthFrom || 0) - (b.DepthFrom || 0));
// }

// /**
//  * Map AllSamples array from API to store format
//  */
// export function mapAllSamplesFromApi(apiData: AllSamples[] | null | undefined): AllSamples[] {
// 	if (!apiData || !Array.isArray(apiData) || apiData.length === 0) return [];

// 	console.log(`[SectionMappers] 📦 Mapping AllSamples from API:`, {
// 		rowCount: apiData.length,
// 	});

// 	// Sort by DepthFrom (samples should be sorted by depth)
// 	return [...apiData].sort((a, b) => (a.DepthFrom || 0) - (b.DepthFrom || 0));
// }

// /**
//  * Extract row metadata from API data
//  *
//  * @param rows - Array of rows from API
//  * @param idField - Name of ID field
//  * @returns Row metadata map
//  */
// export function extractRowMetadataFromApi<T extends { RowStatus?: number }>(
// 	rows: T[] | null | undefined,
// 	idField: keyof T,
// ): Record<string, RowMetadata> {
// 	if (!rows || !Array.isArray(rows)) {
// 		console.log(`[SectionMappers] 📊 Extracted metadata for 0 rows (no data)`);
// 		return {};
// 	}

// 	const metadata: Record<string, RowMetadata> = {};

// 	rows.forEach(row => {
// 		const rowId = String(row[idField]);
// 		const rowStatus = row.RowStatus || 0;
// 		metadata[rowId] = createRowMetadata(rowId, rowStatus);
// 	});

// 	console.log(`[SectionMappers] 📊 Extracted metadata for ${rows.length} rows`);

// 	return metadata;
// }

// /**
//  * Extract row versions from API data
//  *
//  * @param rows - Array of rows from API
//  * @param idField - Name of ID field
//  * @returns Row version map
//  */
// export function extractRowVersionsFromApi<T extends { rv?: string }>(
// 	rows: T[] | null | undefined,
// 	idField: keyof T,
// ): RowVersionMap {
// 	if (!rows || !Array.isArray(rows)) {
// 		console.log(`[SectionMappers] 🔖 Extracted row versions for 0 rows (no data)`);
// 		return {};
// 	}

// 	const versions: RowVersionMap = {};

// 	rows.forEach(row => {
// 		const rowId = String(row[idField]);
// 		versions[rowId] = row.rv || "";
// 	});

// 	console.log(`[SectionMappers] 🔖 Extracted row versions for ${rows.length} rows`);

// 	return versions;
// }

// /**
//  * Map complete drill hole aggregate from API
//  *
//  * @param aggregate - Drill hole data aggregate from service
//  * @returns Sections mapped for store
//  */
// export function mapDrillHoleAggregateToStore(aggregate: DrillHoleDataAggregate) {
// 	console.log(`[SectionMappers] 🗺️ Mapping complete drill hole aggregate:`, {
// 		drillPlanId: aggregate.drillPlanId,
// 		hasVwCollar: !!aggregate.vwCollar,
// 		hasVwDrillPlan: !!aggregate.vwDrillPlan,
// 		hasRigSetup: !!aggregate.rigSetup,
// 		hasCollarCoordinateSurveyLog: !!aggregate.collarCoordinateSurveyLog,
// 		geologyCombinedLogCount: aggregate.geologyCombinedLog.length,
// 		allSamplesCount: aggregate.allSamples.length,
// 	});

// 	console.log(`[SectionMappers] 🗺️ Mapping rigSetup...`);
// 	const mappedRigSetup = mapRigSetupFromApi(aggregate.rigSetup);

// 	console.log(`[SectionMappers] 🗺️ Mapping collarCoordinateSurveyLog...`);
// 	const mappedCollarCoordinate = mapCollarCoordinateFromApi(aggregate.collarCoordinateSurveyLog);

// 	console.log(`[SectionMappers] 🗺️ Mapping geologyCombinedLog...`);
// 	const mappedGeologyCombinedLog = {
// 		data: mapGeologyCombinedLogFromApi(aggregate.geologyCombinedLog),
// 		metadata: extractRowMetadataFromApi(aggregate.geologyCombinedLog, "GeologyCombinedLogId"),
// 		versions: extractRowVersionsFromApi(aggregate.geologyCombinedLog, "GeologyCombinedLogId"),
// 	};

// 	console.log(`[SectionMappers] 🗺️ Mapping shearLog...`);
// 	const mappedShearLog = {
// 		data: mapShearLogFromApi(aggregate.shearLog),
// 		metadata: extractRowMetadataFromApi(aggregate.shearLog, "ShearLogId"),
// 		versions: extractRowVersionsFromApi(aggregate.shearLog, "ShearLogId"),
// 	};

// 	console.log(`[SectionMappers] 🗺️ Mapping structureLog...`);
// 	const mappedStructureLog = {
// 		data: mapStructureLogFromApi(aggregate.structureLog),
// 		metadata: extractRowMetadataFromApi(aggregate.structureLog, "StructureLogId"),
// 		versions: extractRowVersionsFromApi(aggregate.structureLog, "StructureLogId"),
// 	};

// 	console.log(`[SectionMappers] 🗺️ Mapping allSamples...`);
// 	const mappedAllSamples = {
// 		data: mapAllSamplesFromApi(aggregate.allSamples),
// 		metadata: extractRowMetadataFromApi(aggregate.allSamples, "SampleId"),
// 		versions: extractRowVersionsFromApi(aggregate.allSamples, "SampleId"),
// 	};

// 	const mappedCoreRecoveryRunLog = mapGenericArraySection<CoreRecoveryRunLog>(aggregate.coreRecoveryRunLog, "CoreRecoveryRunLogId");
// 	const mappedFractureCountLog = mapGenericArraySection<FractureCountLog>(aggregate.fractureCountLog, "FractureCountLogId");
// 	const mappedMagSusLog = mapGenericArraySection<MagSusLog>(aggregate.magSusLog, "MagSusLogId");
// 	const mappedRockMechanicLog = mapGenericArraySection<RockMechanicLog>(aggregate.rockMechanicLog, "RockMechanicLogId");
// 	const mappedRockQualityDesignationLog = mapGenericArraySection<RockQualityDesignationLog>(aggregate.rockQualityDesignationLog, "RockQualityDesignationLogId");
// 	const mappedSpecificGravityPtLog = mapGenericArraySection<SpecificGravityPtLog>(aggregate.specificGravityPtLog, "SpecificGravityPtLogId");
// 	const mappedDispatch: LabDispatch | null = aggregate.labDispatch?.[0] || null;

// 	const result = {
// 		// Single-object sections
// 		rigSetup: mappedRigSetup,
// 		collarCoordinateSurveyLog: mappedCollarCoordinate,

// 		// Array sections
// 		geologyCombinedLog: mappedGeologyCombinedLog,
// 		shearLog: mappedShearLog,
// 		structureLog: mappedStructureLog,
// 		allSamples: mappedAllSamples,
// 		coreRecoveryRunLog: mappedCoreRecoveryRunLog,
// 		fractureCountLog: mappedFractureCountLog,
// 		magSusLog: mappedMagSusLog,
// 		rockMechanicLog: mappedRockMechanicLog,
// 		rockQualityDesignationLog: mappedRockQualityDesignationLog,
// 		specificGravityPtLog: mappedSpecificGravityPtLog,
// 		dispatch: mappedDispatch,

// 		// Core data
// 		vwCollar: aggregate.vwCollar,
// 		vwDrillPlan: aggregate.vwDrillPlan,

// 		// Metadata
// 		loadedAt: aggregate.loadedAt,
// 		modifiedAt: aggregate.modifiedAt,
// 		staleSections: aggregate.staleSections,
// 		sectionVersions: aggregate.sectionVersions,
// 	};

// 	console.log(`[SectionMappers] ✅ Mapping complete:`, {
// 		drillPlanId: aggregate.drillPlanId,
// 		rigSetupMapped: !!result.rigSetup,
// 		collarCoordinateMapped: !!result.collarCoordinateSurveyLog,
// 		geologyCombinedLogRows: result.geologyCombinedLog.data.length,
// 		allSamplesRows: result.allSamples.data.length,
// 	});

// 	return result;
// }
