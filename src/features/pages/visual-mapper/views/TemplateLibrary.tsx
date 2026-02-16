/**
 * TemplateLibrary Component
 *
 * Manages saved file mapping templates.
 *
 * Migrated from Migrate/src/pages/visual-mapper/views/TemplateLibrary.tsx
 * - Replaced apiClient → dataLayer for template CRUD
 *
 * @module features/pages/visual-mapper/views
 */

import { DeleteOutlined, FileTextOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Empty, Form, Input, List, message, Modal, Popconfirm, Spin } from "antd";
import React, { useEffect, useState } from "react";
import { dataLayer } from "../../../../data-access/services/dbService";
import { useVisualMapperStore } from "../store/visual-mapper-store";

interface TemplateLibraryProps {
	onClose: () => void;
}

export const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ onClose }) => {
	const [templates, setTemplates] = useState<any[]>([]);
	const [loading, setLoading] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [form] = Form.useForm();
	const { importTemplate: importToStore, setTemplateName, setTemplateId } = useVisualMapperStore();

	useEffect(() => {
		loadTemplates();
	}, []);

	const loadTemplates = async () => {
		setLoading(true);
		try {
			// Use dataLayer for template access (online/offline)
			const result = await dataLayer.dynamicCrudControllerFindAll('Template', { take: 100 });
			// Handle both array and paginated response formats
			const data = Array.isArray(result) ? result : (result as any)?.data || [];
			setTemplates(Array.isArray(data) ? data : []);
		} catch (error) {
			console.error("Failed to load templates:", error);
			message.error("Failed to load templates");
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (templateId: string) => {
		try {
			await dataLayer.dynamicCrudControllerRemove('Template', templateId);
			message.success("Template deleted");
			loadTemplates();
		} catch (error) {
			console.error("Failed to delete template:", error);
			message.error("Failed to delete template");
		}
	};

	const handleLoadTemplate = async (template: any) => {
		try {
			const templateData = template.TemplateData ? JSON.parse(template.TemplateData) : null;
			if (templateData) {
				importToStore(templateData);
				setTemplateName(template.TemplateName || template.Name || "");
				setTemplateId(template.TemplateId);
				message.success(`Loaded template: ${template.TemplateName || template.Name}`);
				onClose();
			} else {
				message.warning("Template has no data");
			}
		} catch (error) {
			console.error("Failed to load template:", error);
			message.error("Failed to parse template data");
		}
	};

	const handleCreateTemplate = async (values: any) => {
		try {
			const template = useVisualMapperStore.getState().template;
			await dataLayer.dynamicCrudControllerCreate('Template', {
				TemplateId: crypto.randomUUID(),
				TemplateName: values.name,
				TemplateData: JSON.stringify(template),
				ActiveInd: true,
				CreatedOnDt: new Date().toISOString(),
				CreatedBy: "system",
			} as any);
			message.success("Template saved");
			setIsModalOpen(false);
			form.resetFields();
			loadTemplates();
		} catch (error) {
			console.error("Failed to save template:", error);
			message.error("Failed to save template");
		}
	};

	return (
		<div>
			<div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
				<h3>Saved Templates ({templates.length})</h3>
				<Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
					Save Current as Template
				</Button>
			</div>

			{loading ? (
				<div style={{ textAlign: "center", padding: 40 }}><Spin size="large" /></div>
			) : templates.length === 0 ? (
				<Empty description="No templates saved yet" />
			) : (
				<List
					dataSource={templates}
					renderItem={(template: any) => (
						<List.Item
							actions={[
								<Button key="load" type="link" onClick={() => handleLoadTemplate(template)}>
									Load
								</Button>,
								<Popconfirm key="delete" title="Delete this template?"
									onConfirm={() => handleDelete(template.TemplateId)}>
									<Button type="link" danger icon={<DeleteOutlined />} />
								</Popconfirm>,
							]}
						>
							<List.Item.Meta
								avatar={<FileTextOutlined style={{ fontSize: 24, color: "#1890ff" }} />}
								title={template.TemplateName || template.Name || "Unnamed"}
								description={`Created: ${template.CreatedOnDt ? new Date(template.CreatedOnDt).toLocaleDateString() : "N/A"}`}
							/>
						</List.Item>
					)}
				/>
			)}

			<Modal title="Save Template" open={isModalOpen} onCancel={() => setIsModalOpen(false)}
				onOk={() => form.submit()}>
				<Form form={form} onFinish={handleCreateTemplate} layout="vertical">
					<Form.Item name="name" label="Template Name" rules={[{ required: true }]}>
						<Input placeholder="e.g., ALS Lab Report" />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};
