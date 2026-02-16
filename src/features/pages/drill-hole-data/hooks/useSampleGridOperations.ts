/**
 * useSampleGridOperations Hook
 *
 * Encapsulates ALL sample-specific business operations for the grid:
 * - Sample generation from depth intervals
 * - QAQC insertion at configured frequencies
 * - Renumbering by depth order
 * - Remove QAQC samples
 * - Validate sample intervals
 * - QAQC statistics
 *
 * Migrated from Migrate/src/pages/drill-hole/hooks/useSampleOperations.ts
 * - Replaced useDrillHoleStore with useDrillHoleDataStore
 * - Uses local utility imports (sample-generator, qaqcInserter, sampleIdGenerator)
 * - All data changes go through the store's updateSectionData
 *
 * @module drill-hole-data/hooks
 */

import { App } from "antd";
import { useCallback } from "react";

import { useDrillHoleDataStore } from "../store";
import { SectionKey } from "../types/data-contracts";

import type { SampleDataForGeneration } from "../utils/sample-generator";
import type { QaqcInsertionRule } from "../utils/sampleIdGenerator";
import {
	generateSampleIntervals,
	filterRegularSamples,
	filterQaqcSamples,
	validateSampleIntervals,
} from "../utils/sample-generator";
import {
	insertQaqcSamples,
	removeQaqcSamples,
	getQaqcStatistics,
} from "../utils/qaqcInserter";
import { SampleIdGenerator } from "../utils/sampleIdGenerator";

/**
 * Hook for sample grid business operations
 * Returns functions for generating, inserting QAQC, renumbering, etc.
 */
export function useSampleGridOperations() {
	const { message } = App.useApp();
	const updateSectionData = useDrillHoleDataStore(state => state.updateSectionData);
	const sampleSection = useDrillHoleDataStore(state => state.sections[SectionKey.AllSamples]);
	const vwCollar = useDrillHoleDataStore(state => state.vwCollar);

	/**
	 * Generate samples from depth intervals
	 * Creates samples from 0 to totalDepth at specified intervals, then inserts QAQC
	 */
	const generateSamples = useCallback(
		async (options: {
			totalDepth: number;
			intervalSize: number;
			qaqcRule: QaqcInsertionRule | null;
			holeNm: string;
			project: string;
			holeCounter: string;
		}) => {
			const { totalDepth, intervalSize, qaqcRule, holeNm, project, holeCounter } = options;

			try {
				if (!totalDepth || totalDepth <= 0) {
					message.error("Invalid total depth. Please set a valid total depth first.");
					return;
				}

				if (!qaqcRule) {
					message.error("No QAQC rule configured. Please configure rules first.");
					return;
				}

				if (
					qaqcRule.StandardFrequency
					&& qaqcRule.StandardFrequency > 0
					&& (!qaqcRule.StandardSequence || qaqcRule.StandardSequence.length === 0)
				) {
					message.error("StandardSequence must be configured when StandardFrequency is set.");
					return;
				}

				const currentSamples: SampleDataForGeneration[] = Array.isArray(sampleSection?.data) ? sampleSection.data : [];
				const existingFromDB = currentSamples.filter((sample: any) => sample.rv);
				const existingRegularSamples = filterRegularSamples(existingFromDB);
				const existingQaqcSamples = filterQaqcSamples(existingFromDB);

				const collarId = vwCollar?.CollarId || "";
				const organization = vwCollar?.Organization || "";

				// Generate new regular samples
				const generatedSamples = generateSampleIntervals({
					totalDepth,
					intervalSize,
					existingSamples: existingRegularSamples,
					collarId,
					organization,
					holeNm,
					project,
				});

				const allRegularSamples = [...existingRegularSamples, ...generatedSamples];

				const standardSequence = qaqcRule.StandardSequence?.filter(
					(seq: any) => seq.SortOrder !== undefined && seq.IsRepeatStart !== undefined,
				);

				const { samples: regularAndNewQaqc, qaqcCount } = insertQaqcSamples(
					allRegularSamples,
					qaqcRule,
					holeNm,
					project,
					undefined,
					standardSequence,
					existingQaqcSamples,
				);

				const allSamples = [...regularAndNewQaqc, ...existingQaqcSamples];

				const maxExistingSequence = SampleIdGenerator.findMaxSequence(allSamples, qaqcRule.SampleIdPrefix);
				const nextSequence = maxExistingSequence > 0 ? maxExistingSequence + 1 : 1;

				const renumberedSamples = SampleIdGenerator.renumberSamplesByDepth(
					allSamples,
					qaqcRule.SampleIdPrefix,
					nextSequence,
					holeCounter,
				);

				updateSectionData(SectionKey.AllSamples, renumberedSamples);

				message.success(
					`Generated ${generatedSamples.length} new samples with ${qaqcCount.total} QAQC samples `
					+ `(${qaqcCount.blanks} blanks, ${qaqcCount.standards} standards, ${qaqcCount.duplicates} duplicates). `
					+ `${existingRegularSamples.length} existing samples preserved.`,
				);

				return renumberedSamples;
			} catch (error: any) {
				console.error("Error generating samples:", error);
				message.error(`Failed to generate samples: ${error.message}`);
				throw error;
			}
		},
		[sampleSection?.data, vwCollar, updateSectionData, message],
	);

	/**
	 * Insert QAQC samples into existing regular samples
	 * Removes old generated QAQC and inserts new based on current rule
	 */
	const insertQaqc = useCallback(
		async (qaqcRule: QaqcInsertionRule | null, holeNm: string, project: string) => {
			try {
				if (!qaqcRule) {
					message.error("No QAQC rule configured. Please configure rules first.");
					return;
				}

				const currentSamples: SampleDataForGeneration[] = Array.isArray(sampleSection?.data) ? sampleSection.data : [];
				const regularSamples = removeQaqcSamples(currentSamples);

				const maxSequence = SampleIdGenerator.findMaxSequence(regularSamples, qaqcRule.SampleIdPrefix);
				const nextSequence = maxSequence > 0 ? maxSequence + 1 : 1;

				const standardSequence = qaqcRule.StandardSequence?.filter(
					(seq: any) => seq.SortOrder !== undefined && seq.IsRepeatStart !== undefined,
				);

				const { samples: samplesWithQaqc, qaqcCount } = insertQaqcSamples(
					regularSamples,
					qaqcRule,
					holeNm,
					project,
					nextSequence,
					standardSequence,
				);

				updateSectionData(SectionKey.AllSamples, samplesWithQaqc);

				message.success(
					`Generated ${qaqcCount.total} QAQC samples `
					+ `(${qaqcCount.blanks} blanks, ${qaqcCount.standards} standards, ${qaqcCount.duplicates} duplicates)`,
				);

				return samplesWithQaqc;
			} catch (error: any) {
				console.error("Error generating QAQC samples:", error);
				message.error(`Failed to generate QAQC samples: ${error.message}`);
				throw error;
			}
		},
		[sampleSection?.data, updateSectionData, message],
	);

	/**
	 * Renumber samples by depth order
	 */
	const renumberByDepth = useCallback(
		async (qaqcRule: QaqcInsertionRule | null, holeCounter: string) => {
			try {
				if (!qaqcRule) {
					message.error("No QAQC rule configured. Please configure rules first.");
					return;
				}

				const currentSamples: SampleDataForGeneration[] = Array.isArray(sampleSection?.data) ? sampleSection.data : [];
				const allSamples = currentSamples.filter((row: any) => row.DepthTo > 0);

				const maxSequence = SampleIdGenerator.findMaxSequence(allSamples, qaqcRule.SampleIdPrefix);
				const nextSequence = maxSequence > 0 ? maxSequence + 1 : 1;

				const renumbered = SampleIdGenerator.renumberSamplesByDepth(
					allSamples,
					qaqcRule.SampleIdPrefix,
					nextSequence,
					holeCounter,
				);

				updateSectionData(SectionKey.AllSamples, renumbered);
				message.success(`Renumbered ${renumbered.length} samples by depth order`);
				return renumbered;
			} catch (error: any) {
				console.error("Error renumbering samples:", error);
				message.error(`Failed to renumber samples: ${error.message}`);
				throw error;
			}
		},
		[sampleSection?.data, updateSectionData, message],
	);

	/**
	 * Remove QAQC samples from the grid (only newly generated ones)
	 */
	const removeQaqc = useCallback(async () => {
		try {
			const currentSamples: SampleDataForGeneration[] = Array.isArray(sampleSection?.data) ? sampleSection.data : [];
			const regularOnly = removeQaqcSamples(currentSamples);
			updateSectionData(SectionKey.AllSamples, regularOnly);

			const removedCount = currentSamples.length - regularOnly.length;
			message.success(`Removed ${removedCount} QAQC samples`);
			return regularOnly;
		} catch (error: any) {
			console.error("Error removing QAQC samples:", error);
			message.error(`Failed to remove QAQC samples: ${error.message}`);
			throw error;
		}
	}, [sampleSection?.data, updateSectionData, message]);

	/**
	 * Validate sample intervals (check for overlaps and gaps)
	 */
	const validateSamples = useCallback(() => {
		const currentSamples: SampleDataForGeneration[] = Array.isArray(sampleSection?.data) ? sampleSection.data : [];
		const result = validateSampleIntervals(currentSamples);

		if (!result.isValid) {
			message.error({
				content: `Validation errors found:\n${result.errors.map(err => `• ${err}`).join("\n")}`,
				duration: 5,
			});
		}

		if (result.warnings.length > 0) {
			message.warning({
				content: `Validation warnings:\n${result.warnings.map(warn => `• ${warn}`).join("\n")}`,
				duration: 5,
			});
		}

		return result;
	}, [sampleSection?.data, message]);

	/**
	 * Get QAQC statistics from current samples
	 */
	const getStats = useCallback(() => {
		const currentSamples: SampleDataForGeneration[] = Array.isArray(sampleSection?.data) ? sampleSection.data : [];
		const rawStats = getQaqcStatistics(currentSamples);
		return {
			...rawStats,
			blanks: rawStats.byType.BLK,
			standards: rawStats.byType.STD,
			duplicates: rawStats.byType.PREPDUP + rawStats.byType.FDUP,
		};
	}, [sampleSection?.data]);

	return {
		generateSamples,
		insertQaqc,
		renumberByDepth,
		removeQaqc,
		validateSamples,
		getStats,
	};
}
