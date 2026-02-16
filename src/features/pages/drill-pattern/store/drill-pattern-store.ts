/**
 * DrillPattern Store
 *
 * Zustand state management for drill patterns.
 * Uses drillPatternService (which goes through dataLayer) for all data access.
 *
 * Refactored from Migrate/src/pages/drill-pattern/store/drill-pattern-store.ts
 * - Replaced direct apiClient calls with drillPatternService
 * - Follows existing store patterns (immer middleware)
 *
 * @module features/pages/drill-pattern/store
 */

import type {
	CreateDrillPatternDto,
	DrillPattern,
	DrillPatternFilters,
	PaginationMeta,
	UpdateDrillPatternDto,
} from "../../../../data-access/domain/drill-pattern";
import { drillPatternService } from "../../../../data-access/domain/drill-pattern";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface DrillPatternState {
	// State
	patterns: DrillPattern[];
	selectedPattern: DrillPattern | null;
	isLoading: boolean;
	isSaving: boolean;
	error: string | null;
	pagination: PaginationMeta;
	appliedFilters: DrillPatternFilters;
	searchQuery: string;
	programFilter: string | null;

	// Actions
	loadPatterns: (page?: number, take?: number) => Promise<void>;
	loadPatternById: (id: string) => Promise<void>;
	loadPatternsForProgram: (programId: string) => Promise<void>;
	createPattern: (data: CreateDrillPatternDto) => Promise<DrillPattern>;
	updatePattern: (id: string, data: UpdateDrillPatternDto) => Promise<DrillPattern>;
	deletePattern: (id: string) => Promise<void>;
	setFilters: (filters: DrillPatternFilters) => void;
	setSearchQuery: (query: string) => void;
	setProgramFilter: (programId: string | null) => void;
	applyFilters: () => Promise<void>;
	clearFilters: () => Promise<void>;
	setSelectedPattern: (pattern: DrillPattern | null) => void;
	refreshPatterns: () => Promise<void>;
	loadPage: (page: number, take: number) => Promise<void>;
}

export const useDrillPatternStore = create<DrillPatternState>()(
	immer((set, get) => ({
		// Initial state
		patterns: [],
		selectedPattern: null,
		isLoading: false,
		isSaving: false,
		error: null,
		pagination: {
			page: 1,
			take: 20,
			itemCount: 0,
			pageCount: 0,
			hasPreviousPage: false,
			hasNextPage: false,
		},
		appliedFilters: {},
		searchQuery: "",
		programFilter: null,

		// Actions
		loadPatterns: async (page = 1, take = 20) => {
			console.log("[drill-pattern-store] loadPatterns:", { page, take });
			set({ isLoading: true, error: null });
			try {
				const { appliedFilters, searchQuery, programFilter } = get();

				// Merge program filter into applied filters
				const filters: DrillPatternFilters = { ...appliedFilters };
				if (programFilter) {
					filters.drillProgram = programFilter;
				}

				const result = await drillPatternService.findAll(page, take, filters, searchQuery || undefined);

				set({
					patterns: result.data,
					pagination: result.meta,
					isLoading: false,
				});
			} catch (error: any) {
				console.error("[drill-pattern-store] loadPatterns error:", error);
				set({ error: error.message, isLoading: false });
			}
		},

		loadPatternById: async (id: string) => {
			console.log("[drill-pattern-store] loadPatternById:", id);
			set({ isLoading: true, error: null });
			try {
				const pattern = await drillPatternService.findOne(id);
				set({ selectedPattern: pattern, isLoading: false });
			} catch (error: any) {
				console.error("[drill-pattern-store] loadPatternById error:", error);
				set({ error: error.message, isLoading: false });
			}
		},

		loadPatternsForProgram: async (programId: string) => {
			console.log("[drill-pattern-store] loadPatternsForProgram:", programId);
			set({ programFilter: programId });
			await get().loadPatterns(1, get().pagination.take);
		},

		createPattern: async (data: CreateDrillPatternDto) => {
			console.log("[drill-pattern-store] createPattern");
			set({ isSaving: true, error: null });
			try {
				const pattern = await drillPatternService.create(data);
				set((state) => {
					state.patterns.unshift(pattern);
					state.isSaving = false;
				});
				return pattern;
			} catch (error: any) {
				console.error("[drill-pattern-store] createPattern error:", error);
				set({ error: error.message, isSaving: false });
				throw error;
			}
		},

		updatePattern: async (id: string, data: UpdateDrillPatternDto) => {
			console.log("[drill-pattern-store] updatePattern:", id);
			set({ isSaving: true, error: null });
			try {
				const pattern = await drillPatternService.update(id, data);
				set((state) => {
					const index = state.patterns.findIndex(p => p.DrillPatternId === id);
					if (index !== -1) {
						state.patterns[index] = pattern;
					}
					state.selectedPattern = pattern;
					state.isSaving = false;
				});
				return pattern;
			} catch (error: any) {
				console.error("[drill-pattern-store] updatePattern error:", error);
				set({ error: error.message, isSaving: false });
				throw error;
			}
		},

		deletePattern: async (id: string) => {
			console.log("[drill-pattern-store] deletePattern:", id);
			set({ isLoading: true, error: null });
			try {
				await drillPatternService.remove(id);
				set((state) => {
					state.patterns = state.patterns.filter(p => p.DrillPatternId !== id);
					state.isLoading = false;
				});
			} catch (error: any) {
				console.error("[drill-pattern-store] deletePattern error:", error);
				set({ error: error.message, isLoading: false });
				throw error;
			}
		},

		setFilters: (filters: DrillPatternFilters) => set({ appliedFilters: filters }),
		setSearchQuery: (query: string) => set({ searchQuery: query }),
		setProgramFilter: (programId: string | null) => set({ programFilter: programId }),

		applyFilters: async () => {
			await get().loadPatterns(1, get().pagination.take);
		},

		clearFilters: async () => {
			set({ appliedFilters: {}, searchQuery: "", programFilter: null });
			await get().loadPatterns(1, get().pagination.take);
		},

		setSelectedPattern: (pattern: DrillPattern | null) => set({ selectedPattern: pattern }),

		refreshPatterns: async () => {
			const { pagination } = get();
			await get().loadPatterns(pagination.page, pagination.take);
		},

		loadPage: async (page: number, take: number) => {
			await get().loadPatterns(page, take);
		},
	})),
);
