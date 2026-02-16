/**
 * DrillProgram Domain Module
 *
 * Exports service and types for DrillProgram entity.
 * All data operations go through the API - no Dexie usage.
 *
 * @example
 * ```typescript
 * import { drillProgramService } from '@/data-access/domain/drill-program';
 *
 * // List programs with pagination
 * const { data, meta } = await drillProgramService.findAll(1, 20);
 *
 * // Get single program
 * const program = await drillProgramService.findOne(id);
 *
 * // Create program
 * const created = await drillProgramService.create(data);
 *
 * // Get status counts
 * const counts = await drillProgramService.getStatusCounts();
 * ```
 */

export {
	drillProgramService,
	type DrillProgramFilters,
	type PaginatedResponse,
	type PaginationMeta,
} from "./drill-program.service";

// Re-export API types for convenience
export type {
	CreateDrillProgramDto,
	DrillProgram,
	UpdateDrillProgramDto,
} from "../../api/database/data-contracts";

console.log("[DRILL-PROGRAM] 📦 DrillProgram domain module loaded");
