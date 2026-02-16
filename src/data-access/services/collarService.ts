import type {
	AllSamples,
	CollarCoordinateSurveyLog,
	CoreRecoveryRunLog,
	CycloneCleaning,
	CycloneCleaningLog,
	DrillMethod,
	DrillMethodLog,
	DrillPlanStatusHistory,
	FractureCountLog,
	GeologyCombinedLog,
	LabDispatch,
	MagSusLog,
	MetaDataLog,
	PageDto,
	RigSetup,
	RockMechanicLog,
	RockQualityDesignationLog,
	ShearLog,
	SpecificGravityPtLog,
	StructureLog,
	Survey,
	SurveyLog,
	VwCollar,
	VwDrillPlan
} from "../api/database/data-contracts";

import { WorkMode } from "../types/types";
import apiClient from "../api/apiClient";
import { dataLayer } from "./dbService";
import { db } from "../db/connection";
import { getMode } from "../store/workModeStore";

/**
 * Collar Service
 * Provides convenience functions to query data by CollarId with ActiveInd=true
 * Wraps existing dbService functions to avoid code duplication.
 */
export const collarService = {
	/**
	 * Get Collar by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to find
	 * @returns Promise<VwCollar | undefined>
	 */
	async getCollarByCollarId(collarId: string): Promise<VwCollar | undefined> {
		console.log(`[collarService] getCollarByCollarId START:`, { collarId });
		try {
			const filters = JSON.stringify([
				{ field: 'ActiveInd', op: "eq", value: true }
			]);
			console.log(`[collarService] Calling dynamicCrudControllerFindByCollarId for CollarId:`, collarId);

			const results = await dataLayer.dynamicCrudControllerFindByCollarId<VwCollar>('VwCollar', collarId, { filters });
			console.log(`[collarService] dynamicCrudControllerFindByCollarId returned:`, {
				resultCount: results?.length,
				firstResult: results[0] ? { CollarId: results[0].CollarId, Organization: results[0].Organization } : null,
			});

			const result = results[0];
			console.log(`[collarService] Returning vwCollar:`, {
				found: !!result,
				collarId: result?.CollarId,
				organization: result?.Organization,
				activeInd: result?.ActiveInd,
			});

			return result;
		} catch (error) {
			console.error(`[collarService] getCollarByCollarId ERROR:`, { collarId, error });
			throw error;
		}
	},

	/**
	 * Get CollarCoordinateSurveyLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<CollarCoordinateSurveyLog[]>
	 */
	async getCollarCoordinateSurveyLogByCollarId(collarId: string): Promise<CollarCoordinateSurveyLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<CollarCoordinateSurveyLog>('CollarCoordinateSurveyLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get CycloneCleaning records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<CycloneCleaning[]>
	 */
	async getCycloneCleaningByCollarId(collarId: string): Promise<CycloneCleaning[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<CycloneCleaning>('CycloneCleaning', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get CycloneCleaningLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<CycloneCleaningLog[]>
	 */
	async getCycloneCleaningLogByCollarId(collarId: string): Promise<CycloneCleaningLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<CycloneCleaningLog>('CycloneCleaningLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get DrillMethod records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<DrillMethod[]>
	 */
	async getDrillMethodByCollarId(collarId: string): Promise<DrillMethod[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<DrillMethod>('DrillMethod', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get DrillMethodLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<DrillMethodLog[]>
	 */
	async getDrillMethodLogByCollarId(collarId: string): Promise<DrillMethodLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<DrillMethodLog>('DrillMethodLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get MetaDataLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<MetaDataLog[]>
	 */
	async getMetaDataLogByCollarId(collarId: string): Promise<MetaDataLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<MetaDataLog>('MetaDataLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get RigSetup records by CollarId with ActiveInd=true
	 * Note: RigSetup links via DrillPlanId, not CollarId directly
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<RigSetup[]>
	 */


	async getRigSetupByCollarId(collarId: string): Promise<RigSetup | null> {
		const data = (await dataLayer.dynamicCrudControllerFindByForeignKey<RigSetup>('RigSetup', 'DrillPlanId', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
		return data && data.length > 0 ? data[0] : null;
	},

	/**
	 * Get Survey records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<Survey[]>
	 */
	async getSurveyByCollarId(collarId: string): Promise<Survey[]> {
		console.log(`🔍 [SURVEYLOG TRACE] collarService.getSurveyByCollarId — START:`, { collarId });
		const surveys = await dataLayer.dynamicCrudControllerFindByCollarId<Survey>('Survey', collarId, {
			filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }])
		});
		console.log(`🔍 [SURVEYLOG TRACE] collarService.getSurveyByCollarId — RESULT:`, {
			collarId,
			surveyCount: surveys?.length ?? 0,
			surveyIds: surveys?.map((s: any) => s.SurveyId) ?? [],
		});
		return surveys;
	},


	async getSurveyLogByCollarId(collarId: string): Promise<SurveyLog[]> {
		console.log(`🔍 [SURVEYLOG TRACE] collarService.getSurveyLogByCollarId — START:`, { collarId });
		try {
			const results = await dataLayer.dynamicCrudControllerFindByCollarId<SurveyLog>('SurveyLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) });
			console.log(`🔍 [SURVEYLOG TRACE] collarService.getSurveyLogByCollarId — RESULT:`, {
				collarId,
				resultCount: results?.length ?? 0,
				sampleIds: results?.slice(0, 3).map((sl: any) => ({ id: sl.SurveyLogId, surveyId: sl.SurveyId })) ?? [],
			});
			return results;
		} catch (error) {
			console.error(`🔍 [SURVEYLOG TRACE] collarService.getSurveyLogByCollarId — ERROR:`, { collarId, error });
			throw error;
		}
	},

	/**
	 * Get GeologyCombinedLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<GeologyCombinedLog[]>
	 */
	async getGeologyCombinedLogByCollarId(collarId: string): Promise<GeologyCombinedLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<GeologyCombinedLog>('GeologyCombinedLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get StructureLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<StructureLog[]>
	 */
	async getStructureLogByCollarId(collarId: string): Promise<StructureLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<StructureLog>('StructureLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get ShearLog records by CollarId with ActiveInd=true
	 * TODO: ShearLog doesn't have CollarId yet - will be added in future
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<ShearLog[]>
	 */
	async getShearLogByCollarId(collarId: string): Promise<ShearLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<ShearLog>('ShearLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get CoreRecoveryRunLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<CoreRecoveryRunLog[]>
	 */
	async getCoreRecoveryRunLogByCollarId(collarId: string): Promise<CoreRecoveryRunLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<CoreRecoveryRunLog>('CoreRecoveryRunLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get FractureCountLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<FractureCountLog[]>
	 */
	async getFractureCountLogByCollarId(collarId: string): Promise<FractureCountLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<FractureCountLog>('FractureCountLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get MagSusLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<MagSusLog[]>
	 */
	async getMagSusLogByCollarId(collarId: string): Promise<MagSusLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<MagSusLog>('MagSusLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get RockMechanicLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<RockMechanicLog[]>
	 */
	async getRockMechanicLogByCollarId(collarId: string): Promise<RockMechanicLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<RockMechanicLog>('RockMechanicLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get RockQualityDesignationLog records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<RockQualityDesignationLog[]>
	 */
	async getRockQualityDesignationLogByCollarId(collarId: string): Promise<RockQualityDesignationLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<RockQualityDesignationLog>('RockQualityDesignationLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get SpecificGravityPtLog records by CollarId with ActiveInd=true
	 * TODO: SpecificGravityPtLog doesn't have CollarId yet - will be added in future
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<SpecificGravityPtLog[]>
	 */
	async getSpecificGravityPtLogByCollarId(collarId: string): Promise<SpecificGravityPtLog[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<SpecificGravityPtLog>('SpecificGravityPtLog', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get LabDispatch records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<LabDispatch[]>
	 */
	async getLabDispatchByCollarId(collarId: string): Promise<LabDispatch[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<LabDispatch>('LabDispatch', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get AllSamples records by CollarId with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<AllSamples[]>
	 */
	async getAllSamplesByCollarId(collarId: string): Promise<AllSamples[]> {
		return (await dataLayer.dynamicCrudControllerFindByCollarId<AllSamples>('AllSamples', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get DrillPlan records by CollarId with ActiveInd=true
	 * Note: VwDrillPlan links via DrillHoleId, not CollarId directly
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<VwDrillPlan[]>
	 */
	async getDrillPlanByCollarId(collarId: string): Promise<VwDrillPlan[]> {
		return (await dataLayer.dynamicCrudControllerFindByForeignKey<VwDrillPlan>('VwDrillPlan', 'DrillPlanId', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	},

	/**
	 * Get DrillPlanStatusHistory records by CollarId with ActiveInd=true
	 * Note: DrillPlanStatusHistory links via DrillPlanId, not CollarId directly
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<DrillPlanStatusHistory[]>
	 */
	async getDrillPlanStatusHistoryByCollarId(collarId: string): Promise<DrillPlanStatusHistory[]> {
		return (await dataLayer.dynamicCrudControllerFindByForeignKey<DrillPlanStatusHistory>('DrillPlanStatusHistory', 'DrillPlanId', collarId, { filters: JSON.stringify([{ field: 'ActiveInd', op: "eq", value: true }]) }));
	}
};
