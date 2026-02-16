/**
 * useQaqcLookups Hook
 *
 * Provides dynamic lookup data for QAQC components.
 * Uses qaqcConfigService (dataLayer) instead of Migrate's qaqcConfigService (apiClient).
 *
 * Migrated from Migrate/src/pages/qaqc/hooks/useQaqcLookups.ts
 */

import { qaqcConfigService } from "../../../../data-access/domain/qaqc-config";
import { useEffect, useState } from "react";

export interface QaqcLookups {
	elements: Array<{ value: string; label: string }>;
	standards: Array<{ value: string; label: string; type: string }>;
	loading: boolean;
	error: Error | null;
}

export function useQaqcLookups(options: { autoLoad?: boolean } = {}): QaqcLookups & { refetch: () => Promise<void> } {
	const { autoLoad = true } = options;

	const [lookups, setLookups] = useState<QaqcLookups>({
		elements: [],
		standards: [],
		loading: false,
		error: null,
	});

	const loadLookups = async () => {
		setLookups(prev => ({ ...prev, loading: true, error: null }));

		try {
			const standardsResponse = await qaqcConfigService.getStandards();

			const elements = [
				{ value: "Au", label: "Gold (Au)" },
				{ value: "Ag", label: "Silver (Ag)" },
				{ value: "Cu", label: "Copper (Cu)" },
				{ value: "Pb", label: "Lead (Pb)" },
				{ value: "Zn", label: "Zinc (Zn)" },
				{ value: "Li", label: "Lithium (Li)" },
				{ value: "Fe", label: "Iron (Fe)" },
				{ value: "As", label: "Arsenic (As)" },
				{ value: "Sb", label: "Antimony (Sb)" },
				{ value: "Mo", label: "Molybdenum (Mo)" },
				{ value: "W", label: "Tungsten (W)" },
			];

			const standards = standardsResponse.map((std: any) => ({
				value: std.StandardId,
				label: `${std.StandardId}${std.Supplier ? ` (${std.Supplier})` : ""}`,
				type: std.StandardType || "CRM",
			}));

			setLookups({ elements, standards, loading: false, error: null });
		} catch (error) {
			setLookups(prev => ({
				...prev,
				loading: false,
				error: error instanceof Error ? error : new Error("Failed to load lookups"),
			}));
		}
	};

	useEffect(() => {
		if (autoLoad) loadLookups();
	}, [autoLoad]);

	return { ...lookups, refetch: loadLookups };
}
