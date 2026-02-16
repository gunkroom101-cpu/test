/**
 * FormDrawer Component
 *
 * Generic resizable AntD Drawer wrapper for create/edit forms.
 * Provides:
 * - Resizable via AntD `resizable` prop
 * - Dirty-guard on close (prompts if unsaved changes)
 * - Footer with Cancel / Save buttons
 * - Dimmed mask
 * - Plain text title (no icons)
 * - destroyOnClose for clean form state
 *
 * @module shared/components/FormDrawer
 */

import { Button, Drawer, Modal } from "antd";
import React, { useCallback, useState } from "react";

import type { FormDrawerProps } from "./FormDrawer.types";

export const FormDrawer: React.FC<FormDrawerProps> = ({
	open,
	onClose,
	onSave,
	title,
	isDirty,
	isValid,
	isSaving = false,
	initialSize = 520,
	children,
}) => {
	/**
	 * Guard close: if form is dirty, confirm before closing.
	 */
	const handleClose = useCallback(() => {
		if (isDirty) {
			Modal.confirm({
				title: "Unsaved Changes",
				content: "You have unsaved changes. Are you sure you want to close without saving?",
				okText: "Discard Changes",
				okType: "danger",
				cancelText: "Keep Editing",
				onOk: () => onClose(),
			});
		} else {
			onClose();
		}
	}, [isDirty, onClose]);

	const handleSave = useCallback(() => {
		onSave();
	}, [onSave]);
	const [size, setSize] = useState(800);

	return (
		<Drawer
			title={title}
			placement="right"
			open={open}
			onClose={handleClose}
			width={initialSize}
			destroyOnClose
			mask={true}
			size={size}
			resizable={{
				onResize: (newSize: React.SetStateAction<number>) => setSize(newSize),
			}}
			maskClosable={false}
			footer={
				<div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
					<Button onClick={handleClose} disabled={isSaving}>
						Cancel
					</Button>
					<Button
						type="primary"
						onClick={handleSave}
						disabled={!isDirty || isSaving}
						loading={isSaving}
					>
						Save Changes
					</Button>
				</div>
			}
			styles={{
				body: { paddingBottom: 80 },
			}}
		>
			{children}
		</Drawer>
	);
};

export default FormDrawer;
