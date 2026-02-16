/**
 * Sample Generation Utilities
 *
 * Pure functions for generating sample intervals from depth ranges.
 * No side effects - easy to test and reuse.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/sample-generator.ts
 * No changes needed - pure business logic with no data layer dependencies.
 */

/**
 * Minimal sample data interface for generation (avoids coupling to full API type)
 */
export interface SampleDataForGeneration {
	SampleId: string;
	SampleNm: string;
	CollarId: string;
	Organization: string;
	DepthFrom: number;
	DepthTo: number;
	IntervalLength?: number;
	SampleType?: string;
	SampledDt?: string;
	SampledBy?: string;
	OriginalSampleId?: string;
	OriginalSampleNm?: string;
	SourceTable?: string;
	SampleClassification?: string;
	QCClassification?: string;
	StandardId?: string;
	Comments?: string;
	RowStatus: number;
	IsLab?: boolean;
	ActiveInd: boolean;
	rv?: string;
	SampleWeight?: number;
	SampleMethod?: string;
	RodNo?: string;
	ChkType?: string;
	[key: string]: any;
}

export interface SampleGenerationOptions {
	totalDepth: number;
	intervalSize: number;
	existingSamples: SampleDataForGeneration[];
	collarId: string;
	organization: string;
	holeNm: string;
	project: string;
}

/**
 * Generate sample intervals from 0 to totalDepth at specified intervals
 * Skips depths where regular samples already exist
 */
export function generateSampleIntervals(
	options: SampleGenerationOptions,
): SampleDataForGeneration[] {
	const {
		totalDepth,
		intervalSize,
		existingSamples,
		collarId,
		organization,
	} = options;

	if (totalDepth <= 0) throw new Error("Total depth must be greater than 0");
	if (intervalSize <= 0) throw new Error("Interval size must be greater than 0");

	const generatedSamples: SampleDataForGeneration[] = [];

	for (let depth = 0; depth < totalDepth; depth += intervalSize) {
		const fromDepth = Number(depth.toFixed(2));
		const toDepth = Number(Math.min(depth + intervalSize, totalDepth).toFixed(2));

		const existingSampleAtDepth = existingSamples.find(
			sample => sample.DepthFrom === fromDepth,
		);

		if (existingSampleAtDepth) continue;

		generatedSamples.push({
			SampleId: crypto.randomUUID(),
			SampleNm: "",
			CollarId: collarId,
			Organization: organization,
			DepthFrom: fromDepth,
			DepthTo: toDepth,
			IntervalLength: Number((toDepth - fromDepth).toFixed(2)),
			SampleType: undefined,
			SampledDt: undefined,
			SampledBy: undefined,
			OriginalSampleId: undefined,
			OriginalSampleNm: undefined,
			SourceTable: "Sample",
			SampleClassification: undefined,
			StandardId: undefined,
			Comments: undefined,
			RowStatus: 0,
			IsLab: false,
			ActiveInd: true,
			rv: "",
		});
	}

	console.log(`✨ [sample-generator] Generated ${generatedSamples.length} new sample intervals`);
	return generatedSamples;
}

/** Filter regular samples (exclude QAQC) */
export function filterRegularSamples(samples: SampleDataForGeneration[]): SampleDataForGeneration[] {
	return samples.filter(
		sample =>
			!sample.SampleClassification
			|| !["BLK", "STD", "PREPDUP", "FDUP"].includes(sample.SampleClassification),
	);
}

/** Filter QAQC samples only */
export function filterQaqcSamples(samples: SampleDataForGeneration[]): SampleDataForGeneration[] {
	return samples.filter(
		sample =>
			sample.SampleClassification
			&& ["BLK", "STD", "PREPDUP", "FDUP"].includes(sample.SampleClassification),
	);
}

/** Sort samples by depth (DepthFrom ascending) */
export function sortByDepth(samples: SampleDataForGeneration[]): SampleDataForGeneration[] {
	return [...samples].sort((a, b) => (a.DepthFrom ?? 0) - (b.DepthFrom ?? 0));
}

/** Validate sample depth intervals */
export interface SampleValidationResult {
	isValid: boolean;
	errors: string[];
	warnings: string[];
}

export function validateSampleIntervals(samples: SampleDataForGeneration[]): SampleValidationResult {
	const errors: string[] = [];
	const warnings: string[] = [];
	const sorted = sortByDepth(samples);

	for (let i = 0; i < sorted.length; i++) {
		const current = sorted[i];

		if (current.DepthTo <= current.DepthFrom) {
			errors.push(
				`Sample ${current.SampleNm || current.SampleId}: DepthTo (${current.DepthTo}) must be greater than DepthFrom (${current.DepthFrom})`,
			);
		}

		if (i < sorted.length - 1) {
			const next = sorted[i + 1];
			if (current.DepthTo > next.DepthFrom) {
				errors.push(
					`Sample overlap: ${current.SampleNm || current.SampleId} (${current.DepthFrom}-${current.DepthTo}) overlaps with ${next.SampleNm || next.SampleId} (${next.DepthFrom}-${next.DepthTo})`,
				);
			}
			if (current.DepthTo < next.DepthFrom) {
				const gap = next.DepthFrom - current.DepthTo;
				if (gap > 0.01) {
					warnings.push(
						`Gap of ${gap.toFixed(2)}m between samples: ${current.SampleNm || current.SampleId} ends at ${current.DepthTo}m and ${next.SampleNm || next.SampleId} starts at ${next.DepthFrom}m`,
					);
				}
			}
		}
	}

	return { isValid: errors.length === 0, errors, warnings };
}
