"use client"

import { Inventory } from "@/types/inventory"
import { PlannerRecord } from "@/types/planner"
import { BannerType } from "@/types/pulls"

import { gachaPullsActions, getCachedPulls } from "@/hooks/useGachaStore"
import {
	getCachedInventory,
	replaceInventory,
	updateInventory,
} from "@/hooks/useInventoryStore"
import { getCachedPlanner, plannerActions } from "@/hooks/usePlannerStore"
import { settingsActions } from "@/hooks/useSettingsStore"

import { ExternalImportResult } from "./importExternal"

export type AppliedExternalImportResult = ExternalImportResult & {
	pullsImportedCount?: number
	pullsDuplicateCount?: number
	zeroedMaterialsCount?: number
}

export function hasExistingPlannerData() {
	const inventory = getCachedInventory()
	const planner = getCachedPlanner()

	return (
		Object.keys(inventory).length > 0 ||
		Object.keys(planner.characters ?? {}).length > 0 ||
		Object.keys(planner.arcs ?? {}).length > 0
	)
}

export function hasIncomingPlannerData(report: ExternalImportResult) {
	return getImportSections(report).length > 0
}

export function countIncomingPulls(report: ExternalImportResult) {
	if (!report.pulls) return 0
	return (
		report.pulls.arcsBanner.length +
		report.pulls.limitedBanner.length +
		report.pulls.permanentBanner.length
	)
}

function countStoredPulls() {
	const cached = getCachedPulls()
	return (
		Object.keys(cached.arcsBanner).length +
		Object.keys(cached.limitedBanner).length +
		Object.keys(cached.permanentBanner).length
	)
}

const BANNER_TYPES: BannerType[] = [
	"arcsBanner",
	"limitedBanner",
	"permanentBanner",
]

export type ImportSection = "inventory" | "characters" | "arcs"
export type ImportMode = "merge" | "overwrite"
export type ImportModes = Record<ImportSection, ImportMode>

// The planner sections a parsed import actually carries data for.
export function getImportSections(report: ExternalImportResult) {
	const sections: ImportSection[] = []
	if (Object.keys(report.inventory).length > 0) sections.push("inventory")
	if (report.characters.length > 0) sections.push("characters")
	if (report.arcs.length > 0) sections.push("arcs")
	return sections
}

export function uniformImportModes(mode: ImportMode): ImportModes {
	return { inventory: mode, characters: mode, arcs: mode }
}

// Materials the file reports as gone that are still counted here.
export function getZeroedMaterials(
	report: ExternalImportResult,
	current: Inventory
) {
	const zeroed: Inventory = {}
	for (const id of report.missingMaterials ?? []) {
		if (current[id] > 0) zeroed[id] = 0
	}
	return zeroed
}

// Applies a parsed third-party import (NTE Planner, NTEWiz, ...) to local
// stores, merging or overwriting each section on its own. Sections the file
// has no data for are left untouched. Pull history is always merged (never
// overwritten) and deduplicated.
export function applyExternalImport(
	report: ExternalImportResult,
	modes: ImportModes | ImportMode
): AppliedExternalImportResult {
	const sectionModes =
		typeof modes === "string" ? uniformImportModes(modes) : modes

	const applied: AppliedExternalImportResult = { ...report }

	if (hasIncomingPlannerData(report)) {
		const sections = getImportSections(report)

		if (sections.includes("inventory")) {
			if (sectionModes.inventory === "overwrite") {
				replaceInventory(report.inventory)
			} else {
				const zeroed = getZeroedMaterials(report, getCachedInventory())
				updateInventory({ ...zeroed, ...report.inventory })
				applied.zeroedMaterialsCount = Object.keys(zeroed).length
			}
		}

		const cleared: Partial<PlannerRecord> = {}
		if (
			sections.includes("characters") &&
			sectionModes.characters === "overwrite"
		) {
			cleared.characters = {}
		}
		if (sections.includes("arcs") && sectionModes.arcs === "overwrite") {
			cleared.arcs = {}
		}
		if (Object.keys(cleared).length > 0) {
			plannerActions.updatePlanner(cleared)
		}

		report.characters.forEach(({ character }) =>
			plannerActions.addCharacter(character)
		)

		report.arcs.forEach(({ arc }) => plannerActions.addWeapon(arc))
	}

	if (report.staminaPatch) {
		settingsActions.setConfig("userdata", report.staminaPatch)
	}

	const incomingPullsCount = countIncomingPulls(report)
	if (!report.pulls || incomingPullsCount === 0) {
		return applied
	}

	const before = countStoredPulls()
	for (const bannerType of BANNER_TYPES) {
		const bannerPulls = report.pulls[bannerType]
		if (bannerPulls.length > 0) {
			gachaPullsActions.addPulls(bannerPulls, bannerType)
		}
	}
	const after = countStoredPulls()
	const added = Math.max(0, after - before)

	return {
		...applied,
		pullsImportedCount: added,
		pullsDuplicateCount: Math.max(0, incomingPullsCount - added),
	}
}
