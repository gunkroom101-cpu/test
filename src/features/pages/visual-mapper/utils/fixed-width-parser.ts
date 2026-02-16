/**
 * Fixed Width Parser
 * Migrated from Migrate/src/pages/visual-mapper/utils/fixed-width-parser.ts
 * Pure utility - no data layer dependencies.
 */

import type { FixedField, TemplateRow } from "../types/template";

type ExtendedFixedField = FixedField & { repeat?: boolean; sourceLine?: number };

export function FixedWidthParser(template: TemplateRow[], rawFileText: string) {
	const lines = rawFileText.split(/\r?\n/);
	const output: Record<string, any> = {};
	const nonRepeatingCache: Record<string, Record<string, string>> = {};
	const patternLineNumbers: Record<string, number> = {};

	for (const row of template) {
		if (row.Line === undefined) continue;
		const lineText = lines[row.Line] ?? "";

		if (!row.Column) {
			if (row.start == null || row.length == null) continue;
			output[row.Name] = lineText.substring(row.start, row.start + row.length).trim();
			continue;
		}

		if (!output[row.Name]) {
			output[row.Name] = [];
			patternLineNumbers[row.Name] = 0;
		}

		const columnObj: Record<string, any> = {};
		columnObj.LineNumber = patternLineNumbers[row.Name];
		patternLineNumbers[row.Name]++;

		for (const [key, def] of Object.entries(row.Column)) {
			if (typeof def === "object" && def !== null && "start" in def && "length" in def) {
				const field = def as ExtendedFixedField;
				if (field.repeat === false && field.sourceLine !== undefined) {
					const cacheKey = `${row.Name}_${key}`;
					if (!nonRepeatingCache[cacheKey]) {
						const sourceLine = lines[field.sourceLine] ?? "";
						nonRepeatingCache[cacheKey] = { value: sourceLine.substring(field.start, field.start + field.length).trim() };
					}
					columnObj[key] = nonRepeatingCache[cacheKey].value;
				} else {
					columnObj[key] = lineText.substring(field.start, field.start + field.length).trim();
				}
			} else if (typeof def === "string" || typeof def === "number") {
				columnObj[key] = def;
			} else {
				columnObj[key] = null;
			}
		}

		output[row.Name].push(columnObj);
	}

	return output;
}
