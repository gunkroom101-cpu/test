import type { Survey, SurveyLog } from "../types/data-contracts";

import { SectionKey } from "../types/data-contracts";

export const ID_FIELD_BY_SECTION: Partial<Record<SectionKey, string>> = {
	[SectionKey.CollarCoordinateSurveyLog]: "CollarCoordinateSurveyLogId",
	[SectionKey.CycloneCleaningLog]: "CycloneCleaningLogId",
	[SectionKey.DrillMethodLog]: "DrillMethodLogId",
	[SectionKey.MetaDataLog]: "MetaDataLogId",
	[SectionKey.GeologyCombinedLog]: "GeologyCombinedLogId",
	[SectionKey.ShearLog]: "ShearLogId",
	[SectionKey.StructureLog]: "StructureLogId",
	[SectionKey.CoreRecoveryRunLog]: "CoreRecoveryRunLogId",
	[SectionKey.FractureCountLog]: "FractureCountLogId",
	[SectionKey.MagSusLog]: "MagSusLogId",
	[SectionKey.RockMechanicLog]: "RockMechanicLogId",
	[SectionKey.RockQualityDesignationLog]: "RockQualityDesignationLogId",
	[SectionKey.SpecificGravityPtLog]: "SpecificGravityPtLogId",
	[SectionKey.AllSamples]: "SampleId",
	[SectionKey.Survey]: "SurveyId",
};

export const LOGGABLE_SECTIONS = new Set<SectionKey>([
	SectionKey.CollarCoordinateSurveyLog,
	SectionKey.CycloneCleaningLog,
	SectionKey.DrillMethodLog,
	SectionKey.MetaDataLog,
	SectionKey.GeologyCombinedLog,
	SectionKey.ShearLog,
	SectionKey.StructureLog,
	SectionKey.CoreRecoveryRunLog,
	SectionKey.FractureCountLog,
	SectionKey.MagSusLog,
	SectionKey.RockMechanicLog,
	SectionKey.RockQualityDesignationLog,
	SectionKey.SpecificGravityPtLog,
	SectionKey.AllSamples,
	SectionKey.Survey,
]);

/**
 * Sections that use the standard flat addRow pattern.
 * Survey uses a nested structure (Survey → SurveyLog[]) and has its own actions.
 */
export const SURVEY_SECTION = SectionKey.Survey;

export function canAddRows(sectionKey: SectionKey | null): sectionKey is SectionKey {
	return !!sectionKey && LOGGABLE_SECTIONS.has(sectionKey);
}

/**
 * Check if a section uses the Survey-specific nested action pattern
 * (as opposed to the standard flat addRow pattern).
 */
export function isSurveySection(sectionKey: SectionKey | null): boolean {
	return sectionKey === SURVEY_SECTION;
}

export function createEmptyRow(sectionKey: SectionKey, context: { drillPlanId?: string | null; organization?: string | null; depthFrom?: number }): Record<string, any> {
	const idField = ID_FIELD_BY_SECTION[sectionKey] || "Id";
	const depthFrom = context.depthFrom || 0;
	const base: Record<string, any> = {
		[idField]: crypto.randomUUID(),
		CollarId: context.drillPlanId || "",
		Organization: context.organization || "",
		RowStatus: 0,
		ValidationStatus: 0,
		ActiveInd: true,
		CreatedOnDt: new Date().toISOString(),
		ModifiedOnDt: new Date().toISOString(),
		DepthFrom: depthFrom,
		DepthTo: depthFrom,
	};

	if (sectionKey === SectionKey.CollarCoordinateSurveyLog) {
		// CollarCoordinateSurveyLog doesn't use depth fields; uses survey date
		delete base.DepthFrom;
		delete base.DepthTo;
		base.SurveyOnDt = new Date().toISOString().split("T")[0];
		base.Validated = false;
		base.Priority = 1;
	}

	if (sectionKey === SectionKey.CycloneCleaningLog) {
		// CycloneCleaningLog uses single Depth field, not DepthFrom/DepthTo interval
		delete base.DepthFrom;
		delete base.DepthTo;
		base.Depth = context.depthFrom || 0;
		base.Rod_Number = 0;
		base.CycloneCleaningId = crypto.randomUUID();
		base.LoggedBy = "";
		base.DriLatitudeLongitudeOperator = "";
		base.DataSource = "WEB";
	}

	if (sectionKey === SectionKey.DrillMethodLog) {
		base.DrillMethodId = crypto.randomUUID();
		base.DrillCompany = "";
		base.DrillRigType = "";
		base.DrillSize = "";
		base.DrillType = "";
		base.SampleType = "";
	}

	if (sectionKey === SectionKey.MetaDataLog) {
		base.MetaDataId = crypto.randomUUID();
		base.LoggingEventId = crypto.randomUUID();
		base.Casing = "";
		base.CasingClass = "";
		base.CasingSize = "";
		base.Priority = 1;
		base.DataSource = "WEB";
	}

	if (sectionKey === SectionKey.AllSamples) {
		base.SampleNm = "";
		base.EntityTypeId = 0;
		base.IsLab = false;
		base.SampleRegisterRowStatus = 0;
	}

	return base;
}

// ============================================================================
// Survey-Specific Row Factories
// ============================================================================

/**
 * Create a new empty SurveyLog row for insertion into a Survey.
 *
 * @param context - drillPlanId, organization, depthFrom for auto-population
 * @returns A partial SurveyLog with generated SurveyLogId
 */
export function createEmptySurveyLog(context: {
	surveyId: string;
	drillPlanId?: string | null;
	organization?: string | null;
	depthFrom?: number;
	loggingEventId?: string;
}): SurveyLog {
	const now = new Date().toISOString();
	return {
		SurveyLogId: crypto.randomUUID(),
		SurveyId: context.surveyId,
		CollarId: context.drillPlanId || "",
		Organization: context.organization || "",
		Depth: context.depthFrom ?? 0,
		Dip: null as any,
		AzimuthUTM: null as any,
		AzimuthMagnetic: null as any,
		DipDeviation: null as any,
		AzimuthDeviation: null as any,
		DownHoleSurveyMethod: "",
		SurveyInstrument: "",
		SurveyOperator: "",
		SurveyCompany: "",
		MagneticFieldStrength: null as any,
		MagneticInclination: null as any,
		MagneticStatus: "",
		SurveyedOnDt: now,
		SurveyReliability: "",
		Grid: "",
		DataSource: "Manual",
		SupersededById: null as any,
		ActiveInd: true,
		RowStatus: 0,
		ValidationStatus: 0,
		LoggingEventId: context.loggingEventId || "",
		Comments: "",
		CreatedOnDt: now,
		ModifiedOnDt: now,
	} as unknown as SurveyLog;
}

/**
 * Create a new empty Survey with a default first SurveyLog.
 *
 * @param surveyName - Name for the new survey (e.g. "Survey - Feb 14")
 * @param context - drillPlanId, organization for auto-population
 * @returns A Survey object with one empty SurveyLog
 */
export function createEmptySurvey(
	surveyName: string,
	context: {
		drillPlanId?: string | null;
		organization?: string | null;
		loggingEventType?: string;
		loggingReason?: string;
	},
): Survey {
	const surveyId = crypto.randomUUID();
	const loggingEventId = crypto.randomUUID();
	const now = new Date().toISOString();

	const firstLog = createEmptySurveyLog({
		surveyId,
		drillPlanId: context.drillPlanId,
		organization: context.organization,
		depthFrom: 0,
		loggingEventId: loggingEventId
	});

	return {
		SurveyId: surveyId,
		CollarId: context.drillPlanId || "",
		Organization: context.organization || "",
		SurveyNm: surveyName,
		LoggingEventId: loggingEventId,
		loggingEvent: { LoggingEventId: loggingEventId, LoggingEventType: context.loggingEventType, LoggingReason: context.loggingReason },
		// LoggingEventType: context.loggingEventType || "",
		// LoggingReason: context.loggingReason || "",
		// // SupersededById: null as any,
		ActiveInd: true,
		// RowStatus: 0,
		// // ValidationStatus: 0,
		CreatedOnDt: now,
		ModifiedOnDt: now,
		surveyLogs: [firstLog],
	} as Survey;
}

/**
 * Generate a default survey name with a human-readable date.
 * Pattern: "Survey - MMM DD, YYYY"
 *
 * @param existingCount - Number of existing surveys (for de-duplication)
 * @returns Default survey name string
 */
export function generateDefaultSurveyName(existingCount: number = 0): string {
	const date = new Date();
	const month = date.toLocaleString("en-US", { month: "short" });
	const day = date.getDate();
	const year = date.getFullYear();

	const base = `Survey - ${month} ${day}, ${year}`;
	if (existingCount === 0) return base;
	return `${base} (${existingCount + 1})`;
}
