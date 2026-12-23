import { NteExporterInventory } from "@/types/nteExporterInventory"

import { ExternalImportResult } from "./importExternal"
import { mapGameItems } from "./importGameItems"

export function isNteExporterInventory(
	data: unknown
): data is NteExporterInventory {
	if (typeof data !== "object" || data === null) return false

	const record = data as Record<string, unknown>
	return record.format === "nte-inventory-export" && Array.isArray(record.items)
}

export function parseNteExporterInventory(
	data: NteExporterInventory
): ExternalImportResult {
	const { missingMaterials, ...mapped } = mapGameItems(
		data.items.filter((item) => typeof item === "object" && item !== null)
	)
	const isScanIncomplete = (data.scan?.warnings?.length ?? 0) > 0

	return {
		source: "NTE History Exporter",
		...mapped,
		// An incomplete scan can't tell "none left" from "not seen".
		missingMaterials: isScanIncomplete ? [] : missingMaterials,
		isScanIncomplete,
		staminaPatch: null,
		characters: [],
		skippedCharacterIds: [],
		arcs: [],
		skippedArcIds: [],
		hasActivitiesData: false,
		hasEventsData: false,
	}
}
