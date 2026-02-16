/**
 * DrillPattern Service
 *
 * Business logic layer for DrillPattern operations.
 * All data operations go through the existing dataLayer (dbService)
 * which handles online/offline mode switching automatically.
 *
 * Architecture:
 * - Uses dataLayer from dbService.ts (the single interface to data)
 * - dataLayer handles OFFLINE (Dexie) / ONLINE (API) switching
 * - This service provides convenience queries and business logic
 * - Follows the same pattern as collarService.ts
 *
 * @module data-access/domain/drill-pattern
 */

import type {
	CreateDrillPatternDto,
	DrillPattern,
	UpdateDrillPatternDto,
} from "../../api/database/data-contracts";
import { dataLayer } from "../../services/dbService";

/**
 * Pagination metadata structure (consistent with drill-plan)
 */
export interface PaginationMeta {
	page: number;
	take: number;
	itemCount: number;
	pageCount: number;
	hasPreviousPage: boolean;
	hasNextPage: boolean;
}

/**
 * Paginated response structure
 */
export interface PaginatedResponse<T> {
	data: T[];
	meta: PaginationMeta;
}

/**
 * Filter options for drill pattern queries
 */
export interface DrillPatternFilters {
	drillProgram?: string | string[];
	organization?: string;
	target?: string;
	patternType?: string;
	dateFrom?: Date;
	dateTo?: Date;
}

/**
 * DrillPattern Service
 * Wraps dataLayer methods with domain-specific convenience functions
 */
export const drillPatternService = {
	/**
	 * Find all drill patterns with pagination, filtering, and search
	 *
	 * @param page - Page number (1-based)
	 * @param take - Items per page
	 * @param filters - Optional filter criteria
	 * @param search - Optional search text
	 * @returns Paginated drill patterns
	 */
	async findAll(
		page: number = 1,
		take: number = 20,
		filters?: DrillPatternFilters,
		search?: string,
	): Promise<PaginatedResponse<DrillPattern>> {
		console.log("[DrillPatternService] findAll", { page, take, filters, search });

		try {
			const query: Record<string, any> = { page, take };

			if (search?.trim()) {
				query.search = search.trim();
			}

			// Build filters as JSON array for dataLayer
			const filterArray: Array<{ field: string; op: string; value: any }> = [];

			if (filters?.drillProgram) {
				const programs = Array.isArray(filters.drillProgram)
					? filters.drillProgram
					: [filters.drillProgram];
				filterArray.push({ field: "DrillProgram", op: "in", value: programs });
			}
			if (filters?.organization) {
				filterArray.push({ field: "Organization", op: "eq", value: filters.organization });
			}
			if (filters?.target) {
				filterArray.push({ field: "Target", op: "eq", value: filters.target });
			}
			if (filters?.patternType) {
				filterArray.push({ field: "DrillPatternType", op: "eq", value: filters.patternType });
			}

			// Only active records
			filterArray.push({ field: "ActiveInd", op: "eq", value: true });

			if (filterArray.length > 0) {
				query.filters = JSON.stringify(filterArray);
			}

			const rawResult = await dataLayer.dynamicCrudControllerFindAll('DrillPattern', query);
			// dataLayer returns array in offline, paginated wrapper in online
			const patterns = Array.isArray(rawResult) ? rawResult : (rawResult as any)?.data || [];

			console.log("[DrillPatternService] ✅ findAll returned", { count: patterns.length });

			const itemCount = (rawResult as any)?.meta?.itemCount || patterns.length;
			const pageCount = Math.ceil(itemCount / take);

			return {
				data: patterns,
				meta: {
					page,
					take,
					itemCount,
					pageCount,
					hasPreviousPage: page > 1,
					hasNextPage: page < pageCount,
				},
			};
		} catch (error: any) {
			console.error("[DrillPatternService] ❌ findAll failed", error);
			throw error;
		}
	},

	/**
	 * Fetch a single drill pattern by ID
	 *
	 * @param id - DrillPattern ID (GUID)
	 * @returns Drill pattern data
	 */
	async findOne(id: string): Promise<DrillPattern> {
		console.log("[DrillPatternService] findOne", { id });

		try {
			const pattern = await dataLayer.dynamicCrudControllerFindOne('DrillPattern', id);
			console.log("[DrillPatternService] ✅ findOne returned", { id });
			return pattern;
		} catch (error: any) {
			console.error("[DrillPatternService] ❌ findOne failed", { id, error });
			throw error;
		}
	},

	/**
	 * Create a new drill pattern
	 *
	 * @param data - Drill pattern creation data
	 * @returns Created drill pattern
	 */
	async create(data: CreateDrillPatternDto): Promise<DrillPattern> {
		console.log("[DrillPatternService] create", { data });

		try {
			const pattern = await dataLayer.dynamicCrudControllerCreate('DrillPattern', data);
			console.log("[DrillPatternService] ✅ Created pattern", {
				id: pattern?.DrillPatternId,
			});
			return pattern;
		} catch (error: any) {
			console.error("[DrillPatternService] ❌ create failed", error);
			throw error;
		}
	},

	/**
	 * Update an existing drill pattern
	 *
	 * @param id - DrillPattern ID to update
	 * @param data - Updated drill pattern data
	 * @returns Updated drill pattern
	 */
	async update(id: string, data: UpdateDrillPatternDto): Promise<DrillPattern> {
		console.log("[DrillPatternService] update", { id, data });

		try {
			const pattern = await dataLayer.dynamicCrudControllerUpdate('DrillPattern', id, data);
			console.log("[DrillPatternService] ✅ Updated pattern", { id });
			return pattern;
		} catch (error: any) {
			console.error("[DrillPatternService] ❌ update failed", { id, error });
			throw error;
		}
	},

	/**
	 * Delete a drill pattern (soft delete via ActiveInd=false)
	 *
	 * @param id - DrillPattern ID to delete
	 * @param pattern - Current pattern data (needed for offline soft delete)
	 */
	async remove(id: string, pattern?: DrillPattern): Promise<void> {
		console.log("[DrillPatternService] remove", { id });

		try {
			await dataLayer.dynamicCrudControllerRemove('DrillPattern', id);
			console.log("[DrillPatternService] ✅ Removed pattern", { id });
		} catch (error: any) {
			console.error("[DrillPatternService] ❌ remove failed", { id, error });
			throw error;
		}
	},

	/**
	 * Find patterns for a specific drill program
	 *
	 * @param programId - DrillProgram identifier
	 * @returns Array of patterns for the program
	 */
	async findByProgram(programId: string): Promise<DrillPattern[]> {
		console.log("[DrillPatternService] findByProgram", { programId });

		const result = await dataLayer.dynamicCrudControllerFindAll('DrillPattern', {
			filters: JSON.stringify([
				{ field: "DrillProgram", op: "eq", value: programId },
				{ field: "ActiveInd", op: "eq", value: true },
			]),
		});
		// Handle both array (offline) and paginated (online) responses
		if (Array.isArray(result)) return result;
		return result?.data || [];
	},

	/**
	 * Find patterns by organization
	 *
	 * @param organization - Organization code
	 * @returns Array of patterns for the organization
	 */
	async findByOrganization(organization: string): Promise<DrillPattern[]> {
		console.log("[DrillPatternService] findByOrganization", { organization });

		const result = await dataLayer.dynamicCrudControllerFindAll('DrillPattern', {
			filters: JSON.stringify([
				{ field: "Organization", op: "eq", value: organization },
				{ field: "ActiveInd", op: "eq", value: true },
			]),
		});
		// Handle both array (offline) and paginated (online) responses
		if (Array.isArray(result)) return result;
		return result?.data || [];
	},
};

console.log("[DRILL-PATTERN-SERVICE] 🔧 DrillPattern service loaded (uses dataLayer)");
