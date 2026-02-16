/**
 * Action Column Utility
 *
 * Factory function to create a reusable action column definition for AG Grid.
 * The column includes:
 * - Checkbox selection in row cells
 * - Custom header with +/- action buttons
 *
 * Usage:
 * ```tsx
 * const columns = [
 *   createActionColumn({
 *     onAdd: () => { add row },
 *     onDelete: (rows) => { delete rows }
 *   }),
 *   ...otherColumns
 * ];
 * ```
 *
 * @module drill-hole-data/utils/action-column
 */

import ActionHeaderComponent, { ActionHeaderParams } from '../components/ActionHeaderComponent';

import type { ColDef } from 'ag-grid-enterprise';

/**
 * Create an action column definition with checkbox selection and +/- buttons.
 *
 * @param params - Callbacks for add and delete actions
 * @returns ColDef for the action column
 */
export function createActionColumn<T = any>(
	params: ActionHeaderParams<T>
): ColDef<T> {
	return {
		colId: 'actions',
		headerName: '',
		width: 60,
		maxWidth: 60,
		minWidth: 60,
		pinned: 'left',
		lockPosition: 'left',
		headerComponent: ActionHeaderComponent,
		headerComponentParams: params,
		checkboxSelection: true,
		headerCheckboxSelection: false,
		sortable: false,
		filter: false,
		editable: false,
		resizable: false,
		suppressMovable: true,
		suppressHeaderFilterButton: true,
	};
}
