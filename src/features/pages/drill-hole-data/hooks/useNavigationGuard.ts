/**
 * Navigation Guard Hook
 *
 * Warns users when navigating away from drill-hole-data with unsaved changes.
 * Provides options to: Stay, Save & Stay, or Leave.
 * 
 * This hook integrates with the existing store's hasUnsavedChanges functionality
 * and provides a better user experience than the previous useNavigationBlocker.
 *
 * @module drill-hole-data/hooks
 */

import { useCallback, useEffect, useState } from "react";
import { useBlocker, useNavigate } from "react-router-dom";

import { Modal } from "antd";
import { useDrillHoleDataStore } from "../store";

interface UseNavigationGuardReturn {
	// Modal state
	showModal: boolean;
	pendingLocation: string | null;
	
	// Modal actions
	handleStay: () => void;
	handleSaveAndStay: () => Promise<void>;
	handleLeave: () => void;
}

export function useNavigationGuard(): UseNavigationGuardReturn {
	const [showModal, setShowModal] = useState(false);
	const [pendingLocation, setPendingLocation] = useState<string | null>(null);
	const [isSaving, setIsSaving] = useState(false);

	const hasUnsavedChanges = useDrillHoleDataStore(state => state.hasUnsavedChanges);
	const getDirtySections = useDrillHoleDataStore(state => state.getDirtySections);
	const saveSection = useDrillHoleDataStore(state => state.saveSection);
	
	const navigate = useNavigate();

	// Use React Router's useBlocker to intercept navigation
	const blocker = useBlocker(({ currentLocation, nextLocation }) => {
		// Only block if there are unsaved changes and we're navigating to a different path
		return hasUnsavedChanges() && currentLocation.pathname !== nextLocation.pathname;
	});

	// Handle blocker state changes
	useEffect(() => {
		if (blocker.state === "blocked" && blocker.location) {
			setShowModal(true);
			setPendingLocation(blocker.location.pathname);
		}
	}, [blocker.state, blocker.location]);

	// Handle staying on the current page
	const handleStay = useCallback(() => {
		setShowModal(false);
		setPendingLocation(null);
		// Reset the blocker to allow future navigation attempts
		if (blocker.state === "blocked") {
			(blocker as any).reset?.();
		}
	}, [blocker]);

	// Handle saving changes and staying on the page
	const handleSaveAndStay = useCallback(async () => {
		setIsSaving(true);
		
		try {
			const dirtySections = getDirtySections();
			console.log("[NavigationGuard] Saving dirty sections:", dirtySections);
			
			// Save all dirty sections
			const savePromises = dirtySections.map(async (sectionKey) => {
				console.log(`[NavigationGuard] Saving section: ${sectionKey}`);
				const result = await saveSection(sectionKey);
				if (!result.success) {
					throw new Error(`Failed to save ${sectionKey}: ${result.message}`);
				}
				return result;
			});

			await Promise.all(savePromises);
			
			console.log("[NavigationGuard] All sections saved successfully");
			Modal.success({
				title: 'Changes Saved',
				content: 'All your changes have been saved successfully.',
				onOk: () => {
					setShowModal(false);
					setPendingLocation(null);
					setIsSaving(false);
					// Reset the blocker after successful save
					if (blocker.state === "blocked") {
						(blocker as any).reset?.();
					}
				}
			});
			
		} catch (error) {
			console.error("[NavigationGuard] Error saving sections:", error);
			Modal.error({
				title: 'Save Failed',
				content: `Failed to save changes: ${error instanceof Error ? error.message : 'Unknown error'}`,
				onOk: () => {
					setIsSaving(false);
				}
			});
		}
	}, [getDirtySections, saveSection, blocker]);

	// Handle leaving the page (discarding changes)
	const handleLeave = useCallback(() => {
		setShowModal(false);
		setPendingLocation(null);
		setIsSaving(false);
		
		// Proceed with navigation
		if (blocker.state === "blocked" && pendingLocation) {
			(blocker as any).proceed?.();
		}
	}, [blocker, pendingLocation]);

	return {
		showModal,
		pendingLocation,
		handleStay,
		handleSaveAndStay,
		handleLeave
	};
}