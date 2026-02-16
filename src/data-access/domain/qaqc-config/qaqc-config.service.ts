/**
 * QAQC Configuration Service
 *
 * Business logic layer for QAQC configuration management.
 * All data operations go through the existing dataLayer (dbService)
 * which handles online/offline mode switching automatically.
 *
 * Covers:
 * - Module A: Reference Materials (Standards)
 * - Module B: Statistical Limits & Rules
 * - Module C: QC Insertion Patterns
 * - Module D: Lab & Method Configuration
 *
 * Architecture:
 * - Uses dataLayer from dbService.ts (the single interface to data)
 * - dataLayer handles OFFLINE (Dexie) / ONLINE (API) switching
 * - Follows the same pattern as collarService.ts
 *
 * @module data-access/domain/qaqc-config
 */

import type {
	AssayElement,
	AssayLab,
	AssayLabElementAlias,
	AssayLabMethod,
	AssayMethodGeneric,
	QcFilteredset,
	QcInsertionRule,
	QcInsertionRuleStandardSequence,
	QcReference,
	QcReferenceType,
	QcReferenceValue,
	QcRule,
	QcStatisticalLimits,
} from "../../api/database/data-contracts";
import { dataLayer } from "../../services/dbService";

/**
 * Normalize dataLayer FindAll result to always return an array.
 * dataLayer returns T[] in offline mode but { data: T[], meta: {} } in online mode.
 */
function normalizeArray<T>(result: any): T[] {
	if (Array.isArray(result)) return result;
	if (result?.data && Array.isArray(result.data)) return result.data;
	return [];
}

/**
 * QAQC Config Service
 * Wraps dataLayer methods with domain-specific convenience functions
 */
export const qaqcConfigService = {

	// ============================================================================
	// Module A: Reference Materials (Standards)
	// ============================================================================

	/**
	 * Get all reference materials/standards
	 */
	 async getStandards(): Promise<QcReference[]> {
		console.log("[QaqcConfigService] getStandards");
		const result = await dataLayer.dynamicCrudControllerFindAll('QcReference', { take: 1000 });
		return normalizeArray<QcReference>(result);
	},

	/**
	 * Get detailed information for a specific standard including all element values
	 */
	 async getStandardDetail(qcReferenceId: string): Promise<{ standard: QcReference; values: QcReferenceValue[] }> {
		console.log("[QaqcConfigService] getStandardDetail", { qcReferenceId });

		const standard = await dataLayer.dynamicCrudControllerFindOne('QcReference', qcReferenceId);

		// Get all reference values and filter by StandardId
		const allValues = normalizeArray<QcReferenceValue>(await dataLayer.dynamicCrudControllerFindAll('QcReferenceValue', {
			filters: JSON.stringify([
				{ field: "StandardId", op: "eq", value: standard.StandardId },
			]),
			take: 1000,
		}));

		return { standard, values: allValues };
	},

	/**
	 * Create a new reference material with its element values
	 */
	 async createStandard(
		standard: Partial<QcReference>,
		values: Partial<QcReferenceValue>[],
	): Promise<QcReference> {
		console.log("[QaqcConfigService] createStandard");

		const created = await dataLayer.dynamicCrudControllerCreate('QcReference', standard as QcReference);

		if (values && values.length > 0) {
			await Promise.all(
				values.map(value =>
					dataLayer.dynamicCrudControllerCreate('QcReferenceValue', {
						...value,
						StandardId: created.StandardId,
					} as QcReferenceValue),
				),
			);
		}

		return created;
	},

	/**
	 * Update an existing reference material
	 */
	 async updateStandard(
		qcReferenceId: string,
		standard: Partial<QcReference>,
	): Promise<QcReference> {
		console.log("[QaqcConfigService] updateStandard", { qcReferenceId });
		return await dataLayer.dynamicCrudControllerUpdate('QcReference', qcReferenceId, standard as QcReference);
	},

	/**
	 * Delete a reference material (soft delete)
	 */
	 async deleteStandard(qcReferenceId: string): Promise<void> {
		console.log("[QaqcConfigService] deleteStandard", { qcReferenceId });
		await dataLayer.dynamicCrudControllerRemove('QcReference', qcReferenceId);
	},

	/**
	 * Get standard types for dropdown
	 */
	 async getStandardTypes(): Promise<QcReferenceType[]> {
		console.log("[QaqcConfigService] getStandardTypes");
		const result = await dataLayer.dynamicCrudControllerFindAll('QcReferenceType', { take: 100 });
		return normalizeArray<QcReferenceType>(result);
	},

	// ============================================================================
	// Module B: Statistical Limits & Rules
	// ============================================================================

	/**
	 * Get all statistical limits (σ thresholds)
	 */
	 async getStatisticalLimits(): Promise<QcStatisticalLimits[]> {
		console.log("[QaqcConfigService] getStatisticalLimits");
		const result = await dataLayer.dynamicCrudControllerFindAll('QcStatisticalLimits', { take: 1000 });
		return normalizeArray<QcStatisticalLimits>(result);
	},

	/**
	 * Create a statistical limit
	 */
	 async createStatisticalLimit(limit: Partial<QcStatisticalLimits>): Promise<QcStatisticalLimits> {
		console.log("[QaqcConfigService] createStatisticalLimit");
		return await dataLayer.dynamicCrudControllerCreate('QcStatisticalLimits', limit as QcStatisticalLimits);
	},

	/**
	 * Update statistical limit
	 */
	 async updateStatisticalLimit(id: string, limit: Partial<QcStatisticalLimits>): Promise<QcStatisticalLimits> {
		console.log("[QaqcConfigService] updateStatisticalLimit", { id });
		return await dataLayer.dynamicCrudControllerUpdate('QcStatisticalLimits', id, limit as QcStatisticalLimits);
	},

	/**
	 * Delete statistical limit (soft delete)
	 */
	 async deleteStatisticalLimit(id: string): Promise<void> {
		console.log("[QaqcConfigService] deleteStatisticalLimit", { id });
		await dataLayer.dynamicCrudControllerRemove('QcStatisticalLimits', id);
	},

	/**
	 * Get all QC evaluation rules
	 */
	 async getQCRules(): Promise<QcRule[]> {
		console.log("[QaqcConfigService] getQCRules");
		const result = await dataLayer.dynamicCrudControllerFindAll('QcRule', { take: 1000 });
		return normalizeArray<QcRule>(result);
	},

	/**
	 * Create a new QC rule
	 */
	 async createQCRule(rule: Partial<QcRule>): Promise<QcRule> {
		console.log("[QaqcConfigService] createQCRule");
		return await dataLayer.dynamicCrudControllerCreate('QcRule', rule as QcRule);
	},

	/**
	 * Update an existing QC rule
	 */
	 async updateQCRule(id: string, rule: Partial<QcRule>): Promise<QcRule> {
		console.log("[QaqcConfigService] updateQCRule", { id });
		return await dataLayer.dynamicCrudControllerUpdate('QcRule', id, rule as QcRule);
	},

	/**
	 * Delete a QC rule (soft delete)
	 */
	 async deleteQCRule(id: string): Promise<void> {
		console.log("[QaqcConfigService] deleteQCRule", { id });
		await dataLayer.dynamicCrudControllerRemove('QcRule', id);
	},

	// ============================================================================
	// Module C: QC Insertion Patterns
	// ============================================================================

	/**
	 * Get all insertion rules
	 */
	 async getInsertionRules(): Promise<QcInsertionRule[]> {
		console.log("[QaqcConfigService] getInsertionRules");
		const result = await dataLayer.dynamicCrudControllerFindAll('QcInsertionRule', { take: 1000 });
		return normalizeArray<QcInsertionRule>(result);
	},

	/**
	 * Get a single insertion rule by ID
	 */
	 async getInsertionRule(ruleId: string): Promise<QcInsertionRule> {
		console.log("[QaqcConfigService] getInsertionRule", { ruleId });
		return await dataLayer.dynamicCrudControllerFindOne('QcInsertionRule', ruleId);
	},

	/**
	 * Get detailed information for an insertion rule including standard sequence
	 */
	 async getInsertionRuleDetail(ruleId: string): Promise<{
		rule: QcInsertionRule;
		sequence: QcInsertionRuleStandardSequence[];
	}> {
		console.log("[QaqcConfigService] getInsertionRuleDetail", { ruleId });

		const rule = await dataLayer.dynamicCrudControllerFindOne('QcInsertionRule', ruleId);

		const sequence = normalizeArray<QcInsertionRuleStandardSequence>(await dataLayer.dynamicCrudControllerFindAll('QcInsertionRuleStandardSequence', {
			filters: JSON.stringify([
				{ field: "QCInsertionRuleId", op: "eq", value: ruleId },
			]),
			take: 1000,
		}));

		return { rule, sequence };
	},

	/**
	 * Create an insertion rule
	 */
	 async createInsertionRule(rule: Partial<QcInsertionRule>): Promise<QcInsertionRule> {
		console.log("[QaqcConfigService] createInsertionRule");
		return await dataLayer.dynamicCrudControllerCreate('QcInsertionRule', rule as QcInsertionRule);
	},

	/**
	 * Update an insertion rule
	 */
	 async updateInsertionRule(id: string, rule: Partial<QcInsertionRule>): Promise<QcInsertionRule> {
		console.log("[QaqcConfigService] updateInsertionRule", { id });
		return await dataLayer.dynamicCrudControllerUpdate('QcInsertionRule', id, rule as QcInsertionRule);
	},

	/**
	 * Delete an insertion rule (soft delete)
	 */
	 async deleteInsertionRule(id: string): Promise<void> {
		console.log("[QaqcConfigService] deleteInsertionRule", { id });
		await dataLayer.dynamicCrudControllerRemove('QcInsertionRule', id);
	},

	// ============================================================================
	// Module D: Lab & Method Configuration
	// ============================================================================

	/**
	 * Get element aliases for a laboratory
	 */
	 async getElementAliases(labCode: string): Promise<AssayLabElementAlias[]> {
		console.log("[QaqcConfigService] getElementAliases", { labCode });

		const result = await dataLayer.dynamicCrudControllerFindAll('AssayLabElementAlias', {
			filters: JSON.stringify([
				{ field: "LabCode", op: "eq", value: labCode },
			]),
			take: 1000,
		});
		return normalizeArray<AssayLabElementAlias>(result);
	},

	/**
	 * Create or save an element alias
	 */
	 async saveElementAlias(alias: Partial<AssayLabElementAlias>): Promise<AssayLabElementAlias> {
		console.log("[QaqcConfigService] saveElementAlias");
		return await dataLayer.dynamicCrudControllerCreate('AssayLabElementAlias', alias as AssayLabElementAlias);
	},

	/**
	 * Delete an element alias (soft delete)
	 */
	 async deleteElementAlias(aliasId: string): Promise<void> {
		console.log("[QaqcConfigService] deleteElementAlias", { aliasId });
		await dataLayer.dynamicCrudControllerRemove('AssayLabElementAlias', aliasId);
	},

	/**
	 * Get method mappings for a laboratory
	 */
	 async getMethodMappings(labCode: string): Promise<AssayLabMethod[]> {
		console.log("[QaqcConfigService] getMethodMappings", { labCode });

		const result = await dataLayer.dynamicCrudControllerFindAll('AssayLabMethod', {
			filters: JSON.stringify([
				{ field: "LabCode", op: "eq", value: labCode },
			]),
			take: 1000,
		});
		return normalizeArray<AssayLabMethod>(result);
	},

	/**
	 * Create or save a method mapping
	 */
	 async saveMethodMapping(mapping: Partial<AssayLabMethod>): Promise<AssayLabMethod> {
		console.log("[QaqcConfigService] saveMethodMapping");
		return await dataLayer.dynamicCrudControllerCreate('AssayLabMethod', mapping as AssayLabMethod);
	},

	/**
	 * Delete a method mapping (soft delete)
	 */
	 async deleteMethodMapping(methodId: string): Promise<void> {
		console.log("[QaqcConfigService] deleteMethodMapping", { methodId });
		await dataLayer.dynamicCrudControllerRemove('AssayLabMethod', methodId);
	},

	/**
	 * Get detection limits (uses QcFilteredset)
	 */
	 async getDetectionLimits(labCode: string): Promise<QcFilteredset[]> {
		console.log("[QaqcConfigService] getDetectionLimits", { labCode });

		const result = await dataLayer.dynamicCrudControllerFindAll('QcFilteredset', {
			filters: JSON.stringify([
				{ field: "FilterType", op: "eq", value: "DETECTION_LIMIT" },
			]),
			take: 1000,
		});
		return normalizeArray<QcFilteredset>(result);
	},

	/**
	 * Create a detection limit
	 */
	 async saveDetectionLimit(limit: Partial<QcFilteredset>): Promise<QcFilteredset> {
		console.log("[QaqcConfigService] saveDetectionLimit");
		return await dataLayer.dynamicCrudControllerCreate('QcFilteredset', limit as QcFilteredset);
	},

	/**
	 * Delete a detection limit (soft delete)
	 */
	 async deleteDetectionLimit(limitId: string): Promise<void> {
		console.log("[QaqcConfigService] deleteDetectionLimit", { limitId });
		await dataLayer.dynamicCrudControllerRemove('QcFilteredset', limitId);
	},

	// ============================================================================
	// Lookup Data
	// ============================================================================

	/**
	 * Get all elements for dropdowns
	 */
	 async getElements(): Promise<AssayElement[]> {
		console.log("[QaqcConfigService] getElements");
		const result = await dataLayer.dynamicCrudControllerFindAll('AssayElement', { take: 1000 });
		return normalizeArray<AssayElement>(result);
	},

	/**
	 * Get all generic methods for dropdowns
	 */
	 async getGenericMethods(): Promise<AssayMethodGeneric[]> {
		console.log("[QaqcConfigService] getGenericMethods");
		const result = await dataLayer.dynamicCrudControllerFindAll('AssayMethodGeneric', { take: 1000 });
		return normalizeArray<AssayMethodGeneric>(result);
	},

	/**
	 * Get all laboratories for dropdowns
	 */
	 async getLaboratories(): Promise<AssayLab[]> {
		console.log("[QaqcConfigService] getLaboratories");
		const result = await dataLayer.dynamicCrudControllerFindAll('AssayLab', { take: 1000 });
		return normalizeArray<AssayLab>(result);
	},
};

console.log("[QAQC-CONFIG-SERVICE] 🔧 QaqcConfig service loaded (uses dataLayer)");
