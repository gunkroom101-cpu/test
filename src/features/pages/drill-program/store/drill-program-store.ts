/**
 * DrillProgram Store
 *
 * Zustand state management for drill programs.
 * Uses drillProgramService (which goes through dataLayer) for all data access.
 *
 * Refactored from Migrate/src/pages/drill-program/store/drill-program-store.ts
 * - Replaced direct apiClient calls with drillProgramService
 * - Follows existing store patterns (immer middleware)
 *
 * @module features/pages/drill-program/store
 */

import type {
	CreateDrillProgramDto,
	DrillProgram,
	DrillProgramFilters,
	PaginationMeta,
	UpdateDrillProgramDto,
} from "../../../../data-access/domain/drill-program";
import { drillProgramService } from "../../../../data-access/domain/drill-program";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface DrillProgramState {
	// State
	programs: DrillProgram[];
	selectedProgram: DrillProgram | null;
	isLoading: boolean;
	isSaving: boolean;
	error: string | null;
	pagination: PaginationMeta;
	appliedFilters: DrillProgramFilters;
	searchQuery: string;

	// Actions
	loadPrograms: (page?: number, take?: number) => Promise<void>;
	loadProgramById: (id: string) => Promise<void>;
	createProgram: (data: CreateDrillProgramDto) => Promise<DrillProgram>;
	updateProgram: (id: string, data: UpdateDrillProgramDto) => Promise<DrillProgram>;
	deleteProgram: (id: string) => Promise<void>;
	setFilters: (filters: DrillProgramFilters) => void;
	setSearchQuery: (query: string) => void;
	applyFilters: () => Promise<void>;
	clearFilters: () => Promise<void>;
	setSelectedProgram: (program: DrillProgram | null) => void;
	refreshPrograms: () => Promise<void>;
	loadPage: (page: number, take: number) => Promise<void>;
}

export const useDrillProgramStore = create<DrillProgramState>()(
	immer((set, get) => ({
		// Initial state
		programs: [],
		selectedProgram: null,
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

		// Actions
		loadPrograms: async (page = 1, take = 20) => {
			console.log("[drill-program-store] loadPrograms:", { page, take });
			set({ isLoading: true, error: null });
			try {
				const { appliedFilters, searchQuery } = get();

				const result = await drillProgramService.findAll(
					page,
					take,
					Object.keys(appliedFilters).length > 0 ? appliedFilters : undefined,
					searchQuery || undefined,
				);

				set({
					programs: result.data,
					pagination: result.meta,
					isLoading: false,
				});
			} catch (error: any) {
				console.error("[drill-program-store] loadPrograms error:", error);
				set({ error: error.message, isLoading: false });
			}
		},

		loadProgramById: async (id: string) => {
			console.log("[drill-program-store] loadProgramById:", id);
			set({ isLoading: true, error: null });
			try {
				const program = await drillProgramService.findOne(id);
				set({ selectedProgram: program, isLoading: false });
			} catch (error: any) {
				console.error("[drill-program-store] loadProgramById error:", error);
				set({ error: error.message, isLoading: false });
			}
		},

		createProgram: async (data: CreateDrillProgramDto) => {
			console.log("[drill-program-store] createProgram");
			set({ isSaving: true, error: null });
			try {
				const program = await drillProgramService.create(data);
				set((state) => {
					state.programs.unshift(program);
					state.isSaving = false;
				});
				return program;
			} catch (error: any) {
				console.error("[drill-program-store] createProgram error:", error);
				set({ error: error.message, isSaving: false });
				throw error;
			}
		},

		updateProgram: async (id: string, data: UpdateDrillProgramDto) => {
			console.log("[drill-program-store] updateProgram:", id);
			set({ isSaving: true, error: null });
			try {
				const program = await drillProgramService.update(id, data);
				set((state) => {
					const index = state.programs.findIndex(p => p.DrillProgramId === id);
					if (index !== -1) {
						state.programs[index] = program;
					}
					state.selectedProgram = program;
					state.isSaving = false;
				});
				return program;
			} catch (error: any) {
				console.error("[drill-program-store] updateProgram error:", error);
				set({ error: error.message, isSaving: false });
				throw error;
			}
		},

		deleteProgram: async (id: string) => {
			console.log("[drill-program-store] deleteProgram:", id);
			set({ isLoading: true, error: null });
			try {
				await drillProgramService.remove(id);
				set((state) => {
					state.programs = state.programs.filter(p => p.DrillProgramId !== id);
					state.isLoading = false;
				});
			} catch (error: any) {
				console.error("[drill-program-store] deleteProgram error:", error);
				set({ error: error.message, isLoading: false });
				throw error;
			}
		},

		setFilters: (filters: DrillProgramFilters) => set({ appliedFilters: filters }),
		setSearchQuery: (query: string) => set({ searchQuery: query }),

		applyFilters: async () => {
			await get().loadPrograms(1, get().pagination.take);
		},

		clearFilters: async () => {
			set({ appliedFilters: {}, searchQuery: "" });
			await get().loadPrograms(1, get().pagination.take);
		},

		setSelectedProgram: (program: DrillProgram | null) => set({ selectedProgram: program }),

		refreshPrograms: async () => {
			const { pagination } = get();
			await get().loadPrograms(pagination.page, pagination.take);
		},

		loadPage: async (page: number, take: number) => {
			await get().loadPrograms(page, take);
		},
	})),
);
