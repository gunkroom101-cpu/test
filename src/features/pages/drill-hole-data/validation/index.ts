/**
 * Drill-Hole-Data Validation Layer
 *
 * Barrel export for all validation schemas and validators.
 *
 * TWO-TIER VALIDATION PATTERN:
 * - Tier 1: Database validators (BLOCKING - prevents saves)
 * - Tier 2: Save validators (NON-BLOCKING - warnings only)
 *
 * @module drill-hole-data/validation
 */

// ============================================================================
// Base Schemas & Helpers
// ============================================================================

export * from "./base-schemas";
export { validateDepthInterval } from "./base-schemas";
export * from "./validation-helpers";

// ============================================================================
// RigSetup Validation
// ============================================================================

export {
	rigSetupSchema,
	createEmptyRigSetupData,
	validateRigSetupSchema,
	safeValidateRigSetupSchema,
	type RigSetupData,
} from "./rigsetup-schemas";

export { createRigSetupDatabaseValidator } from "./rigsetup-database-validator";
export { createRigSetupSaveValidator } from "./rigsetup-save-validator";

// ============================================================================
// CollarCoordinateSurveyLog Validation
// ============================================================================

export {
	collarCoordinateSchema,
	createEmptyCollarCoordinateData,
	validateCollarCoordinateSchema,
	safeValidateCollarCoordinateSchema,
	type CollarCoordinateData,
} from "./collarcoordinate-schemas";

export { createCollarCoordinateDatabaseValidator } from "./collarcoordinate-database-validator";
export { createCollarCoordinateSaveValidator } from "./collarcoordinate-save-validator";

// ============================================================================
// CollarCoordinateSurveyLog Validation (Array Section)
// ============================================================================

export { createCollarCoordinateSurveyLogDatabaseValidator } from "./collarcoordinatesurveylog-database-validator";
export { createCollarCoordinateSurveyLogSaveValidator } from "./collarcoordinatesurveylog-save-validator";
export {
	createEmptyCollarCoordinateSurveyLogData,
	createEmptyCollarCoordinateSurveyLogArrayData,
} from "./collarcoordinatesurveylog-factory";
export {
	collarCoordinateSurveyLogSchema,
	createEmptyCollarCoordinateSurveyLogDrawerData,
	validateCollarCoordinateSurveyLogSchema,
	safeValidateCollarCoordinateSurveyLogSchema,
	type CollarCoordinateSurveyLogData,
} from "./collarcoordinatesurveylog-schemas";

// ============================================================================
// GeologyCombinedLog Validation
// ============================================================================

export {
	geologyCombinedLogSchema,
	createEmptyGeologyCombinedLogData,
	validateGeologyCombinedLogSchema,
	safeValidateGeologyCombinedLogSchema,
	type GeologyCombinedLogData,
} from "./geologycombinedlog-schemas";

export { createGeologyCombinedLogDatabaseValidator } from "./geologycombinedlog-database-validator";
export { createGeologyCombinedLogSaveValidator } from "./geologycombinedlog-save-validator";

// ============================================================================
// Survey Validation
// ============================================================================

export {
	validateSurveyLogDatabase,
	validateSurveyLogSave,
	validateNoCollisions,
	createSurveyLogDatabaseValidator,
	createSurveyLogSaveValidator,
	createSurveyDatabaseValidator,
	createSurveySaveValidator,
	createEmptySurveyLogData,
	createEmptySurveyData,
} from "./survey-schemas";

// ============================================================================
// CycloneCleaningLog Validation
// ============================================================================

export {
	cycloneCleaningLogSchema,
	createEmptyCycloneCleaningLogData,
	type CycloneCleaningLogData,
} from "./cyclonecleaninglog-schemas";

// ============================================================================
// DrillMethodLog Validation
// ============================================================================

export {
	drillMethodLogSchema,
	createEmptyDrillMethodLogData,
	type DrillMethodLogData,
} from "./drillmethodlog-schemas";

// ============================================================================
// MetaDataLog Validation
// ============================================================================

export {
	metaDataLogSchema,
	createEmptyMetaDataLogData,
	type MetaDataLogData,
} from "./metadatalog-schemas";

// ============================================================================
// TODO: Add more entity validators as needed
// ============================================================================

/**
 * Future validators to implement:
 * - ShearLog
 * - StructureLog
 * - CoreRecoveryRunLog
 * - FractureCountLog
 * - MagSusLog
 * - RockMechanicLog
 * - RockQualityDesignationLog
 * - SpecificGravityPtLog
 * - AllSamples
 * - Dispatch
 *
 * Pattern:
 * 1. Create *-schemas.ts (Zod schema + type + factory)
 * 2. Create *-database-validator.ts (Tier 1 - blocking)
 * 3. Create *-save-validator.ts (Tier 2 - warnings)
 * 4. Export all from this index
 */
