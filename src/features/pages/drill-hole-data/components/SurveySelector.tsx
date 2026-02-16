/**
 * SurveySelector Component
 *
 * Dropdown control for switching between survey views:
 * - "Current (Union)" — merged view of all active surveys
 * - Individual surveys (Joe, Jane, Bud, etc.)
 *
 * Displays a collision count badge on the "Current" option when
 * unresolved collisions exist.
 *
 * @module drill-hole-data/components/SurveySelector
 */

import React, { useMemo } from "react";
import { Select, Badge, Tag, Space, Tooltip, Button } from "antd";
import {
	WarningOutlined,
	SwapOutlined,
	EyeOutlined,
} from "@ant-design/icons";

import { useSurveyData } from "../hooks/useSurveyData";
import { useSurveyCollisions } from "../hooks/useSurveyCollisions";

interface SurveySelectorProps {
	/** Callback when the user wants to open survey-level supersede */
	onSupersedeClick?: () => void;
}

export const SurveySelector: React.FC<SurveySelectorProps> = ({
	onSupersedeClick,
}) => {
	const {
		selectedSurveyId,
		surveyMetadata,
		activeSurveyCount,
		setSelectedSurvey,
	} = useSurveyData();

	const { stats, hasUnresolved } = useSurveyCollisions();

	// ========================================================================
	// Build dropdown options
	// ========================================================================

	const options = useMemo(() => {
		const items: { value: string; label: React.ReactNode }[] = [];

		// "Current (Union)" option
		items.push({
			value: "current",
			label: (
				<Space>
					<EyeOutlined />
					<span>Current (Union)</span>
					{stats.unresolved > 0 && (
						<Tag color="warning" icon={<WarningOutlined />}>
							{stats.unresolved} collision{stats.unresolved > 1 ? "s" : ""}
						</Tag>
					)}
				</Space>
			),
		});

		// Individual survey options
		for (const meta of surveyMetadata) {
			if (meta.isSuperseded) continue; // Don't show superseded surveys

			items.push({
				value: meta.surveyId,
				label: (
					<Space>
						<span>{meta.surveyName}</span>
						<Tag>{meta.logCount} logs</Tag>
						{meta.collisionCount > 0 && (
							<Tag color="orange">{meta.collisionCount} conflicts</Tag>
						)}
					</Space>
				),
			});
		}

		return items;
	}, [surveyMetadata, stats.unresolved]);

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<div className="flex items-center justify-between gap-4 px-4 py-3 bg-white border-b border-gray-200">
			{/* Left side: selector */}
			<div className="flex items-center gap-3">
				<label className="text-sm font-medium text-gray-600 whitespace-nowrap">
					Survey View:
				</label>
				<Select
					value={selectedSurveyId}
					onChange={setSelectedSurvey}
					options={options}
					style={{ minWidth: 300 }}
					popupMatchSelectWidth={false}
				/>
				<span className="text-xs text-gray-400">
					{activeSurveyCount} survey{activeSurveyCount !== 1 ? "s" : ""}
				</span>
			</div>

			{/* Right side: actions */}
			<div className="flex items-center gap-2">
				{hasUnresolved && (
					<Tooltip title="Unresolved collisions must be resolved before submission">
						<Badge count={stats.unresolved} overflowCount={99}>
							<Tag
								color="warning"
								icon={<WarningOutlined />}
								className="cursor-default"
							>
								Conflicts
							</Tag>
						</Badge>
					</Tooltip>
				)}

				{activeSurveyCount > 1 && onSupersedeClick && (
					<Tooltip title="Supersede an entire survey (bulk resolve)">
						<Button
							size="small"
							icon={<SwapOutlined />}
							onClick={onSupersedeClick}
						>
							Survey Supersede
						</Button>
					</Tooltip>
				)}
			</div>
		</div>
	);
};
