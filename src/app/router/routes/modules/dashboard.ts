import type { AppRouteRecordRaw } from "#src/app/router/types";
import ContainerLayout from "#src/app/layout/container-layout";
import { lazy } from "react";
// import Dashboard from "#src/features/pages/dashboard/Dashboard.js";

const Dashboard = lazy(() => import("#src/features/pages/dashboard/Dashboard"));

const routes: AppRouteRecordRaw[] = [
	{
		path: "/dashboard",
		Component: ContainerLayout,
		handle: {
			order: 1,
			title: "Mission Control",
			icon: "DashboardOutlined",
		},
		children: [
			{
				index: true,
				Component: Dashboard,
				handle: {
					title: "Mission Control",
					icon: "DashboardOutlined",
				},
			},
		],
	},
];

export default routes;
