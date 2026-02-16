/**
 * Lab Dispatch Service
 *
 * Business logic layer for Lab Dispatch (sample dispatch) operations.
 * All data operations go through the existing dataLayer (dbService)
 * which handles online/offline mode switching automatically.
 *
 * Also provides access to the stored-procedure-based dispatch API
 * endpoints (sp_ endpoints) for dispatch lifecycle management.
 *
 * Architecture:
 * - Uses dataLayer from dbService.ts for standard CRUD
 * - Uses apiClient for sp_ dispatch endpoints (online-only operations)
 * - Follows the same pattern as collarService.ts
 *
 * @module data-access/domain/lab-dispatch
 */

import type {
	AddSamplesToDispatchRequestDto,
	CreateLabDispatchRequestDto,
	CreateLabDispatchResponseDto,
	DeleteLabDispatchRequestDto,
	GenerateDispatchNumberRequestDto,
	GenerateDispatchNumberResponseDto,
	GetLabDispatchByCollarRequestDto,
	GetSamplesForDispatchRequestDto,
	LabDispatch,
	SpGetLabDispatchByCollar,
	SpGetSamplesForDispatch,
	UpdateLabDispatchStatusRequestDto,
	UpdateLabDispatchStatusResponseDto,
} from "../../api/database/data-contracts";
import { apiClient } from "../../api/apiClient";
import { dataLayer } from "../../services/dbService";

/** Normalize dataLayer FindAll result to always return an array */
function normalizeArray<T>(result: any): T[] {
	if (Array.isArray(result)) return result;
	if (result?.data && Array.isArray(result.data)) return result.data;
	return [];
}

/**
 * Lab Dispatch Service
 * Wraps dataLayer and sp_ API methods for dispatch operations
 */
export const labDispatchService = {

	// ============================================================================
	// Standard CRUD via dataLayer (online/offline)
	// ============================================================================

	/**
	 * Get dispatches for a collar with ActiveInd=true
	 * @param collarId - The CollarId to filter by
	 * @returns Promise<LabDispatch[]>
	 */
	async getByCollarId(collarId: string): Promise<LabDispatch[]> {
		const result = await dataLayer.dynamicCrudControllerFindAll('LabDispatch', {
			filters: JSON.stringify([
				{ field: "CollarId", op: "eq", value: collarId },
				{ field: "ActiveInd", op: "eq", value: true },
			]),
		});
		return normalizeArray<LabDispatch>(result);
	},

	/**
	 * Get a single dispatch by ID
	 * @param labDispatchId - The LabDispatchId to find
	 * @returns Promise<LabDispatch>
	 */
	 async findOne(labDispatchId: string): Promise<LabDispatch> {
		return await dataLayer.dynamicCrudControllerFindOne('LabDispatch', labDispatchId);
	},

	/**
	 * Find all dispatches with optional filtering
	 * @param query - Optional query parameters
	 * @returns Promise<LabDispatch[]>
	 */
	async findAll(query?: {
		page?: number;
		take?: number;
		search?: string;
		filters?: string;
	}): Promise<LabDispatch[]> {
		const result = await dataLayer.dynamicCrudControllerFindAll('LabDispatch', query);
		return normalizeArray<LabDispatch>(result);
	},

	/**
	 * Create a dispatch record (standard CRUD)
	 * @param labDispatch - The LabDispatch data to create
	 * @returns Promise<LabDispatch>
	 */
	async create(labDispatch: LabDispatch): Promise<LabDispatch> {
		return await dataLayer.dynamicCrudControllerCreate('LabDispatch', labDispatch);
	},

	/**
	 * Update a dispatch record (standard CRUD)
	 * @param labDispatchId - The LabDispatchId to update
	 * @param labDispatch - The updated LabDispatch data
	 * @returns Promise<LabDispatch>
	 */
	async update(labDispatchId: string, labDispatch: LabDispatch): Promise<LabDispatch> {
		return await dataLayer.dynamicCrudControllerUpdate('LabDispatch', labDispatchId, labDispatch);
	},

	/**
	 * Soft delete a dispatch record
	 * @param labDispatchId - The LabDispatchId to remove
	 * @param labDispatch - The current LabDispatch data
	 * @returns Promise<LabDispatch>
	 */
	async remove(labDispatchId: string, labDispatch?: LabDispatch): Promise<void> {
		await dataLayer.dynamicCrudControllerRemove('LabDispatch', labDispatchId);
	},

	// ============================================================================
	// Stored Procedure API endpoints (online-only dispatch lifecycle)
	// ============================================================================

	/**
	 * Generate a unique dispatch number for a lab
	 * Format: {LabCode}_{Year}_{SequenceNo} (e.g., ALS_2025_0001)
	 *
	 * @param request - Contains labCode
	 * @returns Generated dispatch number and metadata
	 */
	async generateDispatchNumber(
		request: GenerateDispatchNumberRequestDto,
	): Promise<GenerateDispatchNumberResponseDto> {
		console.log("[LabDispatchService] generateDispatchNumber", request);

		try {
			const response = await apiClient.spGenerateDispatchNumberControllerGenerate(request);
			console.log("[LabDispatchService] ✅ Generated dispatch number", response.data);
			return response.data;
		} catch (error: any) {
			console.error("[LabDispatchService] ❌ generateDispatchNumber failed", error);
			throw error;
		}
	},

	/**
	 * Create a new lab dispatch with auto-generated dispatch number
	 * This is the primary way to create dispatches (uses sp_ endpoint)
	 *
	 * @param request - Dispatch creation request
	 * @returns Created dispatch with dispatch number and row version
	 */
	async createDispatch(
		request: CreateLabDispatchRequestDto,
	): Promise<CreateLabDispatchResponseDto> {
		console.log("[LabDispatchService] createDispatch", request);

		try {
			const response = await apiClient.spCreateLabDispatchControllerCreate(request);
			console.log("[LabDispatchService] ✅ Created dispatch", {
				dispatchNumber: response.data.dispatchNumber,
				labDispatchId: response.data.labDispatchId,
			});
			return response.data;
		} catch (error: any) {
			console.error("[LabDispatchService] ❌ createDispatch failed", error);
			throw error;
		}
	},

	/**
	 * Get all dispatches for a collar with nested sample data
	 * Uses sp_ endpoint which returns enriched data with SamplesJson
	 *
	 * @param request - Contains collarId and organization
	 * @returns Dispatches with nested sample arrays
	 */
	async getDispatchesByCollar(
		request: GetLabDispatchByCollarRequestDto,
	): Promise<SpGetLabDispatchByCollar[]> {
		console.log("[LabDispatchService] getDispatchesByCollar", request);

		try {
			const response = await apiClient.spGetLabDispatchByCollarControllerGetByCollar(request);
			console.log("[LabDispatchService] ✅ Got dispatches by collar", {
				count: response.data?.length || 0,
			});
			return response.data;
		} catch (error: any) {
			console.error("[LabDispatchService] ❌ getDispatchesByCollar failed", error);
			throw error;
		}
	},

	/**
	 * Get samples eligible for dispatch from a collar
	 *
	 * @param request - Contains collarId and options
	 * @returns Eligible samples with dispatch tracking info
	 */
	async getEligibleSamples(
		request: GetSamplesForDispatchRequestDto,
	): Promise<SpGetSamplesForDispatch[]> {
		console.log("[LabDispatchService] getEligibleSamples", request);

		try {
			const response = await apiClient.spGetSamplesForDispatchControllerGetEligibleSamples(request);
			console.log("[LabDispatchService] ✅ Got eligible samples", {
				count: response.data?.length || 0,
			});
			return response.data;
		} catch (error: any) {
			console.error("[LabDispatchService] ❌ getEligibleSamples failed", error);
			throw error;
		}
	},

	/**
	 * Add samples to an existing dispatch
	 *
	 * @param dispatchId - Lab dispatch ID
	 * @param request - Contains comma-separated sample IDs
	 */
	async addSamplesToDispatch(
		dispatchId: string,
		request: AddSamplesToDispatchRequestDto,
	): Promise<void> {
		console.log("[LabDispatchService] addSamplesToDispatch", { dispatchId, request });

		try {
			await apiClient.spAddSamplesToDispatchControllerAddSamples(dispatchId, request);
			console.log("[LabDispatchService] ✅ Added samples to dispatch", { dispatchId });
		} catch (error: any) {
			console.error("[LabDispatchService] ❌ addSamplesToDispatch failed", error);
			throw error;
		}
	},

	/**
	 * Update dispatch status with optimistic concurrency
	 *
	 * @param dispatchId - Lab dispatch ID
	 * @param request - Status update with row version
	 * @returns New row version and updated status
	 */
	async updateStatus(
		dispatchId: string,
		request: UpdateLabDispatchStatusRequestDto,
	): Promise<UpdateLabDispatchStatusResponseDto> {
		console.log("[LabDispatchService] updateStatus", { dispatchId, request });

		try {
			const response = await apiClient.spUpdateLabDispatchStatusControllerUpdateStatus(dispatchId, request);
			console.log("[LabDispatchService] ✅ Updated dispatch status", {
				dispatchId,
				newStatus: request.newStatus,
			});
			return response.data;
		} catch (error: any) {
			console.error("[LabDispatchService] ❌ updateStatus failed", error);
			throw error;
		}
	},

	/**
	 * Soft delete a dispatch and all associated sample dispatches (sp_ endpoint)
	 *
	 * @param dispatchId - Lab dispatch ID
	 * @param request - Delete request with row version
	 */
	async deleteDispatch(
		dispatchId: string,
		request: DeleteLabDispatchRequestDto,
	): Promise<void> {
		console.log("[LabDispatchService] deleteDispatch", { dispatchId, request });

		try {
			await apiClient.spDeleteLabDispatchControllerDelete(dispatchId, request);
			console.log("[LabDispatchService] ✅ Deleted dispatch", { dispatchId });
		} catch (error: any) {
			console.error("[LabDispatchService] ❌ deleteDispatch failed", error);
			throw error;
		}
	},
};

console.log("[LAB-DISPATCH-SERVICE] 🔧 LabDispatch service loaded (uses dataLayer + sp_ APIs)");
