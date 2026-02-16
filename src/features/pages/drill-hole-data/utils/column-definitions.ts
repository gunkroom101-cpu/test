/**
 * AG Grid Column Definition Bundles
 *
 * Reusable column bundles that combine multiple related columns.
 * Reduces boilerplate and ensures consistency across grid sections.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/column-definitions.ts
 * No changes needed - pure AG Grid utilities with no data layer dependencies.
 *
 * @module drill-hole-data/utils
 */

import {
	createDateColumn,
	createDepthColumn,
	createPersonColumn,
	createTextAreaColumn,
} from "./column-factories";

import type { ColDef } from "ag-grid-enterprise";
import type { LookupOption } from "./column-factories";

/**
 * Common column bundles for geology and drilling sections
 */
export const COMMON_COLUMNS = {
	/** Depth interval columns (DepthFrom, DepthTo) */
	depthInterval: (isReadOnly = false): ColDef[] => [
		createDepthColumn("DepthFrom", isReadOnly),
		createDepthColumn("DepthTo", isReadOnly, "DepthFrom"),
	],

	/** Date range columns (StartDt, EndDt) */
	dateRange: (isReadOnly = false): ColDef[] => [
		createDateColumn("StartDt", "Start Date", isReadOnly),
		createDateColumn("EndDt", "End Date", isReadOnly),
	],

	/** Drill personnel columns (Driller1, Driller2) */
	drillPersonnel: (persons: LookupOption[], isReadOnly = false): ColDef[] => [
		createPersonColumn("Driller1", "Driller 1", persons, isReadOnly),
		createPersonColumn("Driller2", "Driller 2", persons, isReadOnly),
	],

	/** Geology personnel columns (Geologist1, Geologist2) */
	geologyPersonnel: (persons: LookupOption[], isReadOnly = false): ColDef[] => [
		createPersonColumn("Geologist1", "Geologist 1", persons, isReadOnly),
		createPersonColumn("Geologist2", "Geologist 2", persons, isReadOnly),
	],

	/** Single person column */
	person: (field: string, headerName: string, persons: LookupOption[], isReadOnly = false): ColDef =>
		createPersonColumn(field, headerName, persons, isReadOnly),

	/** Single date column */
	date: (field: string, headerName: string, isReadOnly = false): ColDef =>
		createDateColumn(field, headerName, isReadOnly),

	/** Comments column */
	comments: (isReadOnly = false): ColDef =>
		createTextAreaColumn("Comments", "Comments", isReadOnly),
};
