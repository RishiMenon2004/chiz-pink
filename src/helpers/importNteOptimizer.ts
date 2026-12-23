import { Inventory } from "@/types/inventory"
import {
	NteOptimizerResource,
	NteOptimizerResourcesFile,
	NteOptimizerSnapshot,
} from "@/types/nteOptimizerImport"

import { findMaterial } from "@/data/items"

import { ExternalImportResult } from "./importExternal"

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

// NTE Optimizer uses the game's internal item ids, which share nothing with
// chiz-pink's ids, so every material needs an explicit entry. Matched by
// English name against nte-optimizer's data/game/locales/en.json.
const NTE_OPTIMIZER_MATERIAL_MAP: Record<string, string> = {
	Annulith: "annulith", // Annulith
	CharacterUpMaterial_lv1: "rising_hunter_guide", // Rising Hunter Guide
	CharacterUpMaterial_lv2: "senior_hunter_guide", // Senior Hunter Guide
	CharacterUpMaterial_lv3: "elite_hunter_guide", // Elite Hunter Guide
	CityAbility_UpMaterial: "dreamless_seed", // Dreamless Seed
	Common_material_01: "expansion_core", // Expansion Core
	Common_material_02: "heterogeneous_unit", // Heterogeneous Unit
	Fons: "fons", // Fons
	Gold: "beetle_coin", // Beetle Coin
	OrdinaryMonMaterial_01_lv1: "lost_whispers", // Lost Whispers
	OrdinaryMonMaterial_01_lv2: "obscure_whispers", // Obscure Whispers
	OrdinaryMonMaterial_01_lv3: "paradoxical_whispers", // Paradoxical Whispers
	OrdinaryMonMaterial_02_lv1: "fading_silhouette", // Fading Silhouette
	OrdinaryMonMaterial_02_lv2: "blurred_silhouette", // Blurred Silhouette
	OrdinaryMonMaterial_02_lv3: "chaos_silhouette", // Chaos Silhouette
	OrdinaryMonMaterial_03_lv1: "blurred_numeral", // Blurred Numeral
	OrdinaryMonMaterial_03_lv2: "unsolved_numeral", // Unsolved Numeral
	OrdinaryMonMaterial_03_lv3: "distorted_numeral", // Distorted Numeral
	OrdinaryMonMaterial_04_lv1: "suspended_delusions", // Suspended Delusions
	OrdinaryMonMaterial_04_lv2: "yearning_delusions", // Yearning Delusions
	OrdinaryMonMaterial_04_lv3: "transcendent_delusions", // Transcendent Delusions
	SkillUpMaterial_01_lv1: "nestlings_longing", // Nestling's Longing
	SkillUpMaterial_01_lv2: "doves_flutter", // Dove's Flutter
	SkillUpMaterial_01_lv3: "the_olive_branch", // The Olive Branch
	SkillUpMaterial_02_lv1: "fng", // FNG
	SkillUpMaterial_02_lv2: "co", // CO
	SkillUpMaterial_02_lv3: "white_rose", // White Rose
	SkillUpMaterial_03_lv1: "first_expectations", // First Expectations
	SkillUpMaterial_03_lv2: "known_weariness", // Known Weariness
	SkillUpMaterial_03_lv3: "black_hat", // Black Hat
	SkillUpMaterial_04_lv1: "synchronicity_of_thought", // Synchronicity of Thought
	SkillUpMaterial_04_lv2: "resonance_of_faith", // Resonance of Faith
	SkillUpMaterial_04_lv3: "heart_racing_night", // Heart-Racing Night
	SkillUpMaterial_05_lv1: "hesitation_of_the_waves", // Hesitation of the Waves
	SkillUpMaterial_05_lv2: "suspended_whispers", // Suspended Whispers
	SkillUpMaterial_05_lv3: "the_second_self", // The Second Self
	SkillUpMaterial_Selectbox: "esper_material_selection_box", // Character Esper Material Selection Box I
	Upgaradebox_02: "development_exp_selection_box", // Development EXP Selection Box I
	WeaponBreakMaterial_01_lv1: "iron_apple_seed", // Iron Appleseed
	WeaponBreakMaterial_01_lv2: "silver_apple_seed", // Silver Appleseed
	WeaponBreakMaterial_01_lv3: "golden_apple_seed", // Golden Appleseed
	WeaponBreakMaterial_02_lv1: "beaty", // Beaty
	WeaponBreakMaterial_02_lv2: "versey", // Versey
	WeaponBreakMaterial_02_lv3: "harmony", // Harmony
	WeaponBreakMaterial_03_lv1: "liquid_dream_trial_kit", // Liquid Dream Trial Kit
	WeaponBreakMaterial_03_lv2: "liquid_dream_travel_kit", // Liquid Dream Travel Kit
	WeaponBreakMaterial_03_lv3: "liquid_dream_can", // Liquid Dream Can
	WeaponBreakMaterial_04_lv1: "flavorless_cold_dessert", // Flavorless Cold Dessert
	WeaponBreakMaterial_04_lv2: "plain_cold_dessert", // Plain Cold Dessert
	WeaponBreakMaterial_04_lv3: "special_cold_dessert", // Special Cold Dessert
	WeaponBreakMaterial_05_lv1: "beginner_drama_core", // Beginner Drama Core
	WeaponBreakMaterial_05_lv2: "master_drama_core", // Master Drama Core
	WeaponBreakMaterial_05_lv3: "collectors_drama_core", // Collector's Drama Core
	WeaponUpMaterial_lv1: "light_dye", // Light Dye
	WeaponUpMaterial_lv2: "colorless_dye", // Colorless Dye
	WeaponUpMaterial_lv3: "chaotic_dye", // Chaotic Dye
	Worldboss_material_01: "confessional_flower_seed", // Confessional Flower Seed
	Worldboss_material_02: "charging_knight_spark_plug", // Charging Knight Spark Plug
	Worldboss_material_03: "a_page_from_delusions_shore", // A Page from Delusion's Shore
	Worldboss_material_04: "water_moon_pick", // Water Moon Pick
	Worldboss_material_05: "nest_guard_fragment", // Nest Guard Fragment
	Worldboss_material_06: "colorful_ticket_stub", // Colorful Ticket Stub
	Worldboss_material_07: "tear_of_the_sea", // Tear of the Sea
	gold: "beetle_coin", // Beetle Coin
	skillbreakbox_02: "esper_ability_selection_box", // Character Esper Ability Selection Box I
	weeklycloneboss_a01_01: "good_boy_stamp", // Good Boy Stamp
	weeklycloneboss_a02_01: "dress_sleeves_of_vanity", // Dress Hem of Vanity
	weeklycloneboss_a03_01: "eternal_memory", // Eternal Memory
	weeklycloneboss_selectbox_02: "anomaly_pilgrimage_selection_box", // Anomaly Pilgrimage Material Selection Box
}

// Item families chiz-pink tracks. An unmapped id from one of these is a
// material we should probably add, so it's reported as skipped; anything
// else (food, furniture, vouchers, vehicles...) is dropped silently.
const TRACKED_FAMILY =
	/^(CharacterUpMaterial|SkillUpMaterial|WeaponBreakMaterial|WeaponUpMaterial|OrdinaryMonMaterial|Worldboss_material|weeklycloneboss|Common_material)/

function getResources(
	data: NteOptimizerSnapshot | NteOptimizerResourcesFile
): NteOptimizerResource[] {
	const resources = isNteOptimizerSnapshot(data)
		? data.state.resources
		: data.data
	return Array.isArray(resources) ? resources : []
}

export function parseNteOptimizerImport(
	data: NteOptimizerSnapshot | NteOptimizerResourcesFile
): ExternalImportResult {
	const totals = new Map<string, number>()
	const inventory: Inventory = {}
	const unmatched = new Set<string>()

	for (const resource of getResources(data)) {
		if (!isRecord(resource)) continue

		const { itemId, quantity } = resource
		if (typeof itemId !== "string" || typeof quantity !== "number") continue

		// An item split into several stacks has one record per stack.
		totals.set(itemId, (totals.get(itemId) ?? 0) + quantity)
	}

	for (const [itemId, quantity] of totals) {
		const chizId = NTE_OPTIMIZER_MATERIAL_MAP[itemId]

		if (chizId && findMaterial(chizId)) {
			// "Gold" and "gold" both resolve to Beetle Coin - take the larger
			// instead of adding them together.
			inventory[chizId] = Math.max(inventory[chizId] ?? 0, quantity)
		} else if (TRACKED_FAMILY.test(itemId)) {
			unmatched.add(itemId)
		}
	}

	const missingMaterials = [
		...new Set(Object.values(NTE_OPTIMIZER_MATERIAL_MAP)),
	].filter((id) => !(id in inventory))

	return {
		source: "NTE Optimizer",
		inventory,
		unmatchedMaterials: [...unmatched],
		missingMaterials,
		staminaPatch: null,
		characters: [],
		skippedCharacterIds: [],
		arcs: [],
		skippedArcIds: [],
		hasActivitiesData: false,
		hasEventsData: false,
	}
}
