/**
 * DrillPattern Domain Module
 *
 * Exports service and types for DrillPattern entity.
 * All data operations go through the dataLayer (dbService) which handles
 * online/offline mode switching automatically.
 *
 * @example
 * ```typescript
 * import { drillPatternService } from '@/data-access/domain/drill-pattern';
 *
 * // List patterns with pagination
 * const { data, meta } = await drillPatternService.findAll(1, 20);
 *
 * // Get single pattern
 * const pattern = await drillPatternService.findOne(id);
 *
 * // Create pattern
 * const created = await drillPatternService.create(data);
 *
 * // Get patterns for a program
 * const patterns = await drillPatternService.findByProgram(programId);
 * ```
 */

export {
	drillPatternService,
	type DrillPatternFilters,
	type PaginatedResponse,
	type PaginationMeta,
} from "./drill-pattern.service";

// Re-export API types for convenience
export type {
	CreateDrillPatternDto,
	DrillPattern,
	UpdateDrillPatternDto,
} from "../../api/database/data-contracts";

console.log("[DRILL-PATTERN] 📦 DrillPattern domain module loaded");
