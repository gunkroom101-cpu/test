/**
 * QAQC Sample Insertion Algorithm
 *
 * Automatically inserts quality control samples at configured frequencies.
 * Pure business logic - no data layer dependencies.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/qaqcInserter.ts
 * Import paths updated to use local types.
 */

import type { SampleDataForGeneration } from "./sample-generator";
import type { QaqcInsertionRule, StandardSequenceEntry } from "./sampleIdGenerator";
import { StandardSequenceManager } from "./sampleIdGenerator";

export const QaqcSampleType = {
	BLK: "BLK",
	STD: "STD",
	PREPDUP: "PREPDUP",
	FDUP: "FDUP",
} as const;

export type QaqcSampleTypeKey = keyof typeof QaqcSampleType;

export interface QaqcInsertionResult {
	samples: SampleDataForGeneration[];
	qaqcCount: {
		blanks: number;
		standards: number;
		duplicates: number;
		total: number;
		BLK: number;
		STD: number;
		PREPDUP: number;
		FDUP: number;
	};
}

/**
 * Insert QAQC samples into a list of regular samples
 * Algorithm:
 * 1. Sort samples by depth
 * 2. Track sample count for each QAQC type
 * 3. Insert QAQC samples at configured frequencies
 * 4. Position QAQC samples at depth + 0.01
 * 5. Link duplicates to parent samples
 */
export function insertQaqcSamples(
	regularSamples: SampleDataForGeneration[],
	rule: QaqcInsertionRule,
	holeId: string,
	project: string,
	startingSequence?: number,
	standardSequence?: StandardSequenceEntry[],
	existingQaqc?: SampleDataForGeneration[],
): QaqcInsertionResult {
	const standardSequenceManager = standardSequence && standardSequence.length > 0
		? new StandardSequenceManager(standardSequence)
		: undefined;

	const existingQaqcByDepth = new Map<string, Set<string>>();
	if (existingQaqc) {
		for (const qaqc of existingQaqc) {
			const depthKey = (qaqc.DepthFrom || 0).toFixed(2);
			if (!existingQaqcByDepth.has(depthKey)) {
				existingQaqcByDepth.set(depthKey, new Set());
			}
			if (qaqc.SampleClassification) {
				existingQaqcByDepth.get(depthKey)!.add(qaqc.SampleClassification);
			}
		}
	}

	const sortedSamples = [...regularSamples].sort((a, b) => {
		const depthA = a.DepthFrom ?? Number.POSITIVE_INFINITY;
		const depthB = b.DepthFrom ?? Number.POSITIVE_INFINITY;
		if (depthA !== depthB) return depthA - depthB;
		return (a.SampleNm ?? "").localeCompare(b.SampleNm ?? "");
	});

	const result: SampleDataForGeneration[] = [];
	let regularSampleCount = 0;
	const qaqcCount = { total: 0, BLK: 0, STD: 0, PREPDUP: 0, FDUP: 0 };
	const lastInsertionAt = { BLK: 0, STD: 0, PREPDUP: 0, FDUP: 0 };

	for (const sample of sortedSamples) {
		sample.SampleClassification = sample.SampleClassification || "ORIG";
		result.push(sample);
		regularSampleCount++;

		const qaqcDepth = ((sample.DepthFrom || 0) + 0.01).toFixed(2);
		const qaqcTypesAtDepth = existingQaqcByDepth.get(qaqcDepth);

		if (qaqcTypesAtDepth) {
			for (const qaqcType of qaqcTypesAtDepth) {
				if (qaqcType in lastInsertionAt) {
					lastInsertionAt[qaqcType as keyof typeof QaqcSampleType] = regularSampleCount;
				}
			}
		}

		const qaqcToInsert: QaqcSampleTypeKey[] = [];

		if (rule.BlankFrequency && regularSampleCount - lastInsertionAt.BLK >= rule.BlankFrequency) {
			qaqcToInsert.push("BLK");
			lastInsertionAt.BLK = regularSampleCount;
		}
		if (rule.StandardFrequency && regularSampleCount - lastInsertionAt.STD >= rule.StandardFrequency) {
			qaqcToInsert.push("STD");
			lastInsertionAt.STD = regularSampleCount;
		}
		if (rule.PrepDupFrequency && regularSampleCount - lastInsertionAt.PREPDUP >= rule.PrepDupFrequency) {
			qaqcToInsert.push("PREPDUP");
			lastInsertionAt.PREPDUP = regularSampleCount;
		}
		if (rule.FDupFrequency && regularSampleCount - lastInsertionAt.FDUP >= rule.FDupFrequency) {
			qaqcToInsert.push("FDUP");
			lastInsertionAt.FDUP = regularSampleCount;
		}

		const insertionOrder: QaqcSampleTypeKey[] = ["STD", "BLK", "FDUP", "PREPDUP"];

		for (const qaqcType of insertionOrder) {
			if (qaqcToInsert.includes(qaqcType)) {
				const qaqcSample = createQaqcSample(sample, qaqcType, standardSequenceManager);
				result.push(qaqcSample);
				qaqcCount[qaqcType]++;
				qaqcCount.total++;
			}
		}
	}

	return {
		samples: result,
		qaqcCount: {
			blanks: qaqcCount.BLK,
			standards: qaqcCount.STD,
			duplicates: qaqcCount.PREPDUP + qaqcCount.FDUP,
			...qaqcCount,
		},
	};
}

function createQaqcSample(
	parentSample: SampleDataForGeneration,
	qaqcType: QaqcSampleTypeKey,
	standardSequenceManager?: StandardSequenceManager,
): SampleDataForGeneration {
	const baseSample: Partial<SampleDataForGeneration> = {
		SampleId: crypto.randomUUID(),
		SampleNm: "",
		CollarId: parentSample.CollarId,
		Organization: parentSample.Organization,
		DepthFrom: (parentSample.DepthFrom || 0) + 0.01,
		DepthTo: undefined,
		IntervalLength: undefined,
		RodNo: parentSample.RodNo,
		SampledBy: parentSample.SampledBy,
		SampleMethod: parentSample.SampleMethod,
		SampledDt: parentSample.SampledDt,
		Comments: parentSample.Comments,
		RowStatus: 0,
		IsLab: false,
		ActiveInd: true,
	};

	switch (qaqcType) {
		case "BLK":
			return {
				...baseSample,
				SampleType: "Chips",
				StandardId: "BLANK",
				SampleWeight: 1.5,
				SampleClassification: "BLK",
				SourceTable: "StandardSample",
				ChkType: "BLK",
			} as SampleDataForGeneration;

		case "STD":
			const standardId = standardSequenceManager?.getNext() || "";
			return {
				...baseSample,
				SampleType: "Pulp",
				SampleWeight: 0.06,
				StandardId: standardId,
				SampleClassification: "STD",
				SourceTable: "StandardSample",
				ChkType: "STD",
			} as SampleDataForGeneration;

		case "PREPDUP":
			return {
				...baseSample,
				SampleType: parentSample.SampleType,
				OriginalSampleId: parentSample.SampleId,
				OriginalSampleNm: parentSample.SampleNm,
				SampleWeight: parentSample.SampleWeight,
				DepthTo: parentSample.DepthTo,
				SourceTable: "SampleQC",
				SampleClassification: "PREPDUP",
				ChkType: "PREPDUP",
				QCClassification: "PREPDUP",
			} as SampleDataForGeneration;

		case "FDUP":
			return {
				...baseSample,
				SampleType: parentSample.SampleType,
				OriginalSampleId: parentSample.SampleId,
				OriginalSampleNm: parentSample.SampleNm,
				SampleWeight: parentSample.SampleWeight,
				DepthTo: parentSample.DepthTo,
				SourceTable: "SampleQC",
				SampleClassification: "FDUP",
				ChkType: "FDUP",
				QCClassification: "FDUP",
			} as SampleDataForGeneration;

		default:
			throw new Error(`Unknown QAQC type: ${qaqcType}`);
	}
}

/** Remove QAQC samples from a sample list (only newly generated ones without rv) */
export function removeQaqcSamples(samples: SampleDataForGeneration[]): SampleDataForGeneration[] {
	return samples.filter(sample =>
		!(sample.SampleClassification
		  && ["BLK", "STD", "PREPDUP", "FDUP"].includes(sample.SampleClassification)
		  && !sample.rv),
	);
}

/** QAQC statistics */
export interface QaqcStatistics {
	totalSamples: number;
	regularSamples: number;
	qaqcSamples: number;
	qaqcPercentage: number;
	byType: { BLK: number; STD: number; PREPDUP: number; FDUP: number };
}

export function getQaqcStatistics(samples: SampleDataForGeneration[]): QaqcStatistics {
	const stats: QaqcStatistics = {
		totalSamples: samples.length,
		regularSamples: 0,
		qaqcSamples: 0,
		qaqcPercentage: 0,
		byType: { BLK: 0, STD: 0, PREPDUP: 0, FDUP: 0 },
	};

	for (const sample of samples) {
		if (sample.SampleClassification && ["BLK", "STD", "PREPDUP", "FDUP"].includes(sample.SampleClassification)) {
			stats.qaqcSamples++;
			if (sample.SampleClassification in stats.byType) {
				stats.byType[sample.SampleClassification as keyof typeof stats.byType]++;
			}
		} else {
			stats.regularSamples++;
		}
	}

	stats.qaqcPercentage = stats.totalSamples > 0
		? (stats.qaqcSamples / stats.totalSamples) * 100
		: 0;

	return stats;
}

/** Preview QAQC insertion without modifying samples */
export function previewQaqcInsertion(
	regularSampleCount: number,
	rule: QaqcInsertionRule,
): QaqcStatistics {
	const byType = {
		BLK: rule.BlankFrequency ? Math.floor(regularSampleCount / rule.BlankFrequency) : 0,
		STD: rule.StandardFrequency ? Math.floor(regularSampleCount / rule.StandardFrequency) : 0,
		PREPDUP: rule.PrepDupFrequency ? Math.floor(regularSampleCount / rule.PrepDupFrequency) : 0,
		FDUP: rule.FDupFrequency ? Math.floor(regularSampleCount / rule.FDupFrequency) : 0,
	};

	const qaqcSamples = Object.values(byType).reduce((sum, count) => sum + count, 0);
	const totalSamples = regularSampleCount + qaqcSamples;

	return {
		totalSamples,
		regularSamples: regularSampleCount,
		qaqcSamples,
		qaqcPercentage: totalSamples > 0 ? (qaqcSamples / totalSamples) * 100 : 0,
		byType,
	};
}
