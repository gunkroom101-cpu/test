/**
 * Drill-Hole-Data Layout
 *
 * Main layout component for drill-hole-data module.
 * Coordinates navigation, data loading, and view rendering.
 *
 * ARCHITECTURE:
 * - Loads drill hole data on mount using drillPlanId from route
 * - Manages tab and lens navigation
 * - Renders appropriate view based on active tab
 * - Provides drawer for row editing
 *
 * @module drill-hole-data
 */

import { Location, useParams } from "react-router-dom";
import React, { useCallback, useEffect, useState } from "react";

import { DrillHoleActionBar } from "./components/DrillHoleActionBar";
import { DrillingView } from "./views/DrillingView";
import { FormDrawerRouter } from "./drawers";
import { GeologyLogView } from "./views/GeologyLogView";
import { GeotechView } from "./views/GeotechView";
import { Modal } from "antd";
import { NavigationTabs } from "./components/NavigationTabs";
import { QAQCView } from "./views/QAQCView";
import { SamplingView } from "./views/SamplingView";
// Views
// import { DrillingView } from "../views/DrillingView
import { SignOffView } from "./views/SignOffView";
import { Spin } from "antd";
import { StoreDebugPanel } from "./components/StoreDebugPanel";
import { SummaryView } from "./views/SummaryView";
import { TitleBar } from "./components/TitleBar";
import { useDrillHoleDataStore } from "./store";
import { useUnsavedChangesGuard, useNavigationGuard } from "./hooks";

export const DrillHoleDataLayout: React.FC = () => {
	// ========================================================================
	// Route Parameters.
	// ========================================================================

	const { drillPlanId } = useParams<{ drillPlanId: string }>();

	console.log("[DrillHoleDataLayout] 🎯 Route params:", { drillPlanId });

	// ========================================================================
	// Store Selectors
	// ========================================================================

	const activeTab = useDrillHoleDataStore(state => state.activeTab);
	const isLoading = useDrillHoleDataStore(state => state.isLoading);
	const isLoaded = useDrillHoleDataStore(state => state.isLoaded);
	const error = useDrillHoleDataStore(state => state.error);
	const vwCollar = useDrillHoleDataStore(state => state.vwCollar);
	// const rigSetup = useDrillHoleDataStore(state => state.rigSetup);
	const vwDrillPlan = useDrillHoleDataStore(state => state.vwDrillPlan);
	const loadDrillHole = useDrillHoleDataStore(state => state.loadDrillHole);
	const unloadDrillHole = useDrillHoleDataStore(state => state.unloadDrillHole);
	const tabInitialized = useDrillHoleDataStore(state => state.tabInitialized);
	const markTabInitialized = useDrillHoleDataStore(state => state.markTabInitialized);
	const storeDrillPlanId = useDrillHoleDataStore(state => state.drillPlanId);

	// ========================================================================
	// Navigation Guard — warn on unsaved changes (browser close/refresh)
	// ========================================================================
	useUnsavedChangesGuard();
	
	// Navigation guard for in-app navigation with save option
	const {
		showModal,
		pendingLocation,
		handleStay,
		handleSaveAndStay,
		handleLeave
	} = useNavigationGuard();

	// ========================================================================
	// Data Loading
	// ========================================================================

	// Load drill hole data on mount or when drillPlanId changes
	useEffect(() => {
		if (drillPlanId) {
			console.log("[DrillHoleDataLayout] 🚀 Loading drill hole:", drillPlanId);
			loadDrillHole(drillPlanId);
		}

		// Cleanup on unmount
		return () => {
			console.log("[DrillHoleDataLayout] 🧹 Cleanup: unloading drill hole");
			unloadDrillHole();
		};
	}, [drillPlanId, loadDrillHole, unloadDrillHole]);


	// Mark focused tab initialized once; data remains in master store until form closes
	useEffect(() => {
		if (!tabInitialized[activeTab]) {
			console.log("[DrillHoleDataLayout] 📌 First focus for tab, marking initialized", { activeTab });
			markTabInitialized(activeTab);
		}
	}, [activeTab, tabInitialized, markTabInitialized]);

	// ========================================================================
	// Loading States
	// ========================================================================

	if (!drillPlanId) {
		return (
			<div className="flex items-center justify-center h-screen">
				<div className="text-center">
					<p className="text-red-500 text-lg font-bold">Missing Drill Plan ID</p>
					<p className="text-gray-500">No drillPlanId parameter in route</p>
				</div>
			</div>
		);
	}

	// Safety net: prevent rendering stale data from a previous drill hole.
	// When the route param changes but the store hasn't caught up yet,
	// show a loading spinner instead of content from the old hole.
	if (storeDrillPlanId !== drillPlanId) {
		return (
			<div className="flex items-center justify-center h-screen">
				<Spin size="large" tip="Loading drill hole data..." />
			</div>
		);
	}

	if (isLoading) {
		return (
			<div className="flex items-center justify-center h-screen">
				<Spin size="large" tip="Loading drill hole data..." />
			</div>
		);
	}

	if (error) {
		return (
			<div className="flex items-center justify-center h-screen">
				<div className="text-center">
					<p className="text-red-500 text-lg font-bold">Error Loading Drill Hole</p>
					<p className="text-gray-500">{error}</p>
				</div>
			</div>
		);
	}

	if (!isLoaded) {
		return (
			<div className="flex items-center justify-center h-screen">
				<div className="text-center">
					<p className="text-gray-500">No data loaded</p>
				</div>
			</div>
		);
	}

 


	const renderContent = () => {
		console.log(`[DrillHoleData] Rendering view for tab: ${activeTab}`);
		switch (activeTab) {
			case "Drilling":
				return <DrillingView />;
			case "Geology":
				return <GeologyLogView />;
			case "Geotech":
				return <GeotechView />;
			case "Sampling":
				return <SamplingView />;
			case "QAQC":
				return <QAQCView />;
			case "SignOff":
				return <SignOffView />;
			case "Summary":
				return <SummaryView />;
			default:
				return <div className="p-6">Unknown Tab</div>;
		}
	};

	// ========================================================================
	// Render Main Layout
	// ========================================================================

	return (
		<main className="flex-1 flex flex-col h-full relative overflow-hidden bg-[#f3f4f6]">
			{/* 1. Title Bar - Drill Hole Header (populated from real data) */}
			<TitleBar
				project={vwDrillPlan?.Project || "Unknown Project"}
				plan={vwDrillPlan?.PlannedHoleNm || "Unknown Plan"}
				holeId={vwDrillPlan?.HoleNm || vwDrillPlan?.PlannedHoleNm || 'N/A'}
				status={vwDrillPlan?.HoleStatus || "Unknown"}
				depth={{
					current: vwCollar?.TotalDepth || 0,
					planned: vwDrillPlan?.PlannedTotalDepth || 0,
				}}
				draftStatus={vwCollar?.RowStatus?.Description || "DRAFT"}
				modifiedTime={
					vwCollar?.ModifiedOnDt
						? new Date(vwCollar.ModifiedOnDt).toLocaleString()
						: "Unknown"
				}
				onChangeStatus={() => console.log("[TitleBar] Change Status action")}
				onDownload={() => console.log("[TitleBar] Download action")}
				onSync={() => console.log("[TitleBar] Sync action")}
			/>

			{/* 2. Navigation Tabs */}
			<NavigationTabs />

			{/* 3. Action Bar (Contextual could be dynamic, but static in mock) */}
			<DrillHoleActionBar />


			{/* 4. Main Content Area */}
			<div className="flex-grow overflow-hidden relative">
				{renderContent()}
			</div>

			{/* 5. Drawer */}
			<FormDrawerRouter />
			<StoreDebugPanel />
			{/* Navigation Guard Modal */}
			<Modal
				title="Unsaved Changes"
				open={showModal}
				onCancel={handleStay}
				footer={null}
				width={500}
				centered
			>
				<div className="space-y-4">
					<p className="text-lg">
						You have unsaved changes. What would you like to do?
					</p>
					
					<div className="flex gap-3 justify-end">
						<button
							onClick={handleStay}
							className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
						>
							Stay on Page
						</button>
						<button
							onClick={handleSaveAndStay}
							className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
						>
							Save & Stay
						</button>
						<button
							onClick={handleLeave}
							className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
						>
							Leave (Discard Changes)
						</button>
					</div>
				</div>
			</Modal>
		</main>
	);
};
