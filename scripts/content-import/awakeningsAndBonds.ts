// Awakenings and Bonds (Likeability): reads each playable character's
// awakening tiers + resonance bonuses from DataTable/Character/Awaken/ and
// their bond XP thresholds + preferred gifts from DataTable/LikeabilitySystem/.
//
// With --write it updates each character's `awakening` and `bond` properties in:
//   src/data/characters/<id>.ts
// regenerates the shared gift catalog:
//   src/data/characters/bondGifts.ts
// and downloads/optimizes missing awakening and gift icons into:
//   public/characters/awakening/<characterId>_<tier>.webp
//   public/gifts/<giftId>.webp

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"

import type {
	BondGiftItem,
	BondRewardItem,
	CharacterAwakeningData,
	CharacterAwakeningResonance,
	CharacterAwakeningTier,
	CharacterBondData,
	CharacterBondMilestoneReward,
} from "@/types/character"

import { getAllCharactersList } from "@/data/characters/characterList"
import { EnumRarity } from "@/data/items/item"

import { optimizeImageBuffer } from "../image-optimize"

import { siteMarkup, textByRef } from "./abilities"
import { SITE_IDS } from "./characters"
import {
	editFileIfChanged,
	fromRoot,
	listAssets,
	type LocalizedText,
	type Localization,
	matchKey,
	printList,
	RARITIES,
	readAsset,
	readSource,
	readTable,
	round,
	sourceLabel,
	str,
	TEXT_FILE,
	textLookup,
	upsertTopLevelProperty,
	write,
	writeGenerated,
} from "./source"

type AssetPath = { AssetPathName?: string }
type CharacterRow = { ItemName: LocalizedText }

type AwakenEffectItem = {
	EffectID?: string
	Title?: LocalizedText
	Desc?: LocalizedText
	AwakenIcon?: AssetPath
	GEIdArray?: string[]
}
type AwakenRow = {
	AwakenEffectStructList?: AwakenEffectItem[]
}

type SkillDamageRow = {
	AtkRateBaseArray?: number[]
}
type LikeabilityRoleRow = {
	LevelInfo?: { MaxValue?: number; AwardID?: string }[]
}
type DropGroupRow = {
	SequenceId?: string
}
type DropSequenceRow = {
	ItemID?: string
	Num?: number
}
type LikeabilityGiftRow = {
	DefaultLikeabilityValue?: number
	SpeicalGiftDatas?: { RoleId?: string; LikeabilityValue?: number }[]
	ExclusiveLikeabilityID?: string
}
type GameItemRow = {
	ItemName?: LocalizedText
	ItemQuality?: string
	ItemIcon?: AssetPath
}
type GoodsRow = {
	ItemID?: string
	CurrencyID?: string
	Price?: number
}

const GIFT_RARITIES: Record<string, EnumRarity> = {
	...RARITIES,
	"EItemQuality::ITEM_QUALITY_GREEN": EnumRarity.Common,
	"EItemQuality::ITEM_QUALITY_WHITE": EnumRarity.Common,
}

const UNIVERSAL_GIFT_IDS = new Set(["SpecialGift_letter", "SpecialGift_ticket"])

const plain = (value: string) =>
	value
		.replace(/<[^>]*>/g, "")
		.replaceAll("’", "'")
		.trim()

// Stands in for text the game hasn't translated yet.
const UNTRANSLATED_TEXT = "Details to be announced."

// The highest level a skill can be upgraded to, before resonance bonuses.
const MAX_SKILL_LEVEL = 10

function resolveCharacterCodes(
	characterRows: [string, CharacterRow][],
	text: (key: string) => string | undefined
) {
	const siteCharacters = new Map(getAllCharactersList().map((c) => [matchKey(c.name), c]))
	const siteById = new Map(getAllCharactersList().map((c) => [c.id, c]))
	const seen = new Set<string>()
	const idToCode = new Map<string, string>()

	for (const [code, row] of characterRows) {
		const name = text(row.ItemName.Key)
		if (!name || seen.has(name)) continue
		seen.add(name)
		const character = siteById.get(SITE_IDS[name]) ?? siteCharacters.get(matchKey(name))
		if (character) idToCode.set(character.id, code)
	}
	return idToCode
}

// The game fills unfinished reward art with copies of Exe's icons.
const STAND_IN_CHARACTER_CODE = "1074"

// Drops reward icons that are just a copy of the stand-in character's.
function dropStandInIcons(rewardItems: Map<string, BondRewardItem>) {
	const iconFile = (item: BondRewardItem) => fromRoot("public", item.iconSrc!.slice(1))
	const withIcons = [...rewardItems.values()].filter((item) => item.iconSrc)
	const isStandIn = (item: BondRewardItem) => item.id.includes(STAND_IN_CHARACTER_CODE)
	const standIns = withIcons.filter(isStandIn).map((item) => readFileSync(iconFile(item)))

	const dropped: string[] = []
	for (const item of withIcons) {
		if (isStandIn(item)) continue
		const file = iconFile(item)
		const bytes = readFileSync(file)
		if (!standIns.some((standIn) => standIn.equals(bytes))) continue
		if (write) rmSync(file)
		item.iconSrc = undefined
		dropped.push(item.id)
	}
	return dropped
}

async function fetchAndSaveIcon(
	candidatePaths: string[],
	publicRelPath: string,
	saved: string[],
	missing: string[]
): Promise<boolean> {
	const fullPath = fromRoot("public", publicRelPath)
	if (existsSync(fullPath)) return true
	if (!write) return false

	for (const gamePath of candidatePaths) {
		if (!gamePath) continue
		try {
			const raw = await readAsset(gamePath)
			const { buffer } = await optimizeImageBuffer(raw, "material", { forceEncode: true })
			mkdirSync(path.dirname(fullPath), { recursive: true })
			writeFileSync(fullPath, buffer)
			saved.push(`public/${publicRelPath}`)
			return true
		} catch {
			// Try next candidate path.
		}
	}
	missing.push(`${publicRelPath} (tried ${candidatePaths.join(", ")})`)
	return false
}

async function runWithConcurrency<T>(items: T[], limit: number, worker: (item: T) => Promise<void>) {
	let cursor = 0
	const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
		while (cursor < items.length) {
			const item = items[cursor++]
			await worker(item)
		}
	})
	await Promise.all(runners)
}

export async function importAwakeningsAndBonds() {
	const [
		characters,
		roleTable,
		giftTable,
		itemTable,
		capitalTable,
		foodTable,
		goodsTable,
		dropGroupTable,
		dropSequenceTable,
		skillDamageTable,
		localization,
		awakenFiles,
	] = await Promise.all([
		readTable<CharacterRow>(["DataTable/Character/DT_Character.json"]),
		readTable<LikeabilityRoleRow>(["DataTable/LikeabilitySystem/DT_LikeabilityRoleData.json"]),
		readTable<LikeabilityGiftRow>(["DataTable/LikeabilitySystem/DT_LikeabilityGiftData.json"]),
		readTable<GameItemRow>(["DataTable/Inventory/DT_ItemConfig.json"]),
		readTable<GameItemRow>(["DataTable/Inventory/DT_CapitalItemConfig.json"]),
		readTable<GameItemRow>(["DataTable/Food/DT_FoodItemData.json"]),
		readTable<GoodsRow>(["DataTable/Shop/GoodsDataTable.json"]),
		readTable<DropGroupRow>(["DataTable/Drop/Client/ClientDropGroupDataTable.json"]),
		readTable<DropSequenceRow>(["DataTable/Drop/DropSequenceDataTable.json"]),
		readTable<SkillDamageRow>(["DataTable/Skill/DT_SkillDamageData.json"]),
		readSource(TEXT_FILE) as Promise<Localization>,
		listAssets("/Game/DataTable/Character/Awaken"),
	])

	const indexByNumericSuffix = <T>(rows: [string, T][]) => {
		const map = new Map<string, [number, T][]>()
		for (const [key, row] of rows) {
			const match = key.match(/^(.*)_(\d+)$/)
			if (!match) continue
			const prefix = match[1].toLowerCase()
			const list = map.get(prefix) ?? []
			list.push([Number(match[2]), row])
			map.set(prefix, list)
		}
		for (const list of map.values()) list.sort(([a], [b]) => a - b)
		return map
	}

	const dropGroupsByPrefix = indexByNumericSuffix(dropGroupTable.rows)
	const dropSequencesByPrefix = indexByNumericSuffix(dropSequenceTable.rows)

	// Lowest Fons shop price per item id.
	const fonsByItem = new Map<string, number>()
	for (const [, row] of goodsTable.rows) {
		if (row.CurrencyID !== "Fons" || !row.ItemID || !row.Price || row.Price <= 0) continue
		const existing = fonsByItem.get(row.ItemID)
		if (existing === undefined || row.Price < existing) {
			fonsByItem.set(row.ItemID, row.Price)
		}
	}

	const text = textLookup(localization)
	const refText = textByRef(localization)
	const resolveText = (field?: LocalizedText) =>
		refText(field) ?? (field?.Key ? text(field.Key) : undefined) ?? field?.LocalizedString

	const idToCode = resolveCharacterCodes(characters.rows, text)

	const savedIcons: string[] = []
	const missingIcons: string[] = []
	const iconJobs: { candidates: string[]; relIcon: string; onDone: (ok: boolean) => void }[] = []

	// ---------- Awakenings ----------

	const awakenings = new Map<string, CharacterAwakeningData>()
	const unfilledValues: string[] = []
	const untranslated: string[] = []

	// Fills "{0}%" with the named effect's DMG ratio at the max skill level.
	const fillValues = (desc: string, effectIds: string[], label: string) =>
		desc.replace(/\{(\d+)\}/g, (placeholder, index) => {
			const ratio = skillDamageTable(effectIds[Number(index)])?.AtkRateBaseArray?.[MAX_SKILL_LEVEL - 1]
			if (ratio !== undefined) return String(round(ratio * 100))
			unfilledValues.push(`${label}: ${placeholder}`)
			return placeholder
		})

	for (const [id, code] of [...idToCode.entries()].sort(([a], [b]) => a.localeCompare(b))) {
		const file = awakenFiles.find((name) => new RegExp(`^${code}AwakenEffect\\d*\\.json$`, "i").test(name))
		if (!file) continue

		const table = await readTable<AwakenRow>([`DataTable/Character/Awaken/${file}`])
		const row = table(code) ?? table.rows[0]?.[1]
		const list = row?.AwakenEffectStructList ?? []

		const tiers: CharacterAwakeningTier[] = []
		const resonances: CharacterAwakeningResonance[] = []

		for (const item of list) {
			const effectId = item.EffectID ?? ""
			const name = plain(resolveText(item.Title) ?? "")
			const rawDesc = resolveText(item.Desc) ?? ""
			if (!name || !rawDesc) continue
			const label = `${id} ${effectId}`
			const isTranslated = !/\p{Script=Han}/u.test(rawDesc)
			if (!isTranslated) untranslated.push(label)
			const description = isTranslated
				? siteMarkup(fillValues(rawDesc, item.GEIdArray ?? [], label))
				: UNTRANSLATED_TEXT

			const tierMatch = effectId.match(/^Effect(\d+)$/i)
			if (tierMatch) {
				const tier = Number(tierMatch[1])
				const relIcon = `characters/awakening/${id}_${tier}.webp`
				const rawIconPath = item.AwakenIcon?.AssetPathName ?? ""
				const normalizedIconPath = rawIconPath.replace(/\/UI\/player\//, "/UI/Player/")
				const shortCode = code.slice(-3)
				const candidates = [
					normalizedIconPath,
					`/Game/UI/UI/Player/YH_UI_juexingICON/${code}_${tier}.${code}_${tier}`,
					`/Game/UI/UI_Icon/Awaken/Awaken_Player_${shortCode}_${tier}.Awaken_Player_${shortCode}_${tier}`,
					`/Game/UI/UI_Icon/Awaken/Awaken_Player_${code}_${tier}.Awaken_Player_${code}_${tier}`,
				].filter(Boolean)

				const tierEntry: CharacterAwakeningTier = { tier, name, description }
				iconJobs.push({
					candidates,
					relIcon,
					onDone: (ok) => {
						if (ok) tierEntry.iconSrc = `/${relIcon}`
					},
				})
				tiers.push(tierEntry)
				continue
			}

			const resMatch = effectId.match(/^resonance_(3|6)$/i)
			if (resMatch) {
				resonances.push({
					tier: Number(resMatch[1]) as 3 | 6,
					name,
					description,
				})
			}
		}

		tiers.sort((a, b) => a.tier - b.tier)
		resonances.sort((a, b) => a.tier - b.tier)
		if (tiers.length > 0) awakenings.set(id, { tiers, resonances })
	}

	// ---------- Bonds (Likeability) ----------

	const bonds = new Map<string, CharacterBondData>()
	const usedGiftIds = new Set<string>(UNIVERSAL_GIFT_IDS)
	const usedRewardIds = new Set<string>()

	for (const [id, code] of [...idToCode.entries()].sort(([a], [b]) => a.localeCompare(b))) {
		const role = roleTable(code)
		if (!role?.LevelInfo?.length) continue
		const levelThresholds = role.LevelInfo.map((l) => l.MaxValue ?? 0).filter((v) => v > 0)
		if (levelThresholds.length === 0) continue

		const gifts: CharacterBondData["gifts"] = []
		for (const [giftId, gift] of giftTable.rows) {
			if (UNIVERSAL_GIFT_IDS.has(giftId)) continue
			const defaultXp = gift.DefaultLikeabilityValue ?? 0
			const special = (gift.SpeicalGiftDatas ?? []).find((entry) => entry.RoleId === code)
			if (!special?.LikeabilityValue || special.LikeabilityValue <= defaultXp) continue
			const exclusive = gift.ExclusiveLikeabilityID === code
			gifts.push({
				giftId,
				xp: special.LikeabilityValue,
				...(exclusive ? { exclusive: true } : {}),
			})
			usedGiftIds.add(giftId)
		}

		gifts.sort((a, b) => b.xp - a.xp || a.giftId.localeCompare(b.giftId))

		const milestoneRewards: CharacterBondMilestoneReward[] = []
		for (let i = 0; i < role.LevelInfo.length; i++) {
			const level = i + 1
			const lv = role.LevelInfo[i]
			// Prefer the character's own drop group (some unfinalized roles in
			// DT_LikeabilityRoleData copy-paste another character's AwardID even
			// though their own drop_Likeability_<code>_lv<n> rows exist).
			const preferredPrefix = `drop_likeability_${code}_lv${level}`.toLowerCase()
			const fallbackPrefix = (lv.AwardID ?? "").toLowerCase()
			const dropRows =
				dropGroupsByPrefix.get(preferredPrefix) ??
				(fallbackPrefix ? dropGroupsByPrefix.get(fallbackPrefix) : undefined) ??
				[]
			const rewards: CharacterBondMilestoneReward["rewards"] = []
			for (const [, dropRow] of dropRows) {
				const seqId = dropRow.SequenceId?.toLowerCase()
				if (!seqId) continue
				const seqRows = dropSequencesByPrefix.get(seqId) ?? []
				for (const [, seq] of seqRows) {
					if (!seq.ItemID || !seq.Num || seq.Num <= 0) continue
					rewards.push({ itemId: seq.ItemID, count: seq.Num })
					usedRewardIds.add(seq.ItemID)
				}
			}
			if (rewards.length > 0) {
				milestoneRewards.push({ level, rewards })
			}
		}

		bonds.set(id, {
			levelThresholds,
			gifts,
			...(milestoneRewards.length > 0 ? { milestoneRewards } : {}),
		})
	}

	const giftItems = new Map<string, BondGiftItem>()
	for (const giftId of [...usedGiftIds].sort((a, b) => a.localeCompare(b))) {
		const giftRow = giftTable(giftId)
		const itemRow = itemTable(giftId) ?? foodTable(giftId)
		if (!giftRow || !itemRow) continue

		const name = plain(resolveText(itemRow.ItemName) ?? giftId)
		const rarity = GIFT_RARITIES[itemRow.ItemQuality ?? ""] ?? EnumRarity.Common
		const relIcon = `gifts/${giftId}.webp`
		const iconPath = itemRow.ItemIcon?.AssetPathName ?? ""

		const fonsCost = fonsByItem.get(giftId)
		const giftEntry: BondGiftItem = {
			id: giftId,
			name,
			rarity,
			defaultXp: giftRow.DefaultLikeabilityValue ?? 0,
			...(fonsCost !== undefined ? { fonsCost } : {}),
			...(UNIVERSAL_GIFT_IDS.has(giftId) ? { isUniversal: true } : {}),
		}
		if (iconPath) {
			const normalized = iconPath.replace(/\/UI_Icon\/Furniture\//, "/UI_Icon/furniture/")
			iconJobs.push({
				candidates: normalized !== iconPath ? [iconPath, normalized] : [iconPath],
				relIcon,
				onDone: (ok) => {
					if (ok) giftEntry.iconSrc = `/${relIcon}`
				},
			})
		} else if (existsSync(fromRoot("public", relIcon))) {
			giftEntry.iconSrc = `/${relIcon}`
		}
		giftItems.set(giftId, giftEntry)
	}

	const rewardItems = new Map<string, BondRewardItem>()
	for (const itemId of [...usedRewardIds].sort((a, b) => a.localeCompare(b))) {
		const itemRow = itemTable(itemId) ?? capitalTable(itemId) ?? foodTable(itemId)
		if (!itemRow) continue

		const name = plain(resolveText(itemRow.ItemName) ?? itemId)
		const rarity = GIFT_RARITIES[itemRow.ItemQuality ?? ""] ?? EnumRarity.Common
		const relIcon = `bonds/rewards/${itemId}.webp`
		const iconPath = itemRow.ItemIcon?.AssetPathName ?? ""

		const rewardEntry: BondRewardItem = {
			id: itemId,
			name,
			rarity,
		}
		if (iconPath && iconPath !== "None") {
			const normalized = iconPath.replace(/\/UI_Icon\/Furniture\//, "/UI_Icon/furniture/")
			iconJobs.push({
				candidates: normalized !== iconPath ? [iconPath, normalized] : [iconPath],
				relIcon,
				onDone: (ok) => {
					if (ok) rewardEntry.iconSrc = `/${relIcon}`
				},
			})
		} else if (existsSync(fromRoot("public", relIcon))) {
			rewardEntry.iconSrc = `/${relIcon}`
		}
		rewardItems.set(itemId, rewardEntry)
	}

	await runWithConcurrency(iconJobs, 10, async (job) => {
		const ok = await fetchAndSaveIcon(job.candidates, job.relIcon, savedIcons, missingIcons)
		job.onDone(ok)
	})
	const standInIcons = dropStandInIcons(rewardItems)

	// ---------- Write per-character data & shared gift catalog ----------

	// Most characters share the exact same bond level thresholds; store the
	// shared curve once in bondGifts.ts and only write per-character overrides
	// if a character ever differs.
	const thresholdCounts = new Map<string, { values: number[]; count: number }>()
	for (const data of bonds.values()) {
		const thresholds = [...(data.levelThresholds ?? [])]
		const key = thresholds.join(",")
		const entry = thresholdCounts.get(key)
		if (entry) entry.count++
		else thresholdCounts.set(key, { values: thresholds, count: 1 })
	}
	const defaultThresholds =
		[...thresholdCounts.values()].sort((a, b) => b.count - a.count)[0]?.values ?? []
	const defaultThresholdsKey = defaultThresholds.join(",")

	const formatAwakening = (id: string, data: CharacterAwakeningData) => {
		const tiers = data.tiers
			.map((t) => {
				const standardIcon = `/characters/awakening/${id}_${t.tier}.webp`
				const customIcon = t.iconSrc && t.iconSrc !== standardIcon ? t.iconSrc : undefined
				return `\t\t\t{\n\t\t\t\ttier: ${t.tier},\n\t\t\t\tname: ${str(t.name)},\n\t\t\t\tdescription: ${str(t.description)},${
					customIcon ? `\n\t\t\t\ticonSrc: ${str(customIcon)},` : ""
				}\n\t\t\t},`
			})
			.join("\n")
		const resonances = data.resonances
			.map(
				(r) =>
					`\t\t\t{\n\t\t\t\ttier: ${r.tier},\n\t\t\t\tname: ${str(r.name)},\n\t\t\t\tdescription: ${str(r.description)},\n\t\t\t},`
			)
			.join("\n")
		return `\tawakening: {\n\t\ttiers: [\n${tiers}\n\t\t],\n\t\tresonances: [${
			resonances ? `\n${resonances}\n\t\t` : ""
		}],\n\t},`
	}

	const formatBond = (data: CharacterBondData) => {
		const thresholds = data.levelThresholds ?? []
		const customThresholds =
			thresholds.length > 0 && thresholds.join(",") !== defaultThresholdsKey
				? `\n\t\tlevelThresholds: [${thresholds.join(", ")}],`
				: ""
		const gifts = data.gifts
			.map(
				(g) =>
					`\t\t\t{ giftId: ${str(g.giftId)}, xp: ${g.xp}${g.exclusive ? ", exclusive: true" : ""} },`
			)
			.join("\n")
		const milestones = data.milestoneRewards?.length
			? `\n\t\tmilestoneRewards: [\n${data.milestoneRewards
					.map(
						(m) =>
							`\t\t\t{ level: ${m.level}, rewards: [${m.rewards
								.map((r) => `{ itemId: ${str(r.itemId)}, count: ${r.count} }`)
								.join(", ")}] },`
					)
					.join("\n")}\n\t\t],`
			: ""
		return `\tbond: {${customThresholds}\n\t\tgifts: [\n${gifts}\n\t\t],${milestones}\n\t},`
	}

	const staleAwakenings: string[] = []
	for (const [id, data] of awakenings.entries()) {
		const file = `src/data/characters/${id}.ts`
		if (
			editFileIfChanged(file, (text) =>
				upsertTopLevelProperty(text, "awakening", formatAwakening(id, data), ["levelStats", "abilities"])
			)
		) {
			staleAwakenings.push(file)
		}
	}

	const staleBonds: string[] = []
	for (const [id, data] of bonds.entries()) {
		const file = `src/data/characters/${id}.ts`
		if (
			editFileIfChanged(file, (text) =>
				upsertTopLevelProperty(text, "bond", formatBond(data), ["awakening", "levelStats", "abilities"])
			)
		) {
			staleBonds.push(file)
		}
	}

	const giftsFile = "src/data/characters/bondGifts.ts"
	const rarityKey = (rarity: EnumRarity) => EnumRarity[rarity]
	const giftsBlock = [...giftItems.values()]
		.map(
			(g) =>
				`\t${str(g.id)}: {\n\t\tid: ${str(g.id)},\n\t\tname: ${str(g.name)},\n\t\trarity: EnumRarity.${rarityKey(g.rarity)},${
					g.iconSrc ? `\n\t\ticonSrc: ${str(g.iconSrc)},` : ""
				}\n\t\tdefaultXp: ${g.defaultXp},${
					g.fonsCost !== undefined ? `\n\t\tfonsCost: ${g.fonsCost},` : ""
				}${g.isUniversal ? "\n\t\tisUniversal: true," : ""}\n\t},`
		)
		.join("\n")

	const giftsBody = `import type { BondGiftItem } from "@/types/character"

import { EnumRarity } from "@/data/items/item"

export const DEFAULT_BOND_LEVEL_THRESHOLDS = [${defaultThresholds.join(", ")}] as const

export const bondGifts: Record<string, BondGiftItem> = {
${giftsBlock}
}
`
	const giftsOutdated = writeGenerated(
		giftsFile,
		"Shared bond gift item catalog (name, rarity, icon, default XP, and Fons cost).",
		giftsBody
	)

	const rewardsFile = "src/data/characters/bondRewards.ts"
	const rewardsBlock = [...rewardItems.values()]
		.map(
			(r) =>
				`\t${str(r.id)}: {\n\t\tid: ${str(r.id)},\n\t\tname: ${str(r.name)},\n\t\trarity: EnumRarity.${rarityKey(r.rarity)},${
					r.iconSrc ? `\n\t\ticonSrc: ${str(r.iconSrc)},` : ""
				}\n\t},`
		)
		.join("\n")
	const rewardsBody = `import type { BondRewardItem } from "@/types/character"

import { EnumRarity } from "@/data/items/item"

export const bondRewardItems: Record<string, BondRewardItem> = {
${rewardsBlock}
}
`
	const rewardsOutdated = writeGenerated(
		rewardsFile,
		"Shared bond milestone reward item catalog (name, rarity, and icon).",
		rewardsBody
	)

	// ---------- Report ----------

	console.log(`\n========== Awakenings & Bonds ==========`)
	console.log(
		`Read from ${sourceLabel}: ${awakenings.size} awakenings, ${bonds.size} bonds, ${giftItems.size} gifts, ${rewardItems.size} milestone reward items.`
	)
	if (savedIcons.length > 0) printList("Saved icons", savedIcons, (line) => line)
	if (missingIcons.length > 0) printList("Missing icons", missingIcons, (line) => line)
	if (unfilledValues.length > 0) printList("Awakening values not found", unfilledValues, (line) => line)
	if (untranslated.length > 0) printList("Awakenings not translated yet", untranslated, (line) => line)
	if (standInIcons.length > 0) printList("Skipped stand-in icons", standInIcons, (line) => line)
	if (write) {
		if (staleAwakenings.length > 0) console.log(`Updated awakening in ${staleAwakenings.length} character file(s)`)
		if (staleBonds.length > 0) console.log(`Updated bond in ${staleBonds.length} character file(s)`)
		if (giftsOutdated) console.log(`Wrote ${giftsFile}`)
		if (rewardsOutdated) console.log(`Wrote ${rewardsFile}`)
	} else if (staleAwakenings.length > 0 || staleBonds.length > 0 || giftsOutdated || rewardsOutdated) {
		console.log(
			`Run again with --write to update ${staleAwakenings.length} awakening(s), ${staleBonds.length} bond(s), ${giftsFile}, and ${rewardsFile}.`
		)
	}
}
