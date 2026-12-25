import { CharacterRecord, WeaponRecord } from "@/types/planner"
import { Inventory } from "@/types/inventory"
import { MiracleBoxPull, ScarboroughFairPull } from "@/types/pulls"
import { SettingsRecord } from "@/types/settings"

import { EnumItemLvls, getAllMaterialsList } from "@/data/items"
import { getAllArcsList } from "@/data/arcs"

// Third-party planner exports (NTE Planner, NTEWiz, ...) use kebab-case ids
// we use snake_case
export function normalizeId(id: string) {
	return id.toLowerCase().replace(/[^a-z0-9]/g, "")
}

export function kebabToSnake(id: string) {
	return id.replace(/-/g, "_")
}

let materialIndex: Map<string, string> | null = null

function getMaterialIndex() {
	if (!materialIndex) {
		materialIndex = new Map(
			getAllMaterialsList().map((material) => [
				normalizeId(material.id),
				material.id,
			])
		)
	}
	return materialIndex
}

// Other names the game uses for a material, whichever app the file is from.
const SHARED_MATERIAL_ALIASES: Record<string, string> = {
	[normalizeId("dress-hem-of-vanity")]: "dress_sleeves_of_vanity",
}

export function matchMaterialId(
	rawMaterialId: string,
	aliases: Record<string, string> = {}
): string | null {
	const normalized = normalizeId(rawMaterialId)

	return (
		getMaterialIndex().get(normalized) ??
		aliases[normalized] ??
		SHARED_MATERIAL_ALIASES[normalized] ??
		null
	)
}

let arcIdIndex: Set<string> | null = null

function getArcIdIndex() {
	if (!arcIdIndex) {
		arcIdIndex = new Set(getAllArcsList().map((arc) => normalizeId(arc.id)))
	}
	return arcIdIndex
}

// Some source apps mix arc names into the same flat id/amount record as
// materials (e.g. "a-time-will-come" is an arc, not a material). Those
// aren't a failed match - there was never a material to find - so they're
// dropped silently rather than reported as unmatched.
function isKnownArcId(rawId: string) {
	return getArcIdIndex().has(normalizeId(rawId))
}

export function mapMaterialAmounts(
	rawInventory: Record<string, unknown>,
	aliases?: Record<string, string>
) {
	const matched: Inventory = {}
	const unmatched: string[] = []

	for (const [rawId, amount] of Object.entries(rawInventory)) {
		if (typeof amount !== "number") continue

		const chizId = matchMaterialId(rawId, aliases)

		if (chizId) {
			matched[chizId] = amount
		} else if (!isKnownArcId(rawId)) {
			unmatched.push(rawId)
		}
	}

	return { matched, unmatched }
}

const DECADE_LEVELS: Record<
	number,
	readonly [EnumItemLvls, EnumItemLvls, EnumItemLvls]
> = {
	20: [EnumItemLvls.Lvl20, EnumItemLvls.Lvl20A, EnumItemLvls.Lvl30],
	30: [EnumItemLvls.Lvl30, EnumItemLvls.Lvl30A, EnumItemLvls.Lvl40],
	40: [EnumItemLvls.Lvl40, EnumItemLvls.Lvl40A, EnumItemLvls.Lvl50],
	50: [EnumItemLvls.Lvl50, EnumItemLvls.Lvl50A, EnumItemLvls.Lvl60],
	60: [EnumItemLvls.Lvl60, EnumItemLvls.Lvl60A, EnumItemLvls.Lvl70],
	70: [EnumItemLvls.Lvl70, EnumItemLvls.Lvl70A, EnumItemLvls.Lvl80],
}

export function maxItemLvl(a: EnumItemLvls, b: EnumItemLvls): EnumItemLvls {
	return a >= b ? a : b
}

export function snapItemLvl(level: number): EnumItemLvls {
	if (!Number.isFinite(level) || level <= 1) return EnumItemLvls.Lvl1
	if (level >= 80) return EnumItemLvls.Lvl80

	if (level < 20) {
		return 20 - level <= level - 1 ? EnumItemLvls.Lvl20 : EnumItemLvls.Lvl1
	}

	const low = Math.floor(level / 10) * 10
	const remainder = level - low
	const [base, ascended, next] = DECADE_LEVELS[low] ?? [
		EnumItemLvls.Lvl70,
		EnumItemLvls.Lvl70A,
		EnumItemLvls.Lvl80,
	]

	if (remainder === 0 || remainder === 5) return base
	if (remainder <= 4) return ascended

	return next
}

export type ImportedCharacter = {
	id: string
	character: Omit<CharacterRecord, "requiredMaterials" | "isDisabled">
}

export type ImportedArc = {
	id: string
	arc: Omit<WeaponRecord, "uid" | "requiredMaterials" | "isDisabled">
}

export type ImportedPullsByBanner = {
	arcsBanner: MiracleBoxPull[]
	limitedBanner: ScarboroughFairPull[]
	permanentBanner: ScarboroughFairPull[]
}

export type ExternalImportResult = {
	source: string
	inventory: Inventory
	unmatchedMaterials: string[]
	// Materials the source tracks but left out, i.e. the account has none.
	missingMaterials?: string[]
	// The source warned that its scan missed part of the account.
	isScanIncomplete?: boolean
	staminaPatch: Partial<SettingsRecord["userdata"]> | null
	characters: ImportedCharacter[]
	skippedCharacterIds: string[]
	arcs: ImportedArc[]
	skippedArcIds: string[]
	pulls?: ImportedPullsByBanner
	skippedPullsCount?: number
	hasActivitiesData: boolean
	hasEventsData: boolean
}
