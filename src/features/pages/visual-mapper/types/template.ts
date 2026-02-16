// File format types
export type FileFormat = "TXT" | "XLSX";

export interface FixedField {
	start: number;
	length: number;
}

export type ColumnTemplate = Record<string, string | number | FixedField | object>;

export interface TemplateRow {
	Name: string;
	Line?: number;
	start?: number;
	length?: number;
	sheet?: string;
	row?: number;
	col?: number;
	cell?: string;
	headerRow?: number;
	Column?: ColumnTemplate;
}

export interface SimpleField {
	id: string;
	format: FileFormat;
	name: string;
	line?: number;
	start?: number;
	length?: number;
	sheet?: string;
	row?: number;
	col?: number;
	cell?: string;
}

export interface ColumnField {
	name: string;
	start?: number;
	length?: number;
	col?: number;
	sheet?: string;
	headerName?: string;
	staticValue?: string | number;
	isEmpty?: boolean;
	repeat?: boolean;
	sourceLine?: number;
	sourceRow?: number;
}

export interface RowPattern {
	id: string;
	format: FileFormat;
	name: string;
	exampleLine?: number;
	appliedToLines?: number[];
	sheet?: string;
	startRow?: number;
	endRow?: number | "end";
	headerRow?: number;
	columns: ColumnField[];
}

export interface TemplateInProgress {
	name: string;
	format: FileFormat;
	simpleFields: SimpleField[];
	rowPatterns: RowPattern[];
}

export function isTxtField(field: SimpleField): boolean { return field.format === "TXT"; }
export function isXlsxField(field: SimpleField): boolean { return field.format === "XLSX"; }
export function isTxtPattern(pattern: RowPattern): boolean { return pattern.format === "TXT"; }
export function isXlsxPattern(pattern: RowPattern): boolean { return pattern.format === "XLSX"; }
export function isTxtColumn(column: ColumnField): boolean { return column.start !== undefined && column.length !== undefined; }
export function isXlsxColumn(column: ColumnField): boolean { return column.col !== undefined || column.headerName !== undefined; }
