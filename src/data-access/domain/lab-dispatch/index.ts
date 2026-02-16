/**
 * Lab Dispatch Domain Module
 *
 * Exports service and types for Lab Dispatch (sample dispatch) operations.
 * Standard CRUD goes through dataLayer (online/offline).
 * Dispatch lifecycle (create, add samples, update status) uses sp_ API endpoints.
 *
 * @example
 * ```typescript
 * import { labDispatchService } from '@/data-access/domain/lab-dispatch';
 *
 * // Get dispatches for a collar (uses dataLayer)
 * const dispatches = await labDispatchService.getByCollarId(collarId);
 *
 * // Get dispatches with sample data (uses sp_ API)
 * const enriched = await labDispatchService.getDispatchesByCollar({ collarId, organization });
 *
 * // Create dispatch (uses sp_ API with auto-generated dispatch number)
 * const created = await labDispatchService.createDispatch({ labDispatchId, organization, collarId, ... });
 *
 * // Get eligible samples for dispatch
 * const samples = await labDispatchService.getEligibleSamples({ collarId });
 *
 * // Add samples to dispatch
 * await labDispatchService.addSamplesToDispatch(dispatchId, { sampleIds: '...' });
 *
 * // Update dispatch status
 * const result = await labDispatchService.updateStatus(dispatchId, { newStatus, rowVersion });
 * ```
 */

export { labDispatchService } from "./lab-dispatch.service";

// Re-export API types for convenience
export type {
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

console.log("[LAB-DISPATCH] 📦 LabDispatch domain module loaded");
