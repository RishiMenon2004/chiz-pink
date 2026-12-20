import type { BondGiftItem, CharacterBondGift } from "@/types/character"

export const DAILY_GIFT_LIMIT = 3

export type TierGift = {
	xp: number
	item: BondGiftItem
	fonsCost: number
}

export type DailyGiftPart = {
	tier: TierGift
	count: number
}

export type DailyMix = {
	id: string
	parts: DailyGiftPart[]
	dailyXp: number
	dailyFons: number
}

export type RouteTotals = {
	days: number
	dailyXp: number
	dailyFons: number
	totalFons: number
	fonsPer100Xp: number
	dailyParts: DailyGiftPart[]
	totalParts: DailyGiftPart[]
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

function generateCombos(
	tiers: TierGift[],
	maxGifts: number,
	exactCount: boolean
): DailyGiftPart[][] {
	const results: DailyGiftPart[][] = []
	const counts = new Array<number>(tiers.length).fill(0)

	const walk = (tierIdx: number, remaining: number) => {
		if (tierIdx === tiers.length - 1) {
			if (exactCount) {
				counts[tierIdx] = remaining
				const parts: DailyGiftPart[] = []
				for (let i = 0; i < tiers.length; i++) {
					if (counts[i] > 0) parts.push({ tier: tiers[i], count: counts[i] })
				}
				results.push(parts)
			} else {
				for (let c = 0; c <= remaining; c++) {
					counts[tierIdx] = c
					const parts: DailyGiftPart[] = []
					for (let i = 0; i < tiers.length; i++) {
						if (counts[i] > 0) parts.push({ tier: tiers[i], count: counts[i] })
					}
					if (parts.length > 0) results.push(parts)
				}
			}
			counts[tierIdx] = 0
			return
		}

		for (let c = 0; c <= remaining; c++) {
			counts[tierIdx] = c
			walk(tierIdx + 1, remaining - c)
		}
		counts[tierIdx] = 0
	}

	if (tiers.length > 0) walk(0, maxGifts)
	return results
}

export function buildParetoDailyMixes(tiers: TierGift[]): DailyMix[] {
	if (tiers.length === 0) return []

	const combos = generateCombos(tiers, DAILY_GIFT_LIMIT, true)
	const bestByXp = new Map<number, DailyMix>()

	for (const parts of combos) {
		const dailyXp = parts.reduce((sum, p) => sum + p.tier.xp * p.count, 0)
		const dailyFons = parts.reduce(
			(sum, p) => sum + p.tier.fonsCost * p.count,
			0
		)
		const id = parts.map((p) => `${p.count}x${p.tier.xp}`).join("+")
		const existing = bestByXp.get(dailyXp)
		if (!existing || dailyFons < existing.dailyFons) {
			bestByXp.set(dailyXp, { id, parts, dailyXp, dailyFons })
		}
	}

	// Keep only Pareto-optimal mixes: if a faster mix is no more expensive,
	// drop the slower dominated mix.
	const descending = [...bestByXp.values()].sort(
		(a, b) => b.dailyXp - a.dailyXp
	)
	const pareto: DailyMix[] = []
	let minFonsSoFar = Number.POSITIVE_INFINITY

	for (const mix of descending) {
		if (mix.dailyFons < minFonsSoFar) {
			pareto.push(mix)
			minFonsSoFar = mix.dailyFons
		}
	}

	return pareto.reverse()
}

export function evaluateRoute(
	mix: DailyMix,
	remainingXp: number,
	allTiers: TierGift[]
): RouteTotals {
	const fonsPer100Xp =
		mix.dailyXp > 0 ? Math.round((mix.dailyFons / mix.dailyXp) * 100) : 0

	if (remainingXp <= 0) {
		return {
			days: 0,
			dailyXp: mix.dailyXp,
			dailyFons: mix.dailyFons,
			totalFons: 0,
			fonsPer100Xp,
			dailyParts: mix.parts,
			totalParts: [],
		}
	}

	const fullDays = Math.floor(remainingXp / mix.dailyXp)
	const remainderXp = remainingXp - fullDays * mix.dailyXp

	const totalsByXp = new Map<number, DailyGiftPart>()
	for (const part of mix.parts) {
		if (fullDays > 0) {
			totalsByXp.set(part.tier.xp, {
				tier: part.tier,
				count: part.count * fullDays,
			})
		}
	}

	let totalFons = fullDays * mix.dailyFons
	let days = fullDays

	if (remainderXp > 0) {
		days += 1
		// On the final partial day, pick the cheapest combo (<= 3 gifts) from
		// tiers no higher than the route's highest tier that still covers the
		// remaining XP.
		const maxTierXp = Math.max(...mix.parts.map((p) => p.tier.xp))
		const eligibleTiers = allTiers.filter((t) => t.xp <= maxTierXp)
		const partialCombos = generateCombos(eligibleTiers, DAILY_GIFT_LIMIT, false)

		let bestPartial: DailyGiftPart[] | null = null
		let bestPartialFons = Number.POSITIVE_INFINITY

		for (const parts of partialCombos) {
			const xp = parts.reduce((sum, p) => sum + p.tier.xp * p.count, 0)
			if (xp < remainderXp) continue
			const fons = parts.reduce((sum, p) => sum + p.tier.fonsCost * p.count, 0)
			if (fons < bestPartialFons) {
				bestPartialFons = fons
				bestPartial = parts
			}
		}

		const finalParts = bestPartial ?? mix.parts
		const finalFons = bestPartial ? bestPartialFons : mix.dailyFons
		totalFons += finalFons

		for (const part of finalParts) {
			const existing = totalsByXp.get(part.tier.xp)
			if (existing) {
				existing.count += part.count
			} else {
				totalsByXp.set(part.tier.xp, { tier: part.tier, count: part.count })
			}
		}
	}

	const totalParts = [...totalsByXp.values()].sort(
		(a, b) => b.tier.xp - a.tier.xp
	)

	return {
		days,
		dailyXp: mix.dailyXp,
		dailyFons: mix.dailyFons,
		totalFons,
		fonsPer100Xp,
		dailyParts: mix.parts,
		totalParts,
	}
}

export function pickPresetIndices(mixes: DailyMix[]): {
	cheapest: number
	balanced: number
	fastest: number
} {
	if (mixes.length === 0) return { cheapest: 0, balanced: 0, fastest: 0 }
	const cheapest = 0
	const fastest = mixes.length - 1

	let balanced = Math.floor(mixes.length / 2)
	let bestDiff = Number.POSITIVE_INFINITY
	for (let i = 0; i < mixes.length; i++) {
		const diff = Math.abs(mixes[i].dailyXp - 600)
		if (diff < bestDiff) {
			bestDiff = diff
			balanced = i
		}
	}

	return { cheapest, balanced, fastest }
}
