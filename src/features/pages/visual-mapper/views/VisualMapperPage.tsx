/**
 * VisualMapperPage Component
 *
 * Main page for the visual file mapping tool.
 * Standalone feature - operates on local file data.
 *
 * Migrated from Migrate/src/pages/visual-mapper/views/VisualMapperPage.tsx
 *
 * @module features/pages/visual-mapper/views
 */

import { ArrowLeftOutlined, FolderOpenOutlined } from "@ant-design/icons";
import { Button, Layout, Modal } from "antd";
import React, { useEffect, useState } from "react";
import { FileDropzone } from "../components/FileDropzone";
import { MappingWorkspace } from "../components/MappingWorkspace";
import { useVisualMapperStore } from "../store/visual-mapper-store";
import { TemplateLibrary } from "./TemplateLibrary";

const { Content } = Layout;

const VisualMapperPage: React.FC = () => {
	const { file, reset, template } = useVisualMapperStore();
	const [isLibraryOpen, setIsLibraryOpen] = useState(false);

	useEffect(() => {
		return () => { reset(); };
	}, [reset]);

	const totalItems = template.simpleFields.length + template.rowPatterns.length;

	return (
		<Layout style={{ height: "100vh", background: "#fff" }}>
			<div style={{
				padding: 16,
				borderBottom: "1px solid #f0f0f0",
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
			}}>
				<div style={{ display: "flex", alignItems: "center", gap: 16 }}>
					<h2 style={{ margin: 0 }}>Visual Mapper - File Parser</h2>
					{!file && (
						<Button icon={<FolderOpenOutlined />} onClick={() => setIsLibraryOpen(true)}>
							Template Library
						</Button>
					)}
				</div>
				<div>
					{file && (
						<>
							<span style={{ marginRight: 16, color: "#666" }}>
								{file.name} | {totalItems} items
							</span>
							<Button icon={<FolderOpenOutlined />} onClick={() => setIsLibraryOpen(true)} style={{ marginRight: 8 }}>
								Library
							</Button>
							<Button icon={<ArrowLeftOutlined />} onClick={() => reset()}>
								New File
							</Button>
						</>
					)}
				</div>
			</div>
			<Content style={{ height: "calc(100vh - 64px)", overflow: "hidden" }}>
				{!file ? <FileDropzone /> : <MappingWorkspace />}
			</Content>

			<Modal title="Template Library" open={isLibraryOpen} onCancel={() => setIsLibraryOpen(false)}
				footer={null} width={1200} style={{ top: 20 }}>
				<TemplateLibrary onClose={() => setIsLibraryOpen(false)} />
			</Modal>
		</Layout>
	);
};

export default VisualMapperPage;
