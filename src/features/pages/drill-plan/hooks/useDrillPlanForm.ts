/**
 * useDrillPlanForm Hook
 *
 * Encapsulates all form logic for Drill Plan create/edit.
 *
 * Migrated from Migrate/src/pages/drill-plan/hooks/useDrillPlanForm.ts
 * - Uses useDrillPlanStore (routes through dataLayer)
 * - React Hook Form for form state management
 *
 * @module features/pages/drill-plan/hooks
 */

import { useCallback, useEffect } from "react";

import type { VwDrillPlan } from "../../../../data-access/api/database/data-contracts";
import { message } from "antd";
import { useDrillPlanStore } from "../store/drill-plan-store";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

export type DrillPlanFormData = Partial<VwDrillPlan>;

export interface DrillPlanFieldProps {
	isDirty?: boolean;
	validateStatus?: "error" | "success" | "warning" | "validating" | "";
	readOnly?: boolean;
}

export function useDrillPlanForm(
	planId?: string,
	initialData?: VwDrillPlan,
	readOnly: boolean = false,
) {
	const navigate = useNavigate();
	const { createPlan, updatePlan } = useDrillPlanStore();

	const defaultFormValues: DrillPlanFormData = {
		Organization: "",
		Project: "",
		Target: "",
		PlannedEasting: undefined,
		PlannedNorthing: undefined,
		PlannedTotalDepth: undefined,
		DataSource: "Manual Entry",
		DrillPriority: 5,
	};

	const {
		control,
		handleSubmit,
		reset,
		formState: { errors, isValid, isDirty, dirtyFields },
		getValues,
	} = useForm<DrillPlanFormData>({
		defaultValues: initialData || defaultFormValues,
		mode: "onChange",
	});

	// Reset form when initial data changes
	useEffect(() => {
		if (initialData) {
			reset(initialData);
		}
	}, [initialData, reset]);

	// Create handler
	const onCreate = useCallback(async () => {
		return handleSubmit(async (data) => {
			try {
				const newPlan = await createPlan({
					...data,
					DrillPlanId: crypto.randomUUID(),
					ActiveInd: true,
					CreatedOnDt: new Date().toISOString(),
					CreatedBy: "system",
				} as Partial<VwDrillPlan>);

				message.success("Drill plan created successfully");
				navigate(`/drill-plan/${newPlan.DrillPlanId}`);
			} catch (error: any) {
				message.error(error.message || "Failed to create drill plan");
				throw error;
			}
		})();
	}, [handleSubmit, createPlan, navigate]);

	// Update handler
	const onUpdate = useCallback(async () => {
		if (!planId) return;

		return handleSubmit(async (data) => {
			try {
				await updatePlan(planId, {
					...data,
					ModifiedOnDt: new Date().toISOString(),
					ModifiedBy: "system",
				} as Partial<VwDrillPlan>);

				message.success("Drill plan updated successfully");
			} catch (error: any) {
				message.error(error.message || "Failed to update drill plan");
				throw error;
			}
		})();
	}, [handleSubmit, updatePlan, planId]);

	// Cancel handler
	const onCancel = useCallback(() => {
		if (initialData) {
			reset(initialData);
		} else {
			navigate("/drill-plan");
		}
	}, [initialData, reset, navigate]);

	// Get field props for form fields
	const getFieldProps = useCallback(
		(fieldName: keyof DrillPlanFormData): DrillPlanFieldProps => ({
			isDirty: !!dirtyFields[fieldName],
			validateStatus: errors[fieldName] ? "error" : dirtyFields[fieldName] ? "success" : "",
			readOnly,
		}),
		[dirtyFields, errors, readOnly],
	);

	return {
		control,
		errors,
		isValid,
		isDirty,
		onCreate,
		onUpdate,
		onCancel,
		getFieldProps,
		getValues,
		reset,
	};
}
