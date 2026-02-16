import type { AppRouteRecordRaw } from "#src/app/router/types";
import { ContainerLayout } from "#src/app/layout";
import { lazy } from "react";
// import DrillHoleListView from "#src/features/pages/drill-hole-data/views/DrillHoleListView.js";

const DrillHoleListView = lazy(() =>
	import("#src/features/pages/drill-hole-data/views/DrillHoleListView").then(m => ({ default: m.DrillHoleListView })),
);
const DrillHoleDataLayout = lazy(() =>
	import("#src/features/pages/drill-hole-data/DrillHoleDataLayout.js").then(m => ({ default: m.DrillHoleDataLayout })),
);
// import { DrillHoleDataLayout } from "#src/features/pages/drill-hole-data/DrillHoleDataLayout.js";
const routes: AppRouteRecordRaw[] = [
	{
		path: "/drill-hole",
		Component: ContainerLayout,
		handle: {
			icon: "ProjectOutlined",
			title: "Drill Hole",
			order: 4,
		},
		children: [
			{
				index: true,
				path: "/drill-hole",
				Component: DrillHoleListView,
				handle: {
					icon: "ProjectOutlined",
					title: "Drill Plans List",
					order: 3,

				},
			},
			{
				path: "/drill-hole/:drillPlanId",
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
