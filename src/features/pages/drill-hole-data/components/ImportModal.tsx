/**
 * Import Modal Component
 *
 * Lightweight import feature for drillhole sections:
 * 1. Select template from server (via dataLayer)
 * 2. Upload fixed-width .txt file
 * 3. Process using Visual-Mapper parser
 * 4. Preview in simple HTML table
 * 5. Submit to insert into section
 *
 * Migrated from Migrate/src/pages/drill-hole/components/ImportModal.tsx
 * - Replaced fetchImportTemplates → dataLayer.templateControllerFindAll
 * - Replaced useDrillHoleStore → useDrillHoleDataStore
 * - Replaced markSectionDirty → store.updateSectionData
 * - Uses FixedWidthParser from visual-mapper (already migrated)
 *
 * @module drill-hole-data/components
 */

import type { TemplateRow as ParserTemplateRow } from "../../visual-mapper/types/template";
import { FixedWidthParser } from "../../visual-mapper/utils/fixed-width-parser";
import { dataLayer } from "../../../../data-access/services/dbService";
import { SectionKey } from "../types/data-contracts";
import { FileTextOutlined, InboxOutlined } from "@ant-design/icons";
import { Alert, Button, message, Modal, Select, Space, Typography, Upload } from "antd";
import React, { useCallback, useEffect, useState } from "react";
import { useDrillHoleDataStore } from "../store";

const { Text } = Typography;
const { Dragger } = Upload;

interface ImportModalProps {
	open: boolean;
	onClose: () => void;
	targetSection?: string;
}

interface ImportTemplate {
	templateId: string;
	templateName: string;
	description?: string;
	tableNm: string;
	templateRows: Array<{
		Name: string;
		Line?: number | number[];
		start?: number;
		length?: number;
		Column?: Record<string, any>;
	}>;
}

/** Map template tableNm to SectionKey */
const TABLE_NAME_TO_SECTION: Record<string, string> = {
	Sample: SectionKey.AllSamples,
	AllSamples: SectionKey.AllSamples,
	GeologyCombinedLog: SectionKey.GeologyCombinedLog,
	ShearLog: SectionKey.ShearLog,
	StructureLog: SectionKey.StructureLog,
};

function normalizeArray<T>(result: any): T[] {
	if (Array.isArray(result)) return result;
	if (result?.data && Array.isArray(result.data)) return result.data;
	return [];
}

export const ImportModal: React.FC<ImportModalProps> = ({ open, onClose, targetSection }) => {
	const [templates, setTemplates] = useState<ImportTemplate[]>([]);
	const [loading, setLoading] = useState(false);
	const [selectedTemplate, setSelectedTemplate] = useState<ImportTemplate | null>(null);
	const [file, setFile] = useState<File | null>(null);
	const [fileContent, setFileContent] = useState<string>("");
	const [parsedData, setParsedData] = useState<any[]>([]);
	const [errors, setErrors] = useState<string[]>([]);
	const [processing, setProcessing] = useState(false);
	const [submitting, setSubmitting] = useState(false);

	const drillPlanId = useDrillHoleDataStore(state => state.drillPlanId);
	const vwCollar = useDrillHoleDataStore(state => state.vwCollar);
	const updateSectionData = useDrillHoleDataStore(state => state.updateSectionData);
	const sections = useDrillHoleDataStore(state => state.sections);

	// Load templates from dataLayer
	useEffect(() => {
		if (open) {
			setLoading(true);
			dataLayer.dynamicCrudControllerFindAll('Template', { take: 100 })
				.then((rawResult: any) => {
					const data = normalizeArray<any>(rawResult);
					// Convert to ImportTemplate format
					const importTemplates: ImportTemplate[] = data.map((t: any) => ({
						templateId: t.TemplateId,
						templateName: t.TemplateName || t.Name || "Unnamed",
						description: t.Description,
						tableNm: t.TableNm || "Sample",
						templateRows: t.TemplateData ? (typeof t.TemplateData === "string" ? JSON.parse(t.TemplateData) : t.TemplateData) : [],
					}));
					setTemplates(importTemplates);
					console.log(`📋 [IMPORT] Loaded ${importTemplates.length} templates`);
				})
				.catch((error: any) => {
					console.error("❌ [IMPORT] Failed to load templates:", error);
					message.error("Failed to load templates");
				})
				.finally(() => setLoading(false));
		}
	}, [open]);

	// Reset state on close
	useEffect(() => {
		if (!open) {
			setSelectedTemplate(null);
			setFile(null);
			setFileContent("");
			setParsedData([]);
			setErrors([]);
		}
	}, [open]);

	// Convert template rows for parser
	const convertTemplateRows = useCallback((rows: any[]): ParserTemplateRow[] => {
		return rows.map(row => ({
			Name: row.Name,
			Line: Array.isArray(row.Line) ? row.Line[0] : row.Line,
			start: row.start,
			length: row.length,
			Column: row.Column,
		}));
	}, []);

	// Handle file upload
	const handleFileChange = useCallback((uploadFile: File) => {
		setFile(uploadFile);
		setParsedData([]);
		setErrors([]);

		const reader = new FileReader();
		reader.onload = (e) => {
			setFileContent(e.target?.result as string);
		};
		reader.onerror = () => message.error("Failed to read file");
		reader.readAsText(uploadFile);

		return false; // Prevent auto upload
	}, []);

	// Process file with parser
	const handleProcess = useCallback(() => {
		if (!selectedTemplate) { message.warning("Please select a template"); return; }
		if (!fileContent) { message.warning("Please upload a file"); return; }

		setProcessing(true);
		setErrors([]);

		try {
			const parserRows = convertTemplateRows(selectedTemplate.templateRows);
			const results = FixedWidthParser(parserRows, fileContent);

			let dataArray: any[] = [];
			if (Array.isArray(results)) {
				dataArray = results;
			} else {
				const firstKey = Object.keys(results).find(key => Array.isArray(results[key]));
				if (firstKey) dataArray = results[firstKey];
				else throw new Error("No data arrays found in parse results");
			}

			// Enrich with context
			const enrichedData = dataArray.map(row => ({
				...row,
				CollarId: vwCollar?.CollarId || "",
				DrillPlanId: drillPlanId || "",
				RowStatus: 0,
				ValidationStatus: 0,
				CreatedOnDt: new Date().toISOString(),
				ModifiedOnDt: new Date().toISOString(),
			}));

			setParsedData(enrichedData);
			message.success(`Parsed ${enrichedData.length} rows successfully`);
		} catch (error: any) {
			setErrors([error.message || "Unknown error"]);
			message.error(`Failed to parse: ${error.message}`);
		} finally {
			setProcessing(false);
		}
	}, [selectedTemplate, fileContent, vwCollar, drillPlanId, convertTemplateRows]);

	// Submit import
	const handleSubmit = useCallback(async () => {
		if (parsedData.length === 0) { message.warning("No data to import"); return; }
		if (!selectedTemplate) { message.error("No template selected"); return; }

		setSubmitting(true);
		try {
			const sectionKey = TABLE_NAME_TO_SECTION[selectedTemplate.tableNm] || SectionKey.AllSamples;
			const section = (sections as any)[sectionKey];
			const currentData = Array.isArray(section?.data) ? section.data : [];
			const mergedData = [...currentData, ...parsedData];

			updateSectionData(sectionKey as any, mergedData);

			message.success(`Imported ${parsedData.length} rows into ${sectionKey}`);
			onClose();
		} catch (error: any) {
			message.error(`Failed to submit: ${error.message}`);
		} finally {
			setSubmitting(false);
		}
	}, [parsedData, selectedTemplate, sections, updateSectionData, onClose]);

	const getTableHeaders = (): string[] => {
		if (parsedData.length === 0) return [];
		return Object.keys(parsedData[0]);
	};

	return (
		<Modal
			title={<Space><FileTextOutlined /><span>Import Data</span></Space>}
			open={open} onCancel={onClose} width={1000} footer={null} destroyOnClose
		>
			<Space direction="vertical" style={{ width: "100%" }} size="large">
				{/* Step 1: Select Template */}
				<div>
					<Text strong>1. Select Import Template</Text>
					<Select style={{ width: "100%", marginTop: 8 }} placeholder="Choose a template..."
						loading={loading} value={selectedTemplate?.templateId}
						onChange={id => setSelectedTemplate(templates.find(t => t.templateId === id) || null)}
						options={templates.map(t => ({ label: `${t.templateName} (${t.tableNm})`, value: t.templateId }))}
						notFoundContent={loading ? "Loading..." : "No templates available"}
					/>
				</div>

				{/* Step 2: Upload File */}
				<div>
					<Text strong>2. Upload Fixed-Width Text File</Text>
					<Dragger beforeUpload={handleFileChange} showUploadList={false} accept=".txt"
						style={{ marginTop: 8 }} disabled={!selectedTemplate}>
						<p className="ant-upload-drag-icon"><InboxOutlined /></p>
						<p className="ant-upload-text">{file ? `📄 ${file.name}` : "Click or drag .txt file here"}</p>
						<p className="ant-upload-hint">Fixed-width text files only (.txt)</p>
					</Dragger>
				</div>

				{/* Step 3: Process */}
				<Button type="primary" onClick={handleProcess} disabled={!selectedTemplate || !file}
					loading={processing} block size="large">
					{processing ? "Processing..." : "⚙️ Process Import"}
				</Button>

				{/* Errors */}
				{errors.length > 0 && (
					<Alert type="error" message="Parsing Errors" showIcon
						description={<ul style={{ margin: 0, paddingLeft: 20 }}>{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>} />
				)}

				{/* Step 4: Preview */}
				{parsedData.length > 0 && (
					<div>
						<Text strong>4. Review Data ({parsedData.length} rows)</Text>
						<div style={{ maxHeight: 400, overflow: "auto", border: "1px solid #d9d9d9", borderRadius: 4, marginTop: 8 }}>
							<table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
								<thead>
									<tr style={{ background: "#fafafa", position: "sticky", top: 0 }}>
										{getTableHeaders().map(h => (
											<th key={h} style={{ padding: "8px 12px", borderBottom: "2px solid #d9d9d9", textAlign: "left", fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
										))}
									</tr>
								</thead>
								<tbody>
									{parsedData.slice(0, 100).map((row, i) => (
										<tr key={i} style={{ borderBottom: "1px solid #f0f0f0", backgroundColor: i % 2 === 0 ? "#fff" : "#fafafa" }}>
											{getTableHeaders().map(h => (
												<td key={h} style={{ padding: "6px 12px", whiteSpace: "nowrap" }}>{String(row[h] ?? "")}</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
							{parsedData.length > 100 && (
								<div style={{ padding: 12, textAlign: "center", background: "#fafafa", borderTop: "1px solid #d9d9d9", fontSize: 12, color: "#666" }}>
									... and {parsedData.length - 100} more row(s)
								</div>
							)}
						</div>
					</div>
				)}

				{/* Actions */}
				<div style={{ display: "flex", justifyContent: "flex-end", gap: 8, paddingTop: 8 }}>
					<Button onClick={onClose} disabled={submitting}>Cancel</Button>
					<Button type="primary" onClick={handleSubmit} disabled={parsedData.length === 0} loading={submitting}>
						Submit Import ({parsedData.length} rows)
					</Button>
				</div>
			</Space>
		</Modal>
	);
};
