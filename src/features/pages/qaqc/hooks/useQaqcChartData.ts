/**
 * useQaqcChartData Hook
 *
 * Fetches chart data for global QAQC dashboard.
 * Uses apiClient for the sp_ global charts endpoint.
 *
 * Migrated from Migrate/src/pages/qaqc/hooks/useQaqcChartData.ts
 * - Replaced qaqcService → apiClient.spGetGlobalChartsController (sp_ endpoint)
 */

import { apiClient } from "../../../../data-access/api/apiClient";
// import type { QaqcChartDataSet } from "../types/qaqc";
import { useEffect } from "react";
import { useQaqcStore } from "../store/qaqc-store";

interface UseQaqcChartDataOptions {
	enabled?: boolean;
	standardId?: string;
}

export function useQaqcChartData(options: UseQaqcChartDataOptions = {}) {
	const { enabled = true, standardId } = options;

	const filters = useQaqcStore(state => state.filters);
	const chartData = useQaqcStore(state => state.chartData);
	const loading = useQaqcStore(state => state.chartLoading);
	const error = useQaqcStore(state => state.chartError);

	const setChartData = useQaqcStore(state => state.setChartData);
	const setChartLoading = useQaqcStore(state => state.setChartLoading);
	const setChartError = useQaqcStore(state => state.setChartError);

	const fetchChartData = async () => {
		if (!enabled || filters.elements.length === 0) return;

		setChartLoading(true);
		setChartError(null);

		try {
			const element = filters.elements[0];
			const labCode = filters.labCodes.length === 1 ? filters.labCodes[0] : undefined;

			// Use the sp_ global charts endpoint via apiClient
			const response = await (apiClient as any).spGetGlobalChartsControllerGetCharts?.({
				startDate: filters.dateFrom,
				endDate: filters.dateTo,
				element,
				standardId,
				labCode,
			});

			if (response?.data) {
				setChartData(response.data as any);
			} else {
				// Fallback: set empty data matching QaqcChartData shape
				setChartData({ shewhart: [], scatter: [], bias: [] });
			}
		} catch (err) {
			const error = err instanceof Error ? err : new Error("Failed to fetch chart data");
			setChartError(error);
			console.error("[useQaqcChartData] Error:", error);
		} finally {
			setChartLoading(false);
		}
	};

	useEffect(() => {
		fetchChartData();
	}, [filters.dateFrom, filters.dateTo, filters.elements, filters.labCodes, standardId, enabled]);

	return { chartData, loading, error, refetch: fetchChartData };
}
