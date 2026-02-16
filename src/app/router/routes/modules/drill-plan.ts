import type { AppRouteRecordRaw } from "#src/app/router/types";
import { AppstoreOutlined } from "@ant-design/icons";
import { ContainerLayout } from "#src/app/layout";
 

import { lazy } from "react";
// import { DrillPlanListView } from "#src/features/pages/drill-plan/views/DrillPlanListView.js";
//
const DrillPlanFormView = lazy(() => import("#src/features/pages/drill-plan/views/DrillPlanFormView.js").then(m => ({ default: m.DrillPlanFormView })));

const DrillPlanListView = lazy(() => import("#src/features/pages/drill-plan/views/DrillPlanListView").then(m => ({ default: m.DrillPlanListView })));

const routes: AppRouteRecordRaw[] = [
	{
		path: "/drill-plan",
		Component: ContainerLayout,
		handle: {
			icon: "ProjectOutlined",
			title: "Drill Plans",
			order: 3,
		},
		children: [
			{
				index: true,
				path: "/drill-plan",
				Component: DrillPlanListView,
				handle: {
					icon: "ProjectOutlined",
					title: "Drill Plans List",
					order: 3,
				},
			},
			{
				path: "/drill-plan/new",
				Component: DrillPlanFormView,
				handle: {
					title: "Create Drill Plan",
					hideInMenu: true,
					hideInTabs: true,
				},
			},
			{
				path: "/drill-plan/:id",
				Component: DrillPlanFormView,
				handle: {
					title: "Drill Plan Details",
					hideInMenu: true,
					hideInTabs: true,
				},
			},
			{
				path: "/drill-plan/:id/edit",
				Component: DrillPlanFormView,
				handle: {
					title: "Edit Drill Plan",
					hideInMenu: true,
					hideInTabs: true,

				},
			},
		],
	},
];

export default routes;
