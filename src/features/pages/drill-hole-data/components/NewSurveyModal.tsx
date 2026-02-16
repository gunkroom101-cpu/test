/**
 * NewSurveyModal Component
 *
 * Modal dialog for creating a new Survey with an editable name.
 * Follows the same UX pattern as handleNewLog() in DrillHoleActionBar
 * (Modal.confirm), but uses a full Modal for the name input.
 *
 * Features:
 * - Auto-generated default name ("Survey - Feb 14, 2026")
 * - Editable name field with validation (non-empty, unique)
 * - Creates Survey with one empty SurveyLog at depth 0
 * - Opens the drawer on the first log after creation
 *
 * @module drill-hole-data/components/NewSurveyModal
 */

import { Alert, Form, Input, Modal, Select, Typography } from "antd";
import React, { useCallback, useEffect, useState } from "react";
import { createEmptySurvey, generateDefaultSurveyName } from "../utils/row-actions";

import { FileAddOutlined } from "@ant-design/icons";
import { SectionKey } from "../types/data-contracts";
import { useDrillHoleDataStore } from "../store";
import { useLookup } from "../../../../data-access/hooks/useLookups";

const { Text } = Typography;

// ============================================================================
// Props
// ============================================================================

interface NewSurveyModalProps {
	/** Whether the modal is visible */
	visible: boolean;
	/** Callback to close the modal */
	onClose: () => void;
}

// ============================================================================
// Component
// ============================================================================

export const NewSurveyModal: React.FC<NewSurveyModalProps> = ({
	visible,
	onClose,
}) => {
	const {
		addSurvey,
		getSurveys,
		drillPlanId,
		vwCollar,
		openDrawer,
	} = useDrillHoleDataStore();

	const [form] = Form.useForm();
	const [surveyName, setSurveyName] = useState("");
	const [nameError, setNameError] = useState<string | null>(null);
	const [loggingEventType, setLoggingEventType] = useState<string>("");
	const [loggingReason, setLoggingReason] = useState<string>("");

	// Load LoggingEventType lookup options
	const loggingEventTypeOptions = useLookup("Lookup_LoggingEventType");

	// ========================================================================
	// Generate default name on open
	// ========================================================================

	useEffect(() => {
		if (visible) {
			const surveys = getSurveys();
			const defaultName = generateDefaultSurveyName(surveys.length);
			setSurveyName(defaultName);
			setNameError(null);
			setLoggingReason("");

			// Find the default LoggingEventType option (IsDefaultInd) or use the first one
			const defaultOption = loggingEventTypeOptions.find((opt) => opt.isDefault)
				|| loggingEventTypeOptions[0];
			const defaultEventType = defaultOption?.value ?? "";
			setLoggingEventType(defaultEventType);

			form.setFieldsValue({
				surveyName: defaultName,
				loggingEventType: defaultEventType,
				loggingReason: "",
			});
		}
	}, [visible, getSurveys, form, loggingEventTypeOptions]);

	// ========================================================================
	// Validation
	// ========================================================================

	const validateName = useCallback(
		(name: string): string | null => {
			const trimmed = name.trim();
			if (!trimmed) {
				return "Survey name is required";
			}
			if (trimmed.length > 100) {
				return "Survey name must be 100 characters or less";
			}
			// Check for duplicate names
			const surveys = getSurveys();
			const isDuplicate = surveys.some(
				(s) => s.SurveyNm?.toLowerCase() === trimmed.toLowerCase(),
			);
			if (isDuplicate) {
				return `A survey named "${trimmed}" already exists`;
			}
			return null;
		},
		[getSurveys],
	);

	// ========================================================================
	// Handlers
	// ========================================================================

	const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setSurveyName(value);
		setNameError(validateName(value));
	};

	const handleOk = () => {
		const error = validateName(surveyName);
		if (error) {
			setNameError(error);
			return;
		}

		const trimmedName = surveyName.trim();

		// Create the new Survey with one empty SurveyLog
		const newSurvey = createEmptySurvey(trimmedName, {
			drillPlanId,
			organization: vwCollar?.Organization,
			loggingEventType,
			loggingReason: loggingReason.trim(),
		});

		console.log("[NewSurveyModal] 🆕 Creating survey:", {
			surveyId: newSurvey.SurveyId,
			surveyName: trimmedName,
			// loggingEventId: newSurvey.LoggingEventId,
			// loggingEventType: newSurvey.LoggingEventType,
			// loggingReason: newSurvey.LoggingReason,
			firstLogId: newSurvey.surveyLogs?.[0]?.SurveyLogId,
		});

		// Add to store (this also selects the new survey)
		addSurvey(newSurvey);

		// Open drawer on the first log
		const firstLog = newSurvey.surveyLogs?.[0];
		if (firstLog) {
			openDrawer(SectionKey.Survey, firstLog);
		}

		onClose();
	};

	const handleCancel = () => {
		setSurveyName("");
		setNameError(null);
		setLoggingEventType("");
		setLoggingReason("");
		onClose();
	};

	// ========================================================================
	// Render
	// ========================================================================

	return (
		<Modal
			title={
				<span>
					<FileAddOutlined className="mr-2" />
					New Survey
				</span>
			}
			open={visible}
			onOk={handleOk}
			onCancel={handleCancel}
			okText="Create Survey"
			okButtonProps={{ disabled: !!nameError || !loggingEventType }}
			destroyOnClose
			width={480}
		>
			<div className="py-2">
				<Text type="secondary" className="block mb-4">
					Create a new survey for this collar. A first empty survey log
					(depth interval) will be created automatically.
				</Text>

				<Form form={form} layout="vertical">
					<Form.Item
						label="Survey Name"
						validateStatus={nameError ? "error" : ""}
						help={nameError}
						required
					>
						<Input
							value={surveyName}
							onChange={handleNameChange}
							placeholder="Enter survey name"
							maxLength={100}
							autoFocus
							onPressEnter={() => {
								if (!nameError) handleOk();
							}}
						/>
					</Form.Item>

					<Form.Item
						label="Event Type"
						required
					>
						<Select
							value={loggingEventType}
							onChange={(value) => setLoggingEventType(value)}
							placeholder="Select event type"
							options={loggingEventTypeOptions.map((opt) => ({
								label: opt.label,
								value: opt.value,
							}))}
							showSearch
							optionFilterProp="label"
						/>
					</Form.Item>

					<Form.Item
						label="Reason"
					>
						<Input.TextArea
							value={loggingReason}
							onChange={(e) => setLoggingReason(e.target.value)}
							placeholder="Optional reason for this survey"
							rows={2}
							maxLength={500}
						/>
					</Form.Item>
				</Form>

				<Alert
					type="info"
					showIcon
					message="What happens next"
					description={
						<ul className="list-disc pl-4 mt-1 mb-0 text-sm">
							<li>A new survey is created with the name above</li>
							<li>An empty depth interval (SurveyLog) at 0m is added</li>
							<li>The detail drawer opens for you to fill in the first reading</li>
							<li>Use "Add Interval" to add more depth readings</li>
						</ul>
					}
				/>
			</div>
		</Modal>
	);
};
