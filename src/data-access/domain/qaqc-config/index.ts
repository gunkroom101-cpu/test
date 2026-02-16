/**
 * QAQC Config Domain Module
 *
 * Exports service and types for QAQC configuration management.
 * All data operations go through the dataLayer (dbService) which handles
 * online/offline mode switching automatically.
 *
 * @example
 * ```typescript
 * import { qaqcConfigService } from '@/data-access/domain/qaqc-config';
 *
 * // Module A: Standards
 * const standards = await qaqcConfigService.getStandards();
 * const detail = await qaqcConfigService.getStandardDetail(id);
 *
 * // Module B: Rules & Limits
 * const rules = await qaqcConfigService.getQCRules();
 * const limits = await qaqcConfigService.getStatisticalLimits();
 *
 * // Module C: Insertion Patterns
 * const insertionRules = await qaqcConfigService.getInsertionRules();
 * const ruleDetail = await qaqcConfigService.getInsertionRuleDetail(ruleId);
 *
 * // Module D: Lab Configuration
 * const aliases = await qaqcConfigService.getElementAliases(labCode);
 * const methods = await qaqcConfigService.getMethodMappings(labCode);
 * const labs = await qaqcConfigService.getLaboratories();
 * ```
 */

export { qaqcConfigService } from "./qaqc-config.service";

// Re-export API types for convenience
export type {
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

console.log("[QAQC-CONFIG] 📦 QaqcConfig domain module loaded");
