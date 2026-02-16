export type FileType = "LabReport" | "SurveyResults" | "Collar" | "Geolog" | "Other";
export type FileFormat = "TXT" | "XLSX" | "CSV";

export interface MappingLocation {
	sheet?: string;
	row?: number;
	col?: number;
	length?: number;
	range?: string;
}

export type MappingStrategy = "coordinate" | "anchor" | "header" | "table";

export interface AnchorDefinition {
	id: string;
	text: string;
	occurrence: number;
	location: { r: number; c: number };
}

export interface RelativeLocation {
	anchorId: string;
	dx: number;
	dy: number;
	length: number;
}

export interface TableColumn {
	jsonKey: string;
	label: string;
	col?: number;
	headerName?: string;
	length?: number;
	transform?: string;
}

export interface MappingField {
	jsonKey: string;
	label: string;
	required?: boolean;
	sourceType: MappingStrategy;
	location?: MappingLocation;
	relativeLocation?: RelativeLocation;
	headerName?: string;
	transform?: string;
	defaultValue?: any;
	startRowPattern?: string;
	endRowPattern?: string;
	columns?: TableColumn[];
}

export interface MappingConfig {
	id: string;
	name: string;
	version: string;
	fileType: FileType;
	format: FileFormat;
	fields: MappingField[];
	anchors?: AnchorDefinition[];
	headerRow?: number;
}

export interface CellCoordinate {
	row: number;
	col: number;
}

export interface SelectionRange {
	start: CellCoordinate;
	end: CellCoordinate;
}
