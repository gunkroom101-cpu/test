/**
 * DrillPlan Zustand Store
 *
 * Central state management for DrillPlan workflow.
 * All data operations go through dataLayer (dbService.ts).
 *
 * Migrated from Migrate/src/pages/drill-plan/store/drill-plan-store.ts
 * - Replaced drillPlanService (direct API) → dataLayer
 * - Replaced statusTransitionService → dataLayer.Update
 * - Follows existing store patterns (immer + devtools middleware)
 *
 * @module features/pages/drill-plan/store
 */

import type { VwDrillPlan } from "../../../../data-access/api/database/data-contracts";
import { create } from "zustand";
import { dataLayer } from "../../../../data-access/services/dbService";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

// ============================================================================
// Types
// ============================================================================

export type DrillPlanFilterType = "all" | "planned" | "inprogress" | "completed" | "approved" | "cancelled";

export interface DrillPlanFilters {
	status?: string | string[];
	project?: string;
	target?: string;
	organization?: string;
}

export interface PaginationMeta {
	page: number;
	take: number;
	itemCount: number;
	pageCount: number;
	hasPreviousPage: boolean;
	hasNextPage: boolean;
}

// ============================================================================
// Store Interface
// ============================================================================

interface DrillPlanState {
	// Data
	plans: VwDrillPlan[];
	currentPlan: VwDrillPlan | null;
	pagination: PaginationMeta;

	// Filters
	activeFilter: DrillPlanFilterType;
	searchQuery: string;
	appliedFilters: DrillPlanFilters;

	// UI State
	selectedPlanIds: string[];
	isLoading: boolean;
	isSaving: boolean;
	error: string | null;

	// Actions - Data
	loadPlans: (page?: number, take?: number) => Promise<void>;
	loadPlanById: (planId: string) => Promise<void>;
	createPlan: (data: Partial<VwDrillPlan>) => Promise<VwDrillPlan>;
	updatePlan: (planId: string, data: Partial<VwDrillPlan>) => Promise<VwDrillPlan>;
	deletePlan: (planId: string) => Promise<void>;
	refreshPlans: () => Promise<void>;
	loadPage: (page: number, take: number) => Promise<void>;

	// Actions - Filters
	setActiveFilter: (filter: DrillPlanFilterType) => void;
	setSearchQuery: (query: string) => void;
	applyFilters: (filters: DrillPlanFilters) => void;
	clearFilters: () => void;

	// Actions - Selection
	selectPlan: (planId: string) => void;
	deselectPlan: (planId: string) => void;
	clearSelection: () => void;

	// Computed
	getFilteredPlans: () => VwDrillPlan[];
}

// ============================================================================
// Helper: Map filter type to HoleStatus values
// ============================================================================

function filterTypeToStatus(filterType: DrillPlanFilterType): string[] {
	switch (filterType) {
		case "planned": return ["Planned"];
		case "inprogress": return ["In progress"];
		case "completed": return ["Completed"];
		case "approved": return ["Approved"];
		case "cancelled": return ["Cancelled"];
		case "all":
		default: return [];
	}
}

// ============================================================================
// Store
// ============================================================================

export const useDrillPlanStore = create<DrillPlanState>()(
	devtools(
		immer((set, get) => ({
			// Initial state
			plans: [],
			currentPlan: null,
			pagination: {
				page: 1,
				take: 20,
				itemCount: 0,
				pageCount: 0,
				hasPreviousPage: false,
				hasNextPage: false,
			},
			activeFilter: "inprogress",
			searchQuery: "",
			appliedFilters: { status: "In progress" },
			selectedPlanIds: [],
			isLoading: false,
			isSaving: false,
			error: null,

			// Load all plans with pagination via dataLayer
			loadPlans: async (page = 1, take = 100) => {
				console.log("[drill-plan-store] loadPlans:", { page, take });
				set({ isLoading: true, error: null });
				try {
					const { appliedFilters, searchQuery } = get();

					// Build filter array for dataLayer
					const filterArray: Array<{ field: string; op: string; value: any }> = [];
					filterArray.push({ field: "ActiveInd", op: "eq", value: true });

					if (appliedFilters.status) {
						const statuses = Array.isArray(appliedFilters.status)
							? appliedFilters.status
							: [appliedFilters.status];
						if (statuses.length > 0) {
							filterArray.push({ field: "HoleStatus", op: "in", value: statuses });
						}
					}
					if (appliedFilters.project) {
						filterArray.push({ field: "Project", op: "eq", value: appliedFilters.project });
					}
					if (appliedFilters.organization) {
						filterArray.push({ field: "Organization", op: "eq", value: appliedFilters.organization });
					}

					const query: Record<string, any> = {
						page,
						take,
						filters: JSON.stringify(filterArray),
					};

					if (searchQuery?.trim()) {
						query.search = searchQuery.trim();
					}

					const rawResult = await dataLayer.dynamicCrudControllerFindAll('VwDrillPlan', query);
					// dataLayer returns array in offline, paginated wrapper in online
					const plans = Array.isArray(rawResult) ? rawResult : (rawResult as any)?.data || [];

					const itemCount = (rawResult as any)?.meta?.itemCount || plans.length;
					const pageCount = Math.ceil(itemCount / take);

					set({
						plans,
						pagination: {
							page,
							take,
							itemCount,
							pageCount,
							hasPreviousPage: page > 1,
							hasNextPage: page < pageCount,
						},
						isLoading: false,
					});
				} catch (error: any) {
					console.error("[drill-plan-store] loadPlans error:", error);
					set({ error: error.message, isLoading: false });
				}
			},

			loadPage: async (page: number, take: number) => {
				await get().loadPlans(page, take);
			},

			loadPlanById: async (planId: string) => {
				set({ isLoading: true, error: null });
				try {
					const plan = await dataLayer.dynamicCrudControllerFindOne('VwDrillPlan', planId);
					set({ currentPlan: plan, isLoading: false });
				} catch (error: any) {
					set({ error: error.message, isLoading: false });
				}
			},

			createPlan: async (data: Partial<VwDrillPlan>) => {
				set({ isSaving: true, error: null });
				try {
					const plan = await dataLayer.dynamicCrudControllerCreate('VwDrillPlan', data as VwDrillPlan);
					set((state) => {
						state.plans.unshift(plan);
						state.isSaving = false;
					});
					return plan;
				} catch (error: any) {
					set({ error: error.message, isSaving: false });
					throw error;
				}
			},

			updatePlan: async (planId: string, data: Partial<VwDrillPlan>) => {
				set({ isSaving: true, error: null });
				try {
					const plan = await dataLayer.dynamicCrudControllerUpdate('VwDrillPlan', planId, data as VwDrillPlan);
					set((state) => {
						const index = state.plans.findIndex(p => p.DrillPlanId === planId);
						if (index !== -1) state.plans[index] = plan;
						if (state.currentPlan?.DrillPlanId === planId) state.currentPlan = plan;
						state.isSaving = false;
					});
					return plan;
				} catch (error: any) {
					set({ error: error.message, isSaving: false });
					throw error;
				}
			},

			deletePlan: async (planId: string) => {
				set({ isSaving: true, error: null });
				try {
					await dataLayer.dynamicCrudControllerRemove('VwDrillPlan', planId);
					set((state) => {
						state.plans = state.plans.filter(p => p.DrillPlanId !== planId);
						if (state.currentPlan?.DrillPlanId === planId) state.currentPlan = null;
						state.isSaving = false;
					});
				} catch (error: any) {
					set({ error: error.message, isSaving: false });
					throw error;
				}
			},

			refreshPlans: async () => {
				const { pagination } = get();
				await get().loadPlans(pagination.page, pagination.take);
			},

			// Filter actions
			setActiveFilter: (filter: DrillPlanFilterType) => {
				const statuses = filterTypeToStatus(filter);
				set((state) => {
					state.activeFilter = filter;
					state.appliedFilters.status = statuses.length > 0 ? statuses : undefined;
				});
				get().loadPlans(1, get().pagination.take);
			},

			setSearchQuery: (query: string) => set({ searchQuery: query }),

			applyFilters: (filters: DrillPlanFilters) => {
				set({ appliedFilters: filters });
				get().loadPlans(1, get().pagination.take);
			},

			clearFilters: () => {
				set({ appliedFilters: {}, searchQuery: "", activeFilter: "all" });
				get().loadPlans(1, get().pagination.take);
			},

			// Selection
			selectPlan: (planId: string) => set((state) => {
				if (!state.selectedPlanIds.includes(planId)) {
					state.selectedPlanIds.push(planId);
				}
			}),

			deselectPlan: (planId: string) => set((state) => {
				state.selectedPlanIds = state.selectedPlanIds.filter(id => id !== planId);
			}),

			clearSelection: () => set({ selectedPlanIds: [] }),

			// Computed
			getFilteredPlans: () => {
				const { plans, activeFilter, searchQuery } = get();
				let filtered = plans;

				if (activeFilter !== "all") {
					const statuses = filterTypeToStatus(activeFilter);
					if (statuses.length > 0) {
						filtered = filtered.filter(p => statuses.includes(p.HoleStatus || ""));
					}
				}

				if (searchQuery?.trim()) {
					const q = searchQuery.toLowerCase();
					filtered = filtered.filter(p =>
						(p.HoleNm || "").toLowerCase().includes(q) ||
						(p.PlannedHoleNm || "").toLowerCase().includes(q) ||
						(p.Project || "").toLowerCase().includes(q) ||
						(p.Target || "").toLowerCase().includes(q),
					);
				}

				return filtered;
			},
		})),
		{ name: "DrillPlanStore" },
	),
);
