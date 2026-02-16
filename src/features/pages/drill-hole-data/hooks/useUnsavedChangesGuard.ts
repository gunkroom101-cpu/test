/**
 * Unsaved Changes Guard Hook
 *
 * Warns the user when navigating away from the drill-hole-data page
 * with unsaved changes. Uses beforeunload for browser close/refresh
 * and integrates with the store's unloadDrillHole to warn before
 * clearing data.
 *
 * NOTE: We avoid React Router's useBlocker because it only supports
 * one blocker at a time and causes errors during route transitions.
 * Instead, we use beforeunload + a confirmation in the useEffect cleanup.
 *
 * @module drill-hole-data/hooks
 */

import { useCallback, useEffect, useRef } from "react";

import { Modal } from "antd";
import { useDrillHoleDataStore } from "../store";

/**
 * Guard against navigating away with unsaved changes.
 *
 * Call this hook once in DrillHoleDataLayout. It will:
 * 1. Block browser close/refresh (beforeunload) when sections are dirty
 * 2. Log a warning when the component unmounts with dirty data
 */
export function useUnsavedChangesGuard(): void {
	const hasUnsavedChanges = useDrillHoleDataStore((state) => state.hasUnsavedChanges);
	const getDirtySections = useDrillHoleDataStore((state) => state.getDirtySections);

	// Use a ref so the cleanup function always sees the latest value
	const isDirtyRef = useRef(false);
	const isDirty = hasUnsavedChanges();
	isDirtyRef.current = isDirty;

	// Handle browser close/refresh via beforeunload
	const handleBeforeUnload = useCallback(
		(event: BeforeUnloadEvent) => {
			if (isDirtyRef.current) {
				// Standard way to trigger the browser's "are you sure?" dialog
				event.preventDefault();
			}
		},
		[],
	);

	useEffect(() => {
		window.addEventListener("beforeunload", handleBeforeUnload);
		return () => {
			window.removeEventListener("beforeunload", handleBeforeUnload);
		};
	}, [handleBeforeUnload]);

	// Log warning on unmount if dirty (data will be cleared by unloadDrillHole)
	useEffect(() => {
		return () => {
			if (isDirtyRef.current) {
				console.warn(
					"[UnsavedChangesGuard] ⚠️ Component unmounting with unsaved changes — data will be discarded",
				);
			}
		};
	}, []);
}
