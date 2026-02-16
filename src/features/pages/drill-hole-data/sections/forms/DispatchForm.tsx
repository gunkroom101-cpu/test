/**
 * DispatchForm Component
 *
 * Manages sample dispatches to laboratories with form generation.
 *
 * Migrated from Migrate/src/pages/drill-hole/sections/DispatchSection.tsx
 * - Replaced LookupResolver with useLookups hook
 * - Replaced direct store access with drill-hole-data-store
 * - Uses labDispatchService (dataLayer) for all data operations
 * - Uses useLookups for dropdown options
 * - Follows existing form section patterns (CollarCoordinateForm, RigSetupFormView)
 *
 * FEATURES:
 * - List view of all dispatches for current drill hole
 * - Detail view for creating/editing dispatches
 * - Sample selection using labDispatchService.getEligibleSamples()
 * - Status workflow management
 *
 * @module drill-hole-data/sections/forms
 */

import { App, Button, Card, Col, Collapse, DatePicker, Descriptions, Form, Input, Modal, Row, Space, Statistic } from "antd";
import {
	ArrowLeftOutlined,
	FileTextOutlined,
	PlusOutlined,
	PrinterOutlined,
	UploadOutlined,
} from "@ant-design/icons";
import type { ColDef, SelectionChangedEvent } from "ag-grid-enterprise";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
	SpGetLabDispatchByCollar,
	SpGetSamplesForDispatch,
} from "../../../../../data-access/api/database/data-contracts";

import { AgGridReact } from "ag-grid-react";
import { ImportModal } from "../../components/ImportModal";
import dayjs from "dayjs";
import { labDispatchService } from "../../../../../data-access/domain/lab-dispatch";
import { useDrillHoleDataStore } from "../../store";
import { useLookups } from "../../../../../data-access/hooks/useLookups";

const { Panel } = Collapse;
const { TextArea } = Input;

/**
 * DispatchForm Component
 *
 * Main dispatch management interface with list/detail views.
 * All data access goes through labDispatchService → dataLayer.
 */
export const DispatchForm: React.FC = () => {
	// ============================================================================
	// Store Integration
	// ============================================================================

	const drillPlanId = useDrillHoleDataStore(state => state.drillPlanId);
	const vwCollar = useDrillHoleDataStore(state => state.vwCollar);
	const vwDrillPlan = useDrillHoleDataStore(state => state.vwDrillPlan);
	const storeIsLoaded = useDrillHoleDataStore(state => state.isLoaded);
	const storeIsLoading = useDrillHoleDataStore(state => state.isLoading);

	const { message } = App.useApp();
	const { Company } = useLookups();

	// Log store state changes
	useEffect(() => {
		console.log("[DispatchForm] Store state changed:", {
			drillPlanId,
			storeIsLoading,
			storeIsLoaded,
			hasVwCollar: !!vwCollar,
			vwCollarId: vwCollar?.CollarId,
			organization: vwCollar?.Organization,
		});
	}, [drillPlanId, storeIsLoading, storeIsLoaded, vwCollar]);

	// Lab options from Company lookup filtered by type
	const labOptions = useMemo(() => {
		return Company.filter((c: any) => c.CompanyType === "Lab" || c.label?.includes("Lab"));
	}, [Company]);

	// ============================================================================
	// Local State
	// ============================================================================

	const [viewMode, setViewMode] = useState<"list" | "detail">("list");
	const [dispatches, setDispatches] = useState<SpGetLabDispatchByCollar[]>([]);
	const [currentDispatch, setCurrentDispatch] = useState<SpGetLabDispatchByCollar | null>(null);
	const [eligibleSamples, setEligibleSamples] = useState<SpGetSamplesForDispatch[]>([]);
	const [selectedSamples, setSelectedSamples] = useState<SpGetSamplesForDispatch[]>([]);
	const [showSampleSelector, setShowSampleSelector] = useState(false);
	const [showPrintPreview, setShowPrintPreview] = useState(false);
	const [showImportModal, setShowImportModal] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	// ============================================================================
	// Data Loading - Uses labDispatchService
	// ============================================================================

	const collarId = vwCollar?.CollarId;
	const organization = vwCollar?.Organization || "";

	// Load dispatches for current collar
	useEffect(() => {
		console.log("[DispatchForm] useEffect - loading dispatches for collarId:", collarId, "organization:", organization);
		if (!collarId || !organization) {
			console.log("[DispatchForm] Skipping dispatch load - missing collarId or organization");
			return;
		}

		const loadDispatches = async () => {
			setIsLoading(true);
			try {
				console.log("[DispatchForm] Fetching dispatches...");
				const result = await labDispatchService.getDispatchesByCollar({
					collarId,
					organization,
				});
				console.log("[DispatchForm] Loaded dispatches:", result.length, result);
				setDispatches(result);
			} catch (error: any) {
				console.error("[DispatchForm] Failed to load dispatches:", error);
				console.error("[DispatchForm] Error stack:", error.stack);
				message.error("Failed to load dispatches");
			} finally {
				setIsLoading(false);
			}
		};

		loadDispatches();
	}, [collarId, organization, message]);

	// ============================================================================
	// Handlers - Navigation
	// ============================================================================

	const handleBackToList = useCallback(() => {
		setCurrentDispatch(null);
		setViewMode("list");
		setSelectedSamples([]);
	}, []);

	const handleSelectDispatch = useCallback((dispatch: SpGetLabDispatchByCollar) => {
		setCurrentDispatch(dispatch);
		setViewMode("detail");
	}, []);

	// ============================================================================
	// Handlers - Dispatch Operations
	// ============================================================================

	const handleCreateNewDispatch = useCallback(async () => {
		console.log("[DispatchForm] +New Dispatch button clicked");
		console.log("[DispatchForm] collarId:", collarId);
		console.log("[DispatchForm] organization:", organization);
		console.log("[DispatchForm] vwCollar:", vwCollar);

		if (!collarId || !organization) {
			console.error("[DispatchForm] Missing collarId or organization - cannot proceed");
			console.error("[DispatchForm] collarId:", collarId, "organization:", organization);
			message.error("Missing collar information. Please select a valid collar.");
			return;
		}

		try {
			console.log("[DispatchForm] Loading eligible samples...");
			// Load eligible samples
			const samples = await labDispatchService.getEligibleSamples({
				collarId,
				organization,
				includeAlreadyDispatched: false,
			});
			console.log("[DispatchForm] Got eligible samples:", samples.length);
			console.log("[DispatchForm] Sample data:", samples);

			setEligibleSamples(samples);
			setShowSampleSelector(true);
			setSelectedSamples([]);
			console.log("[DispatchForm] Modal should now be visible");
		} catch (error: any) {
			console.error("[DispatchForm] Failed to load eligible samples:", error);
			console.error("[DispatchForm] Error details:", error.message, error.stack);
			message.error("Failed to load eligible samples");
		}
	}, [collarId, organization, message, vwCollar]);

	const handleSampleSelectionConfirm = useCallback(async () => {
		if (selectedSamples.length === 0) {
			message.warning("Please select at least one sample");
			return;
		}

		if (!collarId || !organization) return;

		try {
			// Create dispatch via sp_ API
			const labDispatchId = crypto.randomUUID();
			const result = await labDispatchService.createDispatch({
				labDispatchId,
				organization,
				collarId,
				holeNm: vwDrillPlan?.HoleNm || "",
				project: vwDrillPlan?.Project || "",
				labCode: "", // Will be set in detail view
				dispatchedDt: new Date().toISOString().split("T")[0],
				submittedBy: "",
				authorizedByName: "",
				createdBy: "system",
			});

			// Add samples to dispatch
			const sampleIds = selectedSamples.map(s => s.SampleId).join(",");
			await labDispatchService.addSamplesToDispatch(result.labDispatchId, {
				labDispatchId: result.labDispatchId,
				sampleIds,
				createdBy: "system",
			});

			message.success(`Created dispatch ${result.dispatchNumber} with ${selectedSamples.length} samples`);

			// Refresh dispatches
			const updatedDispatches = await labDispatchService.getDispatchesByCollar({
				collarId,
				organization,
			});
			setDispatches(updatedDispatches);

			setShowSampleSelector(false);
			setSelectedSamples([]);
		} catch (error: any) {
			console.error("[DispatchForm] Failed to create dispatch:", error);
			message.error("Failed to create dispatch");
		}
	}, [selectedSamples, collarId, organization, vwDrillPlan, message]);

	// ============================================================================
	// Sample Selector Grid
	// ============================================================================

	const sampleGridRef = useRef<AgGridReact<SpGetSamplesForDispatch>>(null);

	const sampleColumnDefs = useMemo<ColDef<SpGetSamplesForDispatch>[]>(() => [
		{
			headerName: "Sample Name",
			field: "SampleNm",
			flex: 2,
			filter: "agTextColumnFilter",
			checkboxSelection: true,
			headerCheckboxSelection: true,
		},
		{
			headerName: "Depth From (m)",
			field: "DepthFrom",
			flex: 1,
			filter: "agNumberColumnFilter",
			valueFormatter: params => params.value != null ? params.value.toFixed(2) : "",
		},
		{
			headerName: "Depth To (m)",
			field: "DepthTo",
			flex: 1,
			filter: "agNumberColumnFilter",
			valueFormatter: params => params.value != null ? params.value.toFixed(2) : "",
		},
		{
			headerName: "Weight (kg)",
			field: "SampleWeight",
			flex: 1,
			filter: "agNumberColumnFilter",
			valueFormatter: params => params.value != null ? params.value.toFixed(3) : "",
		},
		{
			headerName: "Sample Type",
			field: "SampleType",
			flex: 1,
			filter: "agTextColumnFilter",
		},
	], []);

	const handleSelectionChanged = useCallback(
		(event: SelectionChangedEvent<SpGetSamplesForDispatch>) => {
			setSelectedSamples(event.api.getSelectedRows());
		},
		[],
	);

	// Selection summary
	const selectionSummary = useMemo(() => ({
		count: selectedSamples.length,
		totalWeight: selectedSamples.reduce((sum, s) => sum + (s.SampleWeight || 0), 0),
	}), [selectedSamples]);

	// ============================================================================
	// Render - Loading/Ready States
	// ============================================================================

	console.log("[DispatchForm] Render check:", {
		storeIsLoading,
		storeIsLoaded,
		hasVwCollar: !!vwCollar,
		vwCollarId: vwCollar?.CollarId,
		renderingContent: !storeIsLoading && storeIsLoaded && vwCollar ? "YES" : "BLOCKED",
	});

	if (storeIsLoading) {
		console.log("[DispatchForm] BLOCKED: Still loading store data...");
		return (
			<Card style={{ margin: 16 }}>
				<div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
					Loading drill hole data...
				</div>
			</Card>
		);
	}

	if (!storeIsLoaded) {
		console.error("[DispatchForm] BLOCKED: Store not loaded yet");
		return (
			<Card style={{ margin: 16 }}>
				<div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
					<p>Store not loaded. storeIsLoaded={String(storeIsLoaded)}</p>
				</div>
			</Card>
		);
	}

	if (!vwCollar) {
		console.error("[DispatchForm] BLOCKED: No collar data", { vwCollar, drillPlanId });
		return (
			<Card style={{ margin: 16 }}>
				<div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
					<p>No collar data available. Please select a valid collar.</p>
					<p style={{ fontSize: 12, marginTop: 8 }}>
						vwCollar is NULL. drillPlanId={drillPlanId}
					</p>
				</div>
			</Card>
		);
	}

	// ============================================================================
	// Render - List View
	// ============================================================================

	const renderListView = () => (
		<Card
			title="Dispatch History"
			extra={
				<Space>
					<Button icon={<UploadOutlined />} onClick={() => setShowImportModal(true)}>
						Import Lab Results
					</Button>
					<Button type="primary" icon={<PlusOutlined />} onClick={handleCreateNewDispatch}>
						New Dispatch
					</Button>
				</Space>
			}
		>
			{dispatches.length === 0 ? (
				<div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
					No dispatches found. Click "New Dispatch" to create one.
				</div>
			) : (
				<div>
					{dispatches.map(dispatch => (
						<Card
							key={dispatch.LabDispatchId}
							size="small"
							hoverable
							onClick={() => handleSelectDispatch(dispatch)}
							style={{ marginBottom: 8, cursor: "pointer" }}
						>
							<Descriptions column={4} size="small">
								<Descriptions.Item label="Dispatch #">
									{dispatch.DispatchNumber || "Auto-generated"}
								</Descriptions.Item>
								<Descriptions.Item label="Date">
									{dispatch.DispatchedDt}
								</Descriptions.Item>
								<Descriptions.Item label="Lab">
									{dispatch.LabCode}
								</Descriptions.Item>
								<Descriptions.Item label="Status">
									{dispatch.DispatchStatus}
								</Descriptions.Item>
							</Descriptions>
						</Card>
					))}
				</div>
			)}
		</Card>
	);

	// ============================================================================
	// Render - Detail View
	// ============================================================================

	const renderDetailView = () => (
		<Card
			title={`Dispatch: ${currentDispatch?.DispatchNumber || "New Dispatch"}`}
			extra={
				<Space>
					<Button icon={<ArrowLeftOutlined />} onClick={handleBackToList}>
						Back to List
					</Button>
					<Button icon={<FileTextOutlined />} onClick={() => setShowPrintPreview(true)}>
						View Form
					</Button>
					<Button icon={<PrinterOutlined />} onClick={() => {
						if (currentDispatch) {
							setShowPrintPreview(true);
							// Auto-trigger print after modal opens
							setTimeout(() => window.print(), 500);
						} else {
							message.warning("No dispatch selected");
						}
					}}>
						Print
					</Button>
				</Space>
			}
		>
			{currentDispatch ? (
				<Collapse defaultActiveKey={["header", "summary"]} bordered={false}>
					<Panel header="Dispatch Header" key="header">
						<Descriptions bordered column={2} size="small">
							<Descriptions.Item label="Dispatch #">{currentDispatch.DispatchNumber}</Descriptions.Item>
							<Descriptions.Item label="Status">{currentDispatch.DispatchStatus}</Descriptions.Item>
							<Descriptions.Item label="Lab">{currentDispatch.LabCode}</Descriptions.Item>
							<Descriptions.Item label="Dispatched">{currentDispatch.DispatchedDt}</Descriptions.Item>
							<Descriptions.Item label="Submitted By">{currentDispatch.SubmittedBy}</Descriptions.Item>
							<Descriptions.Item label="Authorized By">{currentDispatch.AuthorizedByName}</Descriptions.Item>
						</Descriptions>
					</Panel>
					<Panel header="Summary" key="summary">
						<Space size="large">
							<Statistic title="Total Samples" value={currentDispatch.TotalSampleCount || 0} />
							<Statistic
								title="Total Weight"
								value={(currentDispatch.TotalWeight || 0).toFixed(2)}
								suffix="kg"
							/>
						</Space>
					</Panel>
				</Collapse>
			) : (
				<div style={{ textAlign: "center", padding: 40, color: "#999" }}>
					No dispatch selected
				</div>
			)}
		</Card>
	);

	// ============================================================================
	// Main Render
	// ============================================================================

	return (
		<div>
			{viewMode === "list" ? renderListView() : renderDetailView()}

			{/* Sample Selector Modal */}
			<Modal
				title="Select Samples for Dispatch"
				open={showSampleSelector}
				onOk={handleSampleSelectionConfirm}
				onCancel={() => {
					setShowSampleSelector(false);
					setSelectedSamples([]);
				}}
				width="90%"
				okText={`Create Dispatch (${selectedSamples.length} samples)`}
				okButtonProps={{ disabled: selectedSamples.length === 0 }}
			>
				<Card size="small" style={{ marginBottom: 8 }}>
					<Space size="large">
						<Statistic
							title="Available Samples"
							value={eligibleSamples.length}
							valueStyle={{ fontSize: 16 }}
						/>
						<Statistic
							title="Selected Samples"
							value={selectionSummary.count}
							valueStyle={{ fontSize: 16, color: "#1890ff" }}
						/>
						<Statistic
							title="Total Weight"
							value={selectionSummary.totalWeight.toFixed(2)}
							suffix="kg"
							valueStyle={{ fontSize: 16, color: "#1890ff" }}
						/>
					</Space>
				</Card>

				<div style={{ height: 400, width: "100%" }}>
					{eligibleSamples.length === 0 ? (
						<div style={{
							height: "100%",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							background: "#fafafa",
							border: "1px solid #d9d9d9",
							color: "#999",
						}}>
							No samples available for dispatch.
						</div>
					) : (
						<AgGridReact<SpGetSamplesForDispatch>
							ref={sampleGridRef}
							rowData={eligibleSamples}
							columnDefs={sampleColumnDefs}
							rowSelection="multiple"
							suppressRowClickSelection={true}
							onSelectionChanged={handleSelectionChanged}
							getRowId={params => params.data.SampleId}
							domLayout="normal"
						/>
					)}
				</div>
			</Modal>

			{/* Print Preview Modal */}
			<Modal
				title="Dispatch Form Preview"
				open={showPrintPreview}
				onCancel={() => setShowPrintPreview(false)}
				width="90%"
				footer={[
					<Button key="close" onClick={() => setShowPrintPreview(false)}>
						Close
					</Button>,
					<Button key="print" type="primary" icon={<PrinterOutlined />} onClick={() => window.print()}>
						Print
					</Button>,
				]}
			>
				{currentDispatch ? (
					<div className="print-preview" style={{ padding: 16 }}>
						<Descriptions title="Dispatch Details" bordered column={2} size="small">
							<Descriptions.Item label="Dispatch #">{currentDispatch.DispatchNumber}</Descriptions.Item>
							<Descriptions.Item label="Status">{currentDispatch.DispatchStatus}</Descriptions.Item>
							<Descriptions.Item label="Lab Code">{currentDispatch.LabCode}</Descriptions.Item>
							<Descriptions.Item label="Dispatched Date">{currentDispatch.DispatchedDt}</Descriptions.Item>
							<Descriptions.Item label="Submitted By">{currentDispatch.SubmittedBy}</Descriptions.Item>
							<Descriptions.Item label="Authorized By">{currentDispatch.AuthorizedByName}</Descriptions.Item>
							<Descriptions.Item label="Total Samples">{currentDispatch.TotalSampleCount || 0}</Descriptions.Item>
							<Descriptions.Item label="Total Weight">{(currentDispatch.TotalWeight || 0).toFixed(2)} kg</Descriptions.Item>
							<Descriptions.Item label="Hole Name" span={2}>{currentDispatch.HoleNm}</Descriptions.Item>
						</Descriptions>

						{/* Parse and display SamplesJson if available */}
						{currentDispatch.SamplesJson && (
							<div style={{ marginTop: 16 }}>
								<h4>Samples ({(() => { try { return JSON.parse(currentDispatch.SamplesJson as string).length; } catch { return 0; } })()})</h4>
								<table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
									<thead>
										<tr style={{ backgroundColor: "#f0f0f0" }}>
											<th style={{ border: "1px solid #d9d9d9", padding: 4 }}>#</th>
											<th style={{ border: "1px solid #d9d9d9", padding: 4 }}>Sample</th>
											<th style={{ border: "1px solid #d9d9d9", padding: 4 }}>From (m)</th>
											<th style={{ border: "1px solid #d9d9d9", padding: 4 }}>To (m)</th>
											<th style={{ border: "1px solid #d9d9d9", padding: 4 }}>Weight (kg)</th>
											<th style={{ border: "1px solid #d9d9d9", padding: 4 }}>Type</th>
										</tr>
									</thead>
									<tbody>
										{(() => {
											try {
												const samples = JSON.parse(currentDispatch.SamplesJson as string);
												return samples.map((s: any, i: number) => (
													<tr key={s.SampleId || i}>
														<td style={{ border: "1px solid #d9d9d9", padding: 4 }}>{i + 1}</td>
														<td style={{ border: "1px solid #d9d9d9", padding: 4 }}>{s.SampleNm}</td>
														<td style={{ border: "1px solid #d9d9d9", padding: 4 }}>{s.DepthFrom?.toFixed(2)}</td>
														<td style={{ border: "1px solid #d9d9d9", padding: 4 }}>{s.DepthTo?.toFixed(2)}</td>
														<td style={{ border: "1px solid #d9d9d9", padding: 4 }}>{s.SampleWeight?.toFixed(3)}</td>
														<td style={{ border: "1px solid #d9d9d9", padding: 4 }}>{s.SampleType}</td>
													</tr>
												));
											} catch { return null; }
										})()}
									</tbody>
								</table>
							</div>
						)}
					</div>
				) : (
					<div style={{ padding: 16, textAlign: "center", color: "#999" }}>
						No dispatch selected
					</div>
				)}
			</Modal>

			{/* Import Modal */}
			<ImportModal
				open={showImportModal}
				onClose={() => setShowImportModal(false)}
			/>
		</div>
	);
};
