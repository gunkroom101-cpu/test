/**
 * CollarCoordinateSurveyLogForm
 *
 * Main form for the Coordinate lens on the Drilling tab.
 * Shows:
 * 1. Actuals Card — read-only display of the best (highest priority) Easting, Northing, RL, Grid
 * 2. Survey History Grid — AG Grid of all CollarCoordinateSurveyLog records
 *
 * The "New Log" button in DrillHoleActionBar opens the CollarCoordinateSurveyLogForm drawer.
 * Row clicks in the grid also open the drawer in edit mode.
 *
 * Actuals are derived from the vwCollar store data (populated by the backend
 * or by the client-side recalculateCollarCoordinate algorithm after local changes).
 *
 * @module drill-hole-data/sections/forms
 */

import { Card, Descriptions, Empty, Tag, Typography } from "antd";
import React, { useMemo } from "react";

import { CollarCoordinateSurveyLogGrid } from "../grids/CollarCoordinateSurveyLogGrid";
import { EnvironmentOutlined } from "@ant-design/icons";
import { SectionKey } from "../../types/data-contracts";
import { recalculateCollarCoordinate } from "../../services/recalculate-collar-coordinate-survey-log";
import { useDrillHoleDataStore } from "../../store";
import { useSurveyMethodRecords } from "#src/data-access/hooks/useLookups.js";

const { Text } = Typography;

// ============================================================================
// Helper: Format decimal with fixed precision, or "—"
// ============================================================================

function formatDecimal(value: number | null | undefined, precision: number): string {
	if (value == null) return "—";
	return Number(value).toFixed(precision);
}

// ============================================================================
// Component
// ============================================================================

export const CollarCoordinateSurveyLogForm: React.FC = () => {
	// ========================================================================
	// Store Data
	// ========================================================================

	const vwCollar = useDrillHoleDataStore((state) => state.sections.vwCollar?.data);
	const section = useDrillHoleDataStore(
		(state) => state.sections[SectionKey.CollarCoordinateSurveyLog],
	);

	// Survey history rows
	const surveys = useMemo(() => {
		return Array.isArray(section?.data) ? section.data : [];
	}, [section?.data]);

	// SurveyMethod raw records for local recalculation (has Priority, RLPriority)
	const surveyMethodRecords = useSurveyMethodRecords();

	// ========================================================================
	// Compute Actuals
	// ========================================================================

	/**
	 * Derive "Actuals" from local recalculation if we have survey data,
	 * otherwise fall back to vwCollar fields.
	 *
	 * This handles:
	 * - Initial load: vwCollar has server-derived values
	 * - After local add/edit: recalculation runs on client-side surveys
	 */
	const actuals = useMemo(() => {
		// If we have surveys and lookup data, run local recalculation
		if (surveys.length > 0 && surveyMethodRecords.length > 0) {
			// Raw records from Dexie have Code, Priority, RLPriority directly
			return recalculateCollarCoordinate(surveys, surveyMethodRecords as any);
		}

		// Fallback: use vwCollar values (server-derived)
		if (vwCollar) {
			const collar = Array.isArray(vwCollar) ? vwCollar[0] : vwCollar;
			return {
				Easting: collar?.easting ?? collar?.Easting ?? null,
				Northing: collar?.northing ?? collar?.Northing ?? null,
				RL: collar?.RL ?? null,
				Grid: collar?.Grid ?? null,
				NECollarSurveyId: collar?.NECollarCoordinateSurveyLogId ?? null,
				RLCollarSurveyId: collar?.RLCollarCoordinateSurveyLogId ?? null,
				CoordinateDerivedOnDt: collar?.CoordinateDerivedOnDt ?? null,
			};
		}

		return {
			Easting: null,
			Northing: null,
			RL: null,
			Grid: null,
			NECollarSurveyId: null,
			RLCollarSurveyId: null,
			CoordinateDerivedOnDt: null,
		};
	}, [surveys, surveyMethodRecords, vwCollar]);

	// ========================================================================
	// Derive NE and RL source method names
	// ========================================================================

	const neSourceMethod = useMemo(() => {
		if (!actuals.NECollarSurveyId || surveys.length === 0) return null;
		const match = surveys.find(
			(s: any) => s.CollarCoordinateSurveyLogId === actuals.NECollarSurveyId,
		);
		return match?.SurveyMethod ?? null;
	}, [actuals.NECollarSurveyId, surveys]);

	const rlSourceMethod = useMemo(() => {
		if (!actuals.RLCollarSurveyId || surveys.length === 0) return null;
		const match = surveys.find(
			(s: any) => s.CollarCoordinateSurveyLogId === actuals.RLCollarSurveyId,
		);
		return match?.SurveyMethod ?? null;
	}, [actuals.RLCollarSurveyId, surveys]);

	// ========================================================================
	// Render
	// ========================================================================

	const hasActuals = actuals.Easting != null || actuals.Northing != null || actuals.RL != null;

	return (
		<div className="flex flex-col h-full gap-4">
			{/* ────────────────────────────────────────────────────────── */}
			{/* Actuals Card                                              */}
			{/* ────────────────────────────────────────────────────────── */}
			<Card
				size="small"
				title={
					<span className="flex items-center gap-2">
						<EnvironmentOutlined />
						Collar Coordinates — Actuals
					</span>
				}
				className="shadow-sm"
			>
				{hasActuals ? (
					<>
						<Descriptions
							column={{ xs: 1, sm: 2, md: 4 }}
							size="small"
							bordered
						>
							<Descriptions.Item label="Easting">
								<Text strong className="font-mono">
									{formatDecimal(actuals.Easting, 7)}
								</Text>
							</Descriptions.Item>
							<Descriptions.Item label="Northing">
								<Text strong className="font-mono">
									{formatDecimal(actuals.Northing, 7)}
								</Text>
							</Descriptions.Item>
							<Descriptions.Item label="RL">
								<Text strong className="font-mono">
									{formatDecimal(actuals.RL, 4)}
								</Text>
							</Descriptions.Item>
							<Descriptions.Item label="Grid">
								<Text strong>{actuals.Grid ?? "—"}</Text>
							</Descriptions.Item>
						</Descriptions>

						{/* Source tags */}
						<div className="mt-2 flex gap-4 text-xs text-gray-500">
							{neSourceMethod && (
								<span>
									NE Source:{" "}
									<Tag color="blue" className="ml-1">
										{neSourceMethod}
									</Tag>
								</span>
							)}
							{rlSourceMethod && (
								<span>
									RL Source:{" "}
									<Tag color="green" className="ml-1">
										{rlSourceMethod}
									</Tag>
								</span>
							)}
							{actuals.CoordinateDerivedOnDt && (
								<span>
									Derived:{" "}
									<Text type="secondary">
										{new Date(actuals.CoordinateDerivedOnDt).toLocaleDateString()}
									</Text>
								</span>
							)}
						</div>
					</>
				) : (
					<Empty
						image={Empty.PRESENTED_IMAGE_SIMPLE}
						description="No coordinate data yet — add a survey reading using New Log"
					/>
				)}
			</Card>

			{/* ────────────────────────────────────────────────────────── */}
			{/* Survey History Grid                                       */}
			{/* ────────────────────────────────────────────────────────── */}
			<div className="flex-1 min-h-0">
				<CollarCoordinateSurveyLogGrid />
			</div>
		</div>
	);
};
