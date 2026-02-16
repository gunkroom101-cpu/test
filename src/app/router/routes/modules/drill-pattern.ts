 

import { ContainerLayout } from "#src/app/layout";
import type { AppRouteRecordRaw } from "#src/app/router/types";
 
import { lazy } from "react";

const DrillPatternListView = lazy(() =>
	import("#src/features/pages/drill-pattern/views/DrillPatternListView").then(m => ({ default: m.DrillPatternListView })),
);
const DrillPatternDetailView = lazy(() =>
	import("#src/features/pages/drill-pattern/views/DrillPatternFormView").then(m => ({ default: m.DrillPatternFormView })),
);
const DrillPatternFormView = lazy(() =>
	import("#src/features/pages/drill-pattern/views/DrillPatternFormView").then(m => ({ default: m.DrillPatternFormView })),
);

const routes: AppRouteRecordRaw[] = [
	{
		path: "/drill-pattern",
		Component: ContainerLayout,
		handle: {
			icon: "ProjectOutlined",
			title: "Drill Patterns",
			order: 12,
		},
		children: [
			{
				index: true,
				Component: DrillPatternListView,
				handle: {
					icon: "BlockOutlined",
					title: "Patterns List",
					order: 2.5,
				},
			},
			{
				path: "new",
				Component: DrillPatternFormView,
				handle: {
					icon: "PlusOutlined",
					title: "Create Pattern",
					hideInMenu: true,
					hideInTabs: true,
				},
			},
			{
				path: ":id",
				Component: DrillPatternDetailView,
				handle: {
					icon: "FileTextOutlined",
					title: "Pattern Details",
					hideInMenu: true,
					hideInTabs: true,
				},
			},
			{
				path: ":id/edit",
				Component: DrillPatternFormView,
				handle: {
					icon: "EditOutlined",
					title: "Edit Pattern",
					hideInMenu: true,
					hideInTabs: true,
				},
			},
		],
	},
];

export default routes;
