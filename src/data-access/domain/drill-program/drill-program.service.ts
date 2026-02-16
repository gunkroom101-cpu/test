/**
 * DrillProgram Service
 *
 * Business logic layer for DrillProgram operations.
 * All data operations go through the existing dataLayer (dbService)
 * which handles online/offline mode switching automatically.
 *
 * Architecture:
 * - Uses dataLayer from dbService.ts (the single interface to data)
 * - dataLayer handles OFFLINE (Dexie) / ONLINE (API) switching
 * - This service provides convenience queries and business logic
 * - Follows the same pattern as collarService.ts
 *
 * @module data-access/domain/drill-program
 */

import type {
	CreateDrillProgramDto,
	DrillProgram,
	UpdateDrillProgramDto,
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
 * Filter options for drill program queries
 */
export interface DrillProgramFilters {
	status?: string | string[];
	organization?: string;
	project?: string;
	contractor?: string;
	programType?: string;
	dateFrom?: Date;
	dateTo?: Date;
}

/**
 * DrillProgram Service
 * Wraps dataLayer methods with domain-specific convenience functions
 */
export const drillProgramService = {
	/**
	 * Find all drill programs with pagination, filtering, and search
	 *
	 * @param page - Page number (1-based)
	 * @param take - Items per page
	 * @param filters - Optional filter criteria
	 * @param search - Optional search text
	 * @returns Paginated drill programs
	 */
	async findAll(
		page: number = 1,
		take: number = 20,
		filters?: DrillProgramFilters,
		search?: string,
	): Promise<PaginatedResponse<DrillProgram>> {
		console.log("[DrillProgramService] findAll", { page, take, filters, search });

		try {
			const query: Record<string, any> = { page, take };

			if (search?.trim()) {
				query.search = search.trim();
			}

			// Build filters as JSON array for dataLayer
			const filterArray: Array<{ field: string; op: string; value: any }> = [];

			if (filters?.status) {
				const statuses = Array.isArray(filters.status)
					? filters.status
					: [filters.status];
				filterArray.push({ field: "Status", op: "in", value: statuses });
			}
			if (filters?.organization) {
				filterArray.push({ field: "Organization", op: "eq", value: filters.organization });
			}
			if (filters?.project) {
				filterArray.push({ field: "Project", op: "eq", value: filters.project });
			}
			if (filters?.contractor) {
				filterArray.push({ field: "Contractor", op: "eq", value: filters.contractor });
			}
			if (filters?.programType) {
				filterArray.push({ field: "ProgramType", op: "eq", value: filters.programType });
			}

			// Only active records
			filterArray.push({ field: "ActiveInd", op: "eq", value: true });

			if (filterArray.length > 0) {
				query.filters = JSON.stringify(filterArray);
			}

			const rawResult = await dataLayer.dynamicCrudControllerFindAll('DrillProgram', query);
			// dataLayer returns array in offline, paginated wrapper in online
			const programs = Array.isArray(rawResult) ? rawResult : (rawResult as any)?.data || [];

			console.log("[DrillProgramService] ✅ findAll returned", { count: programs.length });

			const itemCount = (rawResult as any)?.meta?.itemCount || programs.length;
			const pageCount = Math.ceil(itemCount / take);

			return {
				data: programs,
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
			console.error("[DrillProgramService] ❌ findAll failed", error);
			throw error;
		}
	},

	/**
	 * Fetch a single drill program by ID
	 *
	 * @param id - DrillProgram ID (GUID)
	 * @returns Drill program data
	 */
	async findOne(id: string): Promise<DrillProgram> {
		console.log("[DrillProgramService] findOne", { id });

		try {
			const program = await dataLayer.dynamicCrudControllerFindOne('DrillProgram', id);
			console.log("[DrillProgramService] ✅ findOne returned", { id });
			return program;
		} catch (error: any) {
			console.error("[DrillProgramService] ❌ findOne failed", { id, error });
			throw error;
		}
	},

	/**
	 * Create a new drill program
	 *
	 * @param data - Drill program creation data
	 * @returns Created drill program
	 */
	async create(data: CreateDrillProgramDto): Promise<DrillProgram> {
		console.log("[DrillProgramService] create", { data });

		try {
			const program = await dataLayer.dynamicCrudControllerCreate('DrillProgram', data);
			console.log("[DrillProgramService] ✅ Created program", {
				id: program?.DrillProgramId,
			});
			return program;
		} catch (error: any) {
			console.error("[DrillProgramService] ❌ create failed", error);
			throw error;
		}
	},

	/**
	 * Update an existing drill program
	 *
	 * @param id - DrillProgram ID to update
	 * @param data - Updated drill program data
	 * @returns Updated drill program
	 */
	async update(id: string, data: UpdateDrillProgramDto): Promise<DrillProgram> {
		console.log("[DrillProgramService] update", { id, data });

		try {
			const program = await dataLayer.dynamicCrudControllerUpdate('DrillProgram', id, data);
			console.log("[DrillProgramService] ✅ Updated program", { id });
			return program;
		} catch (error: any) {
			console.error("[DrillProgramService] ❌ update failed", { id, error });
			throw error;
		}
	},

	/**
	 * Delete a drill program (soft delete via ActiveInd=false)
	 *
	 * @param id - DrillProgram ID to delete
	 * @param program - Current program data (needed for offline soft delete)
	 */
	async remove(id: string, program?: DrillProgram): Promise<void> {
		console.log("[DrillProgramService] remove", { id });

		try {
			await dataLayer.dynamicCrudControllerRemove('DrillProgram', id);
			console.log("[DrillProgramService] ✅ Removed program", { id });
		} catch (error: any) {
			console.error("[DrillProgramService] ❌ remove failed", { id, error });
			throw error;
		}
	},

	/**
	 * Get status counts for all programs
	 * Fetches active programs and aggregates by status
	 *
	 * @returns Map of status to count
	 */
	async getStatusCounts(): Promise<Record<string, number>> {
		console.log("[DrillProgramService] getStatusCounts");

		try {
			const result = await dataLayer.dynamicCrudControllerFindAll('DrillProgram', {
				filters: JSON.stringify([
					{ field: "ActiveInd", op: "eq", value: true },
				]),
			});

			// Handle both array (offline) and paginated (online) responses
			const programs = Array.isArray(result) ? result : result?.data || [];
			const counts: Record<string, number> = {};
			programs.forEach((program) => {
				const status = program.Status || "Unknown";
				counts[status] = (counts[status] || 0) + 1;
			});

			return counts;
		} catch (error: any) {
			console.error("[DrillProgramService] ❌ getStatusCounts failed", error);
			return {};
		}
	},

	/**
	 * Find programs by organization
	 *
	 * @param organization - Organization code
	 * @returns Array of programs for the organization
	 */
	async findByOrganization(organization: string): Promise<DrillProgram[]> {
		console.log("[DrillProgramService] findByOrganization", { organization });

		const result = await dataLayer.dynamicCrudControllerFindAll('DrillProgram', {
			filters: JSON.stringify([
				{ field: "Organization", op: "eq", value: organization },
				{ field: "ActiveInd", op: "eq", value: true },
			]),
		});
		// Handle both array (offline) and paginated (online) responses
		if (Array.isArray(result)) return result;
		return result?.data || [];
	},

	/**
	 * Find programs by project
	 *
	 * @param project - Project name
	 * @returns Array of programs for the project
	 */
	async findByProject(project: string): Promise<DrillProgram[]> {
		console.log("[DrillProgramService] findByProject", { project });

		const result = await dataLayer.dynamicCrudControllerFindAll('DrillProgram', {
			filters: JSON.stringify([
				{ field: "Project", op: "eq", value: project },
				{ field: "ActiveInd", op: "eq", value: true },
			]),
		});
		// Handle both array (offline) and paginated (online) responses
		if (Array.isArray(result)) return result;
		return result?.data || [];
	},
};

console.log("[DRILL-PROGRAM-SERVICE] 🔧 DrillProgram service loaded (uses dataLayer)");
