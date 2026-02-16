/**
 * ActionHeaderComponent
 *
 * Reusable custom AG Grid header component with +/- action buttons.
 * Displays a "+" button to add rows and a "-" button to delete selected rows.
 * The "-" button is disabled when no rows are selected.
 *
 * @module drill-hole-data/components/ActionHeaderComponent
 */

import React, { useEffect, useState } from 'react';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import type { CustomHeaderProps } from 'ag-grid-react';

/**
 * Parameters passed to ActionHeaderComponent via headerComponentParams
 */
export interface ActionHeaderParams<T = any> {
	/** Called when + button is clicked */
	onAdd?: () => void;
	/** Called when - button is clicked. Receives selected rows. */
	onDelete?: (selectedRows: T[]) => void;
}

/**
 * Custom AG Grid header component for row actions.
 * Renders checkbox selection controls and +/- buttons.
 */
const ActionHeaderComponent: React.FC<CustomHeaderProps & ActionHeaderParams> = ({
	onAdd,
	onDelete,
	api,
}) => {
	console.log("[ActionHeaderComponent] 🎯 Rendering:", {
		hasOnAdd: !!onAdd,
		hasOnDelete: !!onDelete,
		hasApi: !!api,
	});

	const [hasSelectedRows, setHasSelectedRows] = useState(false);

	// Listen to selection changes to enable/disable the delete button
	useEffect(() => {
		if (!api) return;

		const updateSelectionState = () => {
			const selectedRows = api.getSelectedRows();
			setHasSelectedRows(selectedRows && selectedRows.length > 0);
		};

		// Initial state
		updateSelectionState();

		// Listen to selection events
		api.addEventListener('selectionChanged', updateSelectionState);

		return () => {
			api.removeEventListener('selectionChanged', updateSelectionState);
		};
	}, [api]);

	const handleAdd = () => {
		if (onAdd) {
			onAdd();
		}
	};

	const handleDelete = () => {
		if (onDelete && api) {
			const selectedRows = api.getSelectedRows();
			onDelete(selectedRows);
		}
	};

	return (
		<div
			style={{
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				gap: '2px',
				height: '100%',
			}}
		>
			<button
				onClick={handleAdd}
				title={onAdd ? 'Add row' : 'Read-only'}
				disabled={!onAdd}
				style={{
					background: 'none',
					border: 'none',
					cursor: onAdd ? 'pointer' : 'not-allowed',
					padding: '2px 4px',
					display: 'flex',
					alignItems: 'center',
					color: onAdd ? '#1890ff' : '#d9d9d9',
					fontSize: '14px',
				}}
				className="action-header-btn-add"
			>
				<PlusOutlined />
			</button>
			<button
				onClick={handleDelete}
				title={!onDelete ? 'Read-only' : hasSelectedRows ? 'Delete selected rows' : 'No rows selected'}
				disabled={!onDelete || !hasSelectedRows}
				style={{
					background: 'none',
					border: 'none',
					cursor: onDelete && hasSelectedRows ? 'pointer' : 'not-allowed',
					padding: '2px 4px',
					display: 'flex',
					alignItems: 'center',
					color: onDelete && hasSelectedRows ? '#ff4d4f' : '#d9d9d9',
					fontSize: '14px',
				}}
				className="action-header-btn-delete"
			>
				<MinusOutlined />
			</button>
		</div>
	);
};

export default ActionHeaderComponent;
