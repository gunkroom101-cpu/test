/**
 * QAQC Types
 * Copied from Migrate/src/types/qaqc.ts (the canonical source)
 * These types match what the chart/filter/failure-log components expect.
 */

// ============================================================================
// Chart Data Types
// ============================================================================

export interface ShewhartChartData {
	sampledDt: string;
	standardId: string;
	sampleId: string;
	labCode: string;
	batchNo: string;
	element: string;
	result: number;
	expectedValue: number;
	expectedStDev: number;
	zScore: number;
	upper3SD: number;
	upper2SD: number;
	lower2SD: number;
	lower3SD: number;
	qcStatus: "PASS" | "WARN" | "FAIL";
	isFailure: boolean;
	isWarning: boolean;
}

export interface DuplicateScatterData {
	sampledDt: string;
	duplicateType: "DUP" | "FDUP" | "PREPDUP";
	element: string;
	labCode: string;
	batchNo: string;
	originalValue: number;
	duplicateValue: number;
	absDifference: number;
	avgGrade: number;
	gradeCategory: "Low Grade" | "Medium Grade" | "High Grade";
	rpd: number;
	isHighRPD: boolean;
}

export interface BiasTrendData {
	year: number;
	month: number;
	yearMonth: string;
	monthStart: string;
	labCode: string;
	element: string;
	standardCount: number;
	avgZScore: number;
	stDevZScore: number;
	failureRate_Pct: number;
	biasCategory: "High Bias" | "Slight Bias" | "Low Bias" | "No Bias";
	hasSignificantBias: boolean;
}

export interface QaqcChartData {
	shewhart: ShewhartChartData[];
	scatter: DuplicateScatterData[];
	bias: BiasTrendData[];
}

// ============================================================================
// Failure Log Types
// ============================================================================

export interface QaqcFailure {
	id: string;
	batchNo: string;
	labCode: string;
	element: string;
	qcType: "STANDARD" | "BLANK" | "DUPLICATE";
	failCount: number;
	totalSamples: number;
	failureRate: number;
	detectedDate: string;
	status: "ACTIVE" | "REVIEWING" | "UNDER_REVIEW" | "RESOLVED" | "SIGNED_OFF";
	assignedTo?: string;
	comments?: string;
	reviewedBy?: string;
	reviewedAt?: string;
	failedStandards: string[];
	failedSamples: string[];
}

// ============================================================================
// Filter Types
// ============================================================================

export type QCType = "STD" | "BLK" | "DUP" | "FDUP" | "PREPDUP";

export interface QaqcFilters {
	dateFrom: string;
	dateTo: string;
	elements: string[];
	labCodes: string[];
	qcTypes: QCType[];
	standardIds: string[];
}

export interface QaqcFilterSet {
	id: string;
	name: string;
	description?: string;
	filters: QaqcFilters;
	organization: string;
	createdBy?: string;
	createdDate: string;
	isDefault?: boolean;
}

// ============================================================================
// Status Types
// ============================================================================

export interface QaqcHoleStatus {
	status: "PASS" | "FAIL" | "WARN" | "PENDING" | "NO_QC" | "NO_DATA";
	details: string;
	failedBatchCount: number;
	totalBatchCount: number;
	latestBatchDate: string | null;
	totalQCSamples: number;
	totalFailedQC: number;
}

export interface QaqcBatchSummary {
	batchNo: string;
	labCode: string;
	labFinalDt: string;
	totalQCSamples: number;
	passCount: number;
	failCount: number;
	warnCount: number;
	failureRate_Pct: number;
	batchStatus: "PASS" | "FAIL" | "WARN";
}
