/**
 * useQaqcFailures Hook
 *
 * Fetches QAQC failure data for the failure log sidebar.
 *
 * Migrated from Migrate/src/pages/qaqc/hooks/useQaqcFailures.ts
 */

import { useEffect, useRef, useState } from "react";
import type { QaqcFailure } from "../types/qaqc";
import { useQaqcStore } from "../store/qaqc-store";

interface UseQaqcFailuresOptions {
	enabled?: boolean;
	refetchInterval?: number;
}

export function useQaqcFailures(options: UseQaqcFailuresOptions = {}) {
	const { enabled = true, refetchInterval } = options;

	const failures = useQaqcStore(state => state.failures);
	const loading = useQaqcStore(state => state.failuresLoading);
	const error = useQaqcStore(state => state.failuresError);
	const setFailures = useQaqcStore(state => state.setFailures);
	const setFailuresLoading = useQaqcStore(state => state.setFailuresLoading);
	const setFailuresError = useQaqcStore(state => state.setFailuresError);
	const filters = useQaqcStore(state => state.filters);

	const intervalRef = useRef<ReturnType<typeof setInterval>>();

	const fetchFailures = async () => {
		if (!enabled) return;

		setFailuresLoading(true);
		setFailuresError(null);

		try {
			// TODO: Implement via dataLayer when failure endpoint is available
			// For now, failures come from store state
			console.log("[useQaqcFailures] Fetching failures for filters:", filters);
			// setFailures(result);
		} catch (err) {
			const error = err instanceof Error ? err : new Error("Failed to fetch failures");
			setFailuresError(error);
		} finally {
			setFailuresLoading(false);
		}
	};

	useEffect(() => {
		fetchFailures();

		if (refetchInterval && enabled) {
			intervalRef.current = setInterval(fetchFailures, refetchInterval);
		}

		return () => {
			if (intervalRef.current) clearInterval(intervalRef.current);
		};
	}, [enabled, refetchInterval, filters.dateFrom, filters.dateTo, filters.elements]);

	return { failures, loading, error, refetch: fetchFailures };
}
