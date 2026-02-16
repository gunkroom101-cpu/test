/**
 * AG Grid Context Menu Factory
 *
 * Centralized context menu logic for drill hole grids.
 * Provides consistent menu options across all sections.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/grid-context-menu.ts
 * No changes needed - pure AG Grid utilities with no data layer dependencies.
 *
 * @module drill-hole-data/utils
 */

import type { GetContextMenuItemsParams, MenuItemDef } from "ag-grid-enterprise";

export interface ContextMenuConfig {
	allowInsert?: boolean;
	allowDelete?: boolean;
	allowMultiCellDelete?: boolean;
	customItems?: <T>(params: GetContextMenuItemsParams<T>) => (MenuItemDef | string)[];
	customItemsFirst?: boolean;
}

export interface ContextMenuHandlers {
	onInsertRow?: (index: number) => void;
	onDeleteRows?: () => void;
	onDeleteRowAt?: (startIndex: number, endIndex: number) => void;
	onUnDeleteRowAt?: (startIndex: number, endIndex: number) => void;
}

/**
 * Creates a context menu function for AG Grid
 */
export function createContextMenu<T>(
	config: ContextMenuConfig,
	handlers: ContextMenuHandlers,
) {
	return (params: GetContextMenuItemsParams<T>): (MenuItemDef | string)[] => {
		const menuItems: (MenuItemDef | string)[] = [];
		const rowIndex = params.node?.rowIndex ?? 0;

		// Custom items first
		if (config.customItemsFirst && config.customItems) {
			menuItems.push(...config.customItems(params));
			if (menuItems.length > 0) menuItems.push("separator");
		}

		// Insert row options
		if (config.allowInsert && handlers.onInsertRow) {
			menuItems.push(
				{
					name: "Insert Row Above",
					action: () => handlers.onInsertRow!(rowIndex),
					icon: '<span class="ag-icon ag-icon-plus"></span>',
				},
				{
					name: "Insert Row Below",
					action: () => handlers.onInsertRow!(rowIndex + 1),
					icon: '<span class="ag-icon ag-icon-plus"></span>',
				},
				"separator",
			);
		}

		// Delete row option
		if (config.allowDelete) {
			if (handlers.onDeleteRowAt) {
				menuItems.push({
					name: "Delete Row",
					action: () => handlers.onDeleteRowAt!(rowIndex, rowIndex),
					icon: '<span class="ag-icon ag-icon-minus"></span>',
				});
			} else if (handlers.onDeleteRows) {
				menuItems.push({
					name: "Delete Selected",
					action: () => handlers.onDeleteRows!(),
					icon: '<span class="ag-icon ag-icon-minus"></span>',
				});
			}
		}

		// Undelete
		if (handlers.onUnDeleteRowAt && (params.node?.data as any)?.ActiveInd === false) {
			menuItems.push({
				name: "Restore Row",
				action: () => handlers.onUnDeleteRowAt!(rowIndex, rowIndex),
				icon: '<span class="ag-icon ag-icon-undo"></span>',
			});
		}

		// Custom items at end
		if (!config.customItemsFirst && config.customItems) {
			const customMenuItems = config.customItems(params);
			if (customMenuItems.length > 0 && menuItems.length > 0) {
				menuItems.push("separator");
			}
			menuItems.push(...customMenuItems);
		}

		// Add separator and default items
		if (menuItems.length > 0) {
			menuItems.push("separator");
		}
		if (params.defaultItems) {
			menuItems.push(...params.defaultItems);
		}

		return menuItems;
	};
}
