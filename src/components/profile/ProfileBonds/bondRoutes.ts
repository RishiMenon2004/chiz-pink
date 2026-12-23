import type { BondGiftItem, CharacterBondGift } from "@/types/character"

export const DAILY_GIFT_LIMIT = 3

export type TierGift = {
	xp: number
	item: BondGiftItem
	fonsCost: number
}

export type GiftPlanPart = {
	tier: TierGift
	count: number
}

export type DayRange = {
	minDays: number
	maxDays: number
	balancedDays: number
}

/** A run of consecutive days with the same gifts; counts are per day. */
export type ScheduleBlock = {
	fromDay: number
	toDay: number
	parts: GiftPlanPart[]
	dailyXp: number
	dailyFons: number
}

export type DayRoutePlan = {
	days: number
	totalXp: number
	avgDailyXp: number
	avgDailyFons: number
	totalFons: number
	fonsPer100Xp: number
	totalParts: GiftPlanPart[]
	schedule: ScheduleBlock[]
}

export function getCheapestGiftByTier(
	gifts: CharacterBondGift[],
	giftItems: Record<string, BondGiftItem>
): TierGift[] {
	const bestByXp = new Map<number, TierGift>()

	for (const entry of gifts) {
		const item = giftItems[entry.giftId]
		if (!item || item.fonsCost === undefined) continue
		const existing = bestByXp.get(entry.xp)
		if (
			!existing ||
			item.fonsCost < existing.fonsCost ||
			(item.fonsCost === existing.fonsCost &&
				item.name.localeCompare(existing.item.name) < 0)
		) {
			bestByXp.set(entry.xp, {
				xp: entry.xp,
				item,
				fonsCost: item.fonsCost,
			})
		}
	}

	return [...bestByXp.values()].sort((a, b) => b.xp - a.xp)
}

// Fastest possible days (3x highest-XP gift/day) through slowest useful days
// (3x most Fons-efficient gift/day; taking even longer never reduces Fons).
export function getDayRange(
	remainingXp: number,
	tiers: TierGift[]
): DayRange {
	if (remainingXp <= 0 || tiers.length === 0) {
		return { minDays: 0, maxDays: 0, balancedDays: 0 }
	}

	const fastestTier = tiers[0]
	const minDays = Math.ceil(remainingXp / (fastestTier.xp * DAILY_GIFT_LIMIT))

	// Find the tier with the lowest Fons per XP (tie-break: higher XP -> fewer days).
	let cheapestPerXp = tiers[0]
	for (const tier of tiers) {
		const ratio = tier.fonsCost / tier.xp
		const bestRatio = cheapestPerXp.fonsCost / cheapestPerXp.xp
		if (ratio < bestRatio || (ratio === bestRatio && tier.xp > cheapestPerXp.xp)) {
			cheapestPerXp = tier
		}
	}

	const maxDays = Math.max(
		minDays,
		Math.ceil(remainingXp / (cheapestPerXp.xp * DAILY_GIFT_LIMIT))
	)

	// Balanced default: roughly 600 XP/day (halfway between 300 and 1200),
	// clamped to the valid [minDays, maxDays] range.
	const targetBalanced = Math.ceil(remainingXp / 600)
	const balancedDays = Math.min(maxDays, Math.max(minDays, targetBalanced))

	return { minDays, maxDays, balancedDays }
}

// Hands the gifts out day by day, highest XP first, merging identical days.
function buildSchedule(totalParts: GiftPlanPart[]): ScheduleBlock[] {
	const left = totalParts.map((part) => part.count)
	const blocks: ScheduleBlock[] = []
	let day = 1

	while (left.some((count) => count > 0)) {
		const parts: GiftPlanPart[] = []
		let slots = DAILY_GIFT_LIMIT
		totalParts.forEach(({ tier }, i) => {
			const count = Math.min(slots, left[i])
			if (count === 0) return
			parts.push({ tier, count })
			left[i] -= count
			slots -= count
		})

		const previous = blocks.at(-1)
		const isRepeat =
			previous?.parts.length === parts.length &&
			previous.parts.every(
				(part, i) =>
					part.tier === parts[i].tier && part.count === parts[i].count
			)
		if (previous && isRepeat) {
			previous.toDay = day
		} else {
			blocks.push({
				fromDay: day,
				toDay: day,
				parts,
				dailyXp: parts.reduce((sum, p) => sum + p.tier.xp * p.count, 0),
				dailyFons: parts.reduce(
					(sum, p) => sum + p.tier.fonsCost * p.count,
					0
				),
			})
		}
		day++
	}

	return blocks
}

// Finds the minimum-Fons combination of at most (days * DAILY_GIFT_LIMIT) gifts
// that reaches at least remainingXp.
export function solveRouteForDays(
	days: number,
	remainingXp: number,
	tiers: TierGift[]
): DayRoutePlan | null {
	if (tiers.length === 0) return null

	if (remainingXp <= 0 || days <= 0) {
		return {
			days: 0,
			totalXp: 0,
			avgDailyXp: 0,
			avgDailyFons: 0,
			totalFons: 0,
			fonsPer100Xp: 0,
			totalParts: [],
			schedule: [],
		}
	}

	const maxGifts = days * DAILY_GIFT_LIMIT
	// Sort descending by XP so branch-and-bound prunes tightly.
	const sorted = [...tiers].sort((a, b) => b.xp - a.xp)
	const n = sorted.length

	let bestFons = Number.POSITIVE_INFINITY
	let bestGifts = Number.POSITIVE_INFINITY
	let bestCounts: number[] | null = null
	const counts = new Array<number>(n).fill(0)

	const walk = (
		idx: number,
		remXp: number,
		remSlots: number,
		fonsSoFar: number,
		giftsSoFar: number
	) => {
		if (fonsSoFar > bestFons) return

		if (remXp <= 0) {
			if (
				fonsSoFar < bestFons ||
				(fonsSoFar === bestFons && giftsSoFar < bestGifts)
			) {
				bestFons = fonsSoFar
				bestGifts = giftsSoFar
				bestCounts = [...counts]
			}
			return
		}

		const tier = sorted[idx]
		// Max XP still achievable with remaining tiers and slots.
		if (remSlots * tier.xp < remXp) return

		if (idx === n - 1) {
			const needed = Math.ceil(remXp / tier.xp)
			if (needed > remSlots) return
			const totalFons = fonsSoFar + needed * tier.fonsCost
			const totalGifts = giftsSoFar + needed
			if (
				totalFons < bestFons ||
				(totalFons === bestFons && totalGifts < bestGifts)
			) {
				bestFons = totalFons
				bestGifts = totalGifts
				counts[idx] = needed
				bestCounts = [...counts]
				counts[idx] = 0
			}
			return
		}

		const nextMaxXp = sorted[idx + 1].xp
		// Minimum count of this tier needed so remaining slots can still cover remXp.
		// c * tier.xp + (remSlots - c) * nextMaxXp >= remXp
		const diffXp = tier.xp - nextMaxXp
		const minC =
			diffXp > 0
				? Math.max(0, Math.ceil((remXp - remSlots * nextMaxXp) / diffXp))
				: 0
		const maxC = Math.min(remSlots, Math.ceil(remXp / tier.xp))

		for (let c = minC; c <= maxC; c++) {
			counts[idx] = c
			walk(
				idx + 1,
				remXp - c * tier.xp,
				remSlots - c,
				fonsSoFar + c * tier.fonsCost,
				giftsSoFar + c
			)
		}
		counts[idx] = 0
	}

	walk(0, remainingXp, maxGifts, 0, 0)

	if (!bestCounts) return null

	const totalParts: GiftPlanPart[] = []
	let totalXp = 0
	for (let i = 0; i < n; i++) {
		const count = bestCounts[i]
		if (count > 0) {
			totalParts.push({ tier: sorted[i], count })
			totalXp += sorted[i].xp * count
		}
	}

	// The cheapest combination can need fewer days than allowed.
	const schedule = buildSchedule(totalParts)
	const usedDays = schedule.at(-1)?.toDay ?? days

	const avgDailyXp = Math.round(totalXp / usedDays)
	const avgDailyFons = Math.round(bestFons / usedDays)
	const fonsPer100Xp = totalXp > 0 ? Math.round((bestFons / totalXp) * 100) : 0

	return {
		days: usedDays,
		totalXp,
		avgDailyXp,
		avgDailyFons,
		totalFons: bestFons,
		fonsPer100Xp,
		totalParts,
		schedule,
	}
}
