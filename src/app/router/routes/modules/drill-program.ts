import type { AppRouteRecordRaw } from "#src/app/router/types";
 
import { ContainerLayout } from "#src/app/layout";
 

import { lazy } from "react";
const DrillProgramListView = lazy(() =>
	import("#src/features/pages/drill-program/views/DrillProgramListView").then(m => ({ default: m.DrillProgramListView })),
);
const DrillProgramDetailView = lazy(() =>
	import("#src/features/pages/drill-program/views/DrillProgramFormView").then(m => ({ default: m.DrillProgramFormView })),
);
const DrillProgramFormView = lazy(() =>
	import("#src/features/pages/drill-program/views/DrillProgramFormView").then(m => ({ default: m.DrillProgramFormView })),
);

const routes: AppRouteRecordRaw[] = [
	{
		path: "/drill-program",
		Component: ContainerLayout,
		handle: {
			icon: "ProjectOutlined",
			title: "Drill Programs",
			order: 12,
		},
		children: [
			{
				index: true,
				path: "/drill-program",
				Component: DrillProgramListView,
				handle: {
					icon: "ProjectOutlined",
					title: "Programs List",
					order: 2,
				},
			},
			{
				path: "/drill-program/new",
				Component: DrillProgramFormView,
				handle: {
					icon: "PlusOutlined",
					title: "Create Program",
					hideInMenu: true,
					hideInTabs: true,
				},
			},
			{
				path: "/drill-program/:id",
				Component: DrillProgramDetailView,
				handle: {
					icon: "ProjectOutlined",
					title: "Program Details",
					hideInMenu: true,
					hideInTabs: true,
				},
			},
			{
				path: "/drill-program/:id/edit",
				Component: DrillProgramFormView,
				handle: {
					icon: "EditOutlined",
					title: "Edit Program",
					hideInMenu: true,
					hideInTabs: true,
				},
			},
		],
	},
];

export default routes;
