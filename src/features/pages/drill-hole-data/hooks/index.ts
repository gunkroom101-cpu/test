/**
 * Drill-Hole-Data Custom Hooks
 *
 * Barrel export for all custom React hooks.
 *
 * @module drill-hole-data/hooks
 */

// Form hooks
export { useRigSetupForm } from "./useRigSetupForm";
// export { useDrillMethodForm } from "./useDrillMethod";

// Survey hooks
export { useSurveyData } from "./useSurveyData";
export { useSurveyCollisions } from "./useSurveyCollisions";

// Grid operation hooks
export { useGeologyLogOperations } from "./useGeologyLogOperations";
export { useGeotechGridOperations } from "./useGeotechGridOperations";
export { useSampleOperations } from "./useSampleOperations";

// Migrated from drill-hole sections
export { useSampleGridOperations } from "./useSampleGridOperations";
export { useGridSection } from "./useGridSection";
export { usePinnedBottomRow } from "./usePinnedBottomRow";
export { useRowDirtyState, useCombinedRowClassRules } from "./useRowDirtyState";

// Generic section actions hook
export { useSectionActions } from "./useSectionActions";

// Navigation guard
export { useUnsavedChangesGuard } from "./useUnsavedChangesGuard";
export { useNavigationGuard } from "./useNavigationGuard";
