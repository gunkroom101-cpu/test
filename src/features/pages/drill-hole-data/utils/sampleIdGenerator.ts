/**
 * Sample ID Generator
 *
 * Generates unique sample IDs following the format: {Prefix}_{SequenceNumber}
 * Examples: SORES_F183284, SORES_F183285, etc.
 *
 * Migrated from Migrate/src/pages/drill-hole/utils/sampleIdGenerator.ts
 * No changes needed - pure business logic with no data layer dependencies.
 */

import type { SampleDataForGeneration } from "./sample-generator";

export interface StandardSequenceEntry {
	StandardId: string;
	SortOrder: number;
	IsRepeatStart: boolean;
}

export interface QaqcInsertionRule {
	QCInsertionRuleId?: string;
	SampleIdPrefix: string;
	SampleIntervalSize?: number;
	BlankFrequency?: number;
	StandardFrequency?: number;
	PrepDupFrequency?: number;
	FDupFrequency?: number;
	StandardSequence?: StandardSequenceEntry[];
	[key: string]: any;
}

export interface SampleIdGeneratorConfig {
	prefix: string;
	startingSequence: number;
	format?: "standard";
}

export class SampleIdGenerator {
	private currentSequence: number;
	private prefix: string;
	private format: "standard";

	constructor(config: SampleIdGeneratorConfig) {
		this.prefix = config.prefix;
		this.currentSequence = config.startingSequence;
		this.format = config.format || "standard";
	}

	/** Generate next sample ID in sequence */
	public getNextId(holeCounter: string): string {
		const id = `${this.prefix}${holeCounter}${this.currentSequence.toString().padStart(5, "0")}`;
		this.currentSequence++;
		return id;
	}

	/** Get current sequence without incrementing */
	public getCurrentSequence(): number {
		return this.currentSequence;
	}

	/** Set the sequence to a specific value */
	public setSequence(sequence: number): void {
		this.currentSequence = sequence;
	}

	/** Validate sample ID format */
	public static validateSampleId(sampleId: string, prefix: string): boolean {
		const regex = new RegExp(`^${prefix}\\d+$`);
		return regex.test(sampleId);
	}

	/** Extract sequence number from sample ID */
	public static extractSequence(sampleId: string, prefix: string): number | null {
		const regex = new RegExp(`^${prefix}(\\d+)$`);
		const match = sampleId.match(regex);
		return match ? Number.parseInt(match[1], 10) : null;
	}

	/** Find the highest sequence number in existing samples */
	public static findMaxSequence(samples: SampleDataForGeneration[], prefix: string): number {
		let maxSequence = 0;
		for (const sample of samples) {
			const sequence = this.extractSequence(sample.SampleNm, prefix);
			if (sequence !== null && sequence > maxSequence) {
				maxSequence = sequence;
			}
		}
		return maxSequence;
	}

	/** Create generator from QAQC rule */
	public static fromQaqcRule(rule: QaqcInsertionRule): SampleIdGenerator {
		return new SampleIdGenerator({
			prefix: rule.SampleIdPrefix,
			startingSequence: 1,
		});
	}

	/** Create generator with auto-detection from existing samples */
	public static fromExistingSamples(
		samples: SampleDataForGeneration[],
		rule: QaqcInsertionRule,
	): SampleIdGenerator {
		const maxSequence = this.findMaxSequence(samples, rule.SampleIdPrefix);
		return new SampleIdGenerator({
			prefix: rule.SampleIdPrefix,
			startingSequence: maxSequence > 0 ? maxSequence + 1 : 1,
		});
	}

	/**
	 * Renumber sample IDs sequentially by depth order
	 * Preserves existing samples (those with rv), only renumbers newly generated samples
	 */
	public static renumberSamplesByDepth(
		samples: SampleDataForGeneration[],
		prefix: string,
		startingSequence: number = 1,
		holeCounter: string,
	): SampleDataForGeneration[] {
		const sortedSamples = [...samples].sort((a, b) => {
			const depthA = a.DepthFrom ?? Number.POSITIVE_INFINITY;
			const depthB = b.DepthFrom ?? Number.POSITIVE_INFINITY;
			if (depthA !== depthB) return depthA - depthB;
			if (a.SampleNm !== b.SampleNm) return (a.SampleNm ?? "").localeCompare(b.SampleNm ?? "");
			return (a.SampleClassification ?? "").localeCompare(b.SampleClassification ?? "");
		});

		const existingSamples = sortedSamples.filter(s => s.rv);
		const samplesToRenumber = sortedSamples.filter(s => !s.rv);

		const generator = new SampleIdGenerator({
			prefix,
			startingSequence,
			format: "standard",
		});

		const sampleIdToNewName: Map<string, string> = new Map();

		const renumberedNewSamples = samplesToRenumber.map((sample) => {
			const updatedSample = { ...sample };
			const newSampleNm = generator.getNextId(holeCounter);
			updatedSample.SampleNm = newSampleNm;
			sampleIdToNewName.set(sample.SampleId, newSampleNm);
			return updatedSample;
		});

		const allRenumberedSamples = [...existingSamples, ...renumberedNewSamples];
		const finalSortedSamples = allRenumberedSamples.sort((a, b) => (a.DepthFrom || 0) - (b.DepthFrom || 0));

		finalSortedSamples.forEach((sample) => {
			if (sample.OriginalSampleId && sampleIdToNewName.has(sample.OriginalSampleId)) {
				sample.OriginalSampleNm = sampleIdToNewName.get(sample.OriginalSampleId)!;
			}
		});

		return finalSortedSamples;
	}
}

/** Generate a batch of sample IDs */
export function generateSampleIdBatch(
	generator: SampleIdGenerator,
	count: number,
	holeCounter: string,
): string[] {
	const ids: string[] = [];
	for (let i = 0; i < count; i++) {
		ids.push(generator.getNextId(holeCounter));
	}
	return ids;
}

/**
 * Manages cycling through ordered standard sequence with repeat section
 */
export class StandardSequenceManager {
	private sequence: StandardSequenceEntry[];
	private repeatStartIndex: number;
	private currentIndex: number;
	private hasCompletedFullCycle: boolean;

	constructor(sequence: StandardSequenceEntry[]) {
		this.sequence = [...sequence].sort((a, b) => a.SortOrder - b.SortOrder);
		this.repeatStartIndex = sequence.findIndex(s => s.IsRepeatStart);
		this.currentIndex = 0;
		this.hasCompletedFullCycle = false;
	}

	/** Get next standard ID in sequence */
	public getNext(): string | null {
		if (this.sequence.length === 0) return null;

		const currentStandard = this.sequence[this.currentIndex];
		const standardId = currentStandard.StandardId;

		this.currentIndex++;

		if (this.currentIndex >= this.sequence.length) {
			if (!this.hasCompletedFullCycle && this.repeatStartIndex >= 0) {
				this.hasCompletedFullCycle = true;
				this.currentIndex = this.repeatStartIndex;
			} else {
				this.currentIndex = 0;
			}
		}

		return standardId;
	}

	public reset(): void {
		this.currentIndex = 0;
		this.hasCompletedFullCycle = false;
	}

	public getCurrentIndex(): number {
		return this.currentIndex;
	}

	public getLength(): number {
		return this.sequence.length;
	}
}
