/**
 * FormDrawerRouter
 *
 * Routes the store's selectedSection to the correct form component
 * inside a FormDrawer. Replaces the old InspectorDrawer.
 *
 * @module drill-hole-data/drawers
 */

import { CollarCoordinateSurveyLogForm } from "./forms/CollarCoordinateSurveyLogForm";
import { CoreRecoveryRunLogForm } from "./forms/CoreRecoveryRunLogForm";
import { CycloneCleaningLogForm } from "./forms/CycloneCleaningLogForm";
import type { DrawerFormProps } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";
import type { DrawerMode } from "#src/features/shared/components/FormDrawer/FormDrawer.types.js";
import { DrillMethodLogForm } from "./forms/DrillMethodLogForm";
import { FractureCountLogForm } from "./forms/FractureCountLogForm";
// Form imports
import { GeologyCombinedLogForm } from "./forms/GeologyCombinedLogForm";
import { MagSusLogForm } from "./forms/MagSusLogForm";
import { MetaDataLogForm } from "./forms/MetaDataLogForm";
import React from "react";
import { RockMechanicLogForm } from "./forms/RockMechanicLogForm";
import { RockQualityDesignationLogForm } from "./forms/RockQualityDesignationLogForm";
import { ShearLogForm } from "./forms/ShearLogForm";
import { SpecificGravityPtLogForm } from "./forms/SpecificGravityPtLogForm";
import { StructureLogForm } from "./forms/StructureLogForm";
import { SurveyLogForm } from "./forms/SurveyLogForm";
import { useDrillHoleDataStore } from "../store";

// ============================================================================
// Section → Form Component Map
// ============================================================================

const SECTION_FORM_MAP: Record<string, React.FC<DrawerFormProps>> = {
	cycloneCleaningLog: CycloneCleaningLogForm,
	drillMethodLog: DrillMethodLogForm,
	metaDataLog: MetaDataLogForm,
	geologyCombinedLog: GeologyCombinedLogForm,
	shearLog: ShearLogForm,
	structureLog: StructureLogForm,
	coreRecoveryRunLog: CoreRecoveryRunLogForm,
	fractureCountLog: FractureCountLogForm,
	magSusLog: MagSusLogForm,
	rockMechanicLog: RockMechanicLogForm,
	rockQualityDesignationLog: RockQualityDesignationLogForm,
	specificGravityPtLog: SpecificGravityPtLogForm,
	survey: SurveyLogForm,
	collarCoordinateSurveyLog: CollarCoordinateSurveyLogForm,
};

// ============================================================================
// Component
// ============================================================================

/**
 * FormDrawerRouter reads the store's drawer state and renders
 * the correct form component. Drop-in replacement for InspectorDrawer.
 */
export const FormDrawerRouter: React.FC = () => {
	const isDrawerOpen = useDrillHoleDataStore((state) => state.isDrawerOpen);
	const selectedSection = useDrillHoleDataStore((state) => state.selectedSection);
	const selectedRow = useDrillHoleDataStore((state) => state.selectedRow);
	const drawerMode = useDrillHoleDataStore((state) => (state as any).drawerMode ?? "edit") as DrawerMode;

	// No section selected or drawer is closed
	if (!isDrawerOpen || !selectedSection) {
		return null;
	}

	// Look up the form component for this section
	const FormComponent = SECTION_FORM_MAP[selectedSection];

	if (!FormComponent) {
		console.warn(`[FormDrawerRouter] No form registered for section: ${selectedSection}`);
		return null;
	}

	return (
		<FormComponent
			open={isDrawerOpen}
			rowData={selectedRow}
			mode={drawerMode}
		/>
	);
};

export default FormDrawerRouter;
