import {
	NteOptimizerResource,
	NteOptimizerResourcesFile,
	NteOptimizerSnapshot,
} from "@/types/nteOptimizerImport"

import { ExternalImportResult } from "./importExternal"
import { mapGameItems } from "./importGameItems"

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null
}

export function isNteOptimizerSnapshot(
	data: unknown
): data is NteOptimizerSnapshot {
	return (
		isRecord(data) &&
		typeof data.schema_version === "number" &&
		isRecord(data.inventory) &&
		isRecord(data.state)
	)
}

export function isNteOptimizerResourcesFile(
	data: unknown
): data is NteOptimizerResourcesFile {
	return (
		isRecord(data) &&
		data.source === "packet_capture" &&
		typeof data.status === "string" &&
		(data.data === null || Array.isArray(data.data))
	)
}

export function isNteOptimizerExport(
	data: unknown
): data is NteOptimizerSnapshot | NteOptimizerResourcesFile {
	return isNteOptimizerSnapshot(data) || isNteOptimizerResourcesFile(data)
}

function getResources(
	data: NteOptimizerSnapshot | NteOptimizerResourcesFile
): NteOptimizerResource[] {
	const resources = isNteOptimizerSnapshot(data)
		? data.state.resources
		: data.data
	return Array.isArray(resources) ? resources : []
}

// NTE Optimizer can't read these, so their absence doesn't mean 0.
const UNREADABLE_MATERIALS = new Set([
	"hollowflower_seed",
	"smoldering_branches",
	"anomaly_pilgrimage_selection_box_2",
	"anomaly_pilgrimage_selection_box_3",
	"anomaly_hunt_selection_box",
	"anomaly_material_selection_box",
	"arc_ascension_selection_box",
	"development_exp_selection_box_2",
	"esper_ability_selection_box_2",
])

export function parseNteOptimizerImport(
	data: NteOptimizerSnapshot | NteOptimizerResourcesFile
): ExternalImportResult {
	const mapped = mapGameItems(
		getResources(data)
			.filter(isRecord)
			.map(({ itemId, quantity }) => ({ id: itemId, quantity }))
	)

	return {
		source: "NTE Optimizer",
		...mapped,
		missingMaterials: mapped.missingMaterials.filter(
			(id) => !UNREADABLE_MATERIALS.has(id)
		),
		staminaPatch: null,
		characters: [],
		skippedCharacterIds: [],
		arcs: [],
		skippedArcIds: [],
		hasActivitiesData: false,
		hasEventsData: false,
	}
}
