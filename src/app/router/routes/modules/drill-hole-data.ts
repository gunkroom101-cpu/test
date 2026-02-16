import { AppRouteRecordRaw } from "../../types";
import { ContainerLayout } from "#src/app/layout";
import { DrillHoleDataLayout } from "#src/features/pages/drill-hole-data/DrillHoleDataLayout.js";
import { lazy } from "react";
// import type { AppRouteRecordRaw } from "#src/router/types";
// import { ContainerLayout } from "#src/layout";


// const DrillHoleDataLayout = lazy(() => import("#src/features/pages/drill-hole-data/DrillHoleDataLayout.js"));
//
const routes: AppRouteRecordRaw[] = [
	{
		path: "/drill-hole-data",
		Component: ContainerLayout,
		handle: {
			icon: "TableOutlined",
			title: "Drill Hole Data",
			// hideInMenu: false, // Show in menu for easy access
		},
		children: [
			{
				index: true,
				Component: DrillHoleDataLayout,
				handle: {
					icon: "TableOutlined",
					title: "Drill Hole Data",
				},
			},
			{
				path: "/drill-hole-data/:drillPlanId",
				Component: DrillHoleDataLayout,
				handle: {
					icon: "ProjectOutlined",
					title: "Drill Hole Data Entry",
					order: 4,
					hideInMenu: true,
					hideInTabs: true,
				},
			},
		],
	},
];

export default routes;
