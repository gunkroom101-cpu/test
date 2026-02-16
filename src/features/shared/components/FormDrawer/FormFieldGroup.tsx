/**
 * FormFieldGroup Component
 *
 * Lightweight wrapper that renders a titled group of form fields
 * with responsive flex-based layout using AntD Row/Col.
 *
 * No icons in titles — plain text only.
 *
 * @module shared/components/FormDrawer
 */

import React from "react";
import { Card, Col, Row } from "antd";

import type { FormFieldGroupProps } from "./FormDrawer.types";

/**
 * Compute AntD Col span from column count.
 * 1 col = span 24, 2 cols = span 12, 3 cols = span 8
 */
function colSpan(columns: number): number {
	return Math.floor(24 / columns);
}

export const FormFieldGroup: React.FC<FormFieldGroupProps> = ({
	title,
	columns = 2,
	children,
}) => {
	const span = colSpan(columns);
	const childArray = React.Children.toArray(children);

	return (
		<Card
			size="small"
			type="inner"
			title={title}
			style={{ marginBottom: 16 }}
		>
			<Row gutter={16}>
				{childArray.map((child, index) => (
					<Col key={index} xs={24} sm={span}>
						{child}
					</Col>
				))}
			</Row>
		</Card>
	);
};

export default FormFieldGroup;
