import { createElement, lazy } from "react";

import type { AppRouteRecordRaw } from "#src/app/router/types";
import { AppstoreOutlined } from "@ant-design/icons";
import { ContainerLayout } from "#src/app/layout";

const VisualMapperPage = lazy(() => import("#src/features/pages/visual-mapper/views/VisualMapperPage"));

const routes: AppRouteRecordRaw[] = [
	{
		path: "/visual-mapper",
		Component: ContainerLayout,
		handle: {
			order: 100,
			title: "Visual Mapper",
			icon: createElement(AppstoreOutlined),
		},
		children: [
			{
				index: true,
				Component: VisualMapperPage,
				handle: {
					title: "Visual Mapper",
					icon: createElement(AppstoreOutlined),
				},
			},
		],
	},
];

export default routes;
