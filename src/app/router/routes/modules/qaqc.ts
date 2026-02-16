import { SafetyCertificateOutlined } from "@ant-design/icons";
import { createElement, lazy } from "react";

import type { AppRouteRecordRaw } from "#src/app/router/types";

import { ContainerLayout } from "#src/app/layout";
// import { QaqcDashboardView } from "#src/features/pages/qaqc/views/QaqcDashboardView.js";

const QaqcDashboardPage = lazy(() => import("#src/features/pages/qaqc/index"));

const routes: AppRouteRecordRaw[] = [
	{
		path: "/qaqc",
		Component: ContainerLayout,
		handle: {
			order: 50,
			title: "QAQC Dashboard",
			icon: createElement(SafetyCertificateOutlined),
		},
		children: [
			{
				index: true,
				Component: QaqcDashboardPage,
				handle: {
					title: "QAQC Dashboard",
					icon: createElement(SafetyCertificateOutlined),
				},
			},
		],
	},
];

export default routes;
