"use client"

import { CSSProperties, useMemo, useState } from "react"
import Image from "next/image"

import type { BondGiftItem, CharacterBondData } from "@/types/character"

import { DEFAULT_BOND_LEVEL_THRESHOLDS } from "@/data/characters/bondGifts"
import { getItemRarityStyle } from "@/data/items/item"

import { useCharacterBondsStore } from "@/hooks/useCharacterBondsStore"

import { formatLocale } from "@/helpers/locale"

import { useLocale, useT } from "@/contexts"

import { QuantityInput } from "@/components/layout/QuantityInput"
import { SectionPanel } from "@/components/layout/SectionPanel"

import {
	buildParetoDailyMixes,
	evaluateRoute,
	getCheapestGiftByTier,
	pickPresetIndices,
} from "./bondRoutes"

import inventoryStyles from "@/components/inventory/MaterialBox/inventoryMaterial.module.css"
import styles from "../profile.module.css"

const SUMMARY_TIERS = [400, 200, 100] as const

type GiftEntry = {
	item: BondGiftItem
	xp: number
	exclusive?: boolean
}

export function ProfileBonds({
	characterId,
	bond,
	giftItems,
	universalGifts,
}: {
	characterId: string
	bond: CharacterBondData
	giftItems: Record<string, BondGiftItem>
	universalGifts: BondGiftItem[]
}) {
	const t = useT()
	const locale = useLocale()
	const numFormat = useMemo(
		() => new Intl.NumberFormat(formatLocale(locale, "en-US")),
		[locale]
	)

	const { bonds, actions } = useCharacterBondsStore()
	const levelThresholds = bond.levelThresholds ?? DEFAULT_BOND_LEVEL_THRESHOLDS
	const maxLevel = levelThresholds.length

	const cumulativeAt = (level: number) =>
		level <= 0 ? 0 : (levelThresholds[Math.min(level, maxLevel) - 1] ?? 0)

	const stepXpFor = (level: number) => {
		if (level >= maxLevel) return 0
		return Math.max(0, cumulativeAt(level + 1) - cumulativeAt(level))
	}

	const saved = bonds[characterId]
	const currentLevel = Math.min(maxLevel, Math.max(0, saved?.level ?? 1))
	const currentStepMax = stepXpFor(currentLevel)
	const currentXp =
		currentLevel >= maxLevel
			? 0
			: Math.min(Math.max(0, currentStepMax - 1), Math.max(0, saved?.xp ?? 0))

	const [targetLevelState, setTargetLevelState] = useState(maxLevel)
	const [xpDraft, setXpDraft] = useState<string | null>(null)
	const targetLevel = Math.min(
		maxLevel,
		Math.max(Math.min(maxLevel, Math.max(1, currentLevel)), targetLevelState)
	)

	const cheapestByTier = useMemo(
		() => getCheapestGiftByTier(bond.gifts, giftItems),
		[bond.gifts, giftItems]
	)
	const dailyMixes = useMemo(
		() => buildParetoDailyMixes(cheapestByTier),
		[cheapestByTier]
	)
	const presetIndices = useMemo(
		() => pickPresetIndices(dailyMixes),
		[dailyMixes]
	)
	const [selectedMixIndexState, setSelectedMixIndexState] = useState<
		number | null
	>(null)
	const selectedMixIndex = Math.min(
		Math.max(0, selectedMixIndexState ?? presetIndices.balanced),
		Math.max(0, dailyMixes.length - 1)
	)

	const currentTotalXp = cumulativeAt(currentLevel) + currentXp
	const targetTotalXp = cumulativeAt(targetLevel)
	const remainingXp = Math.max(0, targetTotalXp - currentTotalXp)

	const setCurrentLevel = (nextLevel: number) => {
		const clamped = Math.min(maxLevel, Math.max(0, nextLevel))
		const nextStepMax = stepXpFor(clamped)
		const nextXp =
			clamped >= maxLevel ? 0 : Math.min(currentXp, Math.max(0, nextStepMax - 1))
		actions.setProgress(characterId, { level: clamped, xp: nextXp })
		if (targetLevelState < clamped) setTargetLevelState(clamped)
	}

	const setCurrentXp = (nextXp: number) => {
		if (currentLevel >= maxLevel) return
		const clamped = Math.min(
			Math.max(0, currentStepMax - 1),
			Math.max(0, Number.isFinite(nextXp) ? Math.floor(nextXp) : 0)
		)
		actions.setProgress(characterId, { level: currentLevel, xp: clamped })
	}

	// Group preferred gifts by XP value (descending), cheapest Fons first within each tier.
	const giftGroups = useMemo(() => {
		const groups = new Map<number, GiftEntry[]>()
		for (const entry of bond.gifts) {
			const item = giftItems[entry.giftId]
			if (!item) continue
			const list = groups.get(entry.xp) ?? []
			list.push({ item, xp: entry.xp, exclusive: entry.exclusive })
			groups.set(entry.xp, list)
		}
		for (const list of groups.values()) {
			list.sort(
				(a, b) =>
					(a.item.fonsCost ?? Number.POSITIVE_INFINITY) -
						(b.item.fonsCost ?? Number.POSITIVE_INFINITY) ||
					a.item.name.localeCompare(b.item.name)
			)
		}
		return [...groups.entries()].sort(([a], [b]) => b - a)
	}, [bond.gifts, giftItems])

	const routeEvaluations = useMemo(
		() =>
			dailyMixes.map((mix) => evaluateRoute(mix, remainingXp, cheapestByTier)),
		[dailyMixes, remainingXp, cheapestByTier]
	)

	const presetCards = useMemo(() => {
		if (dailyMixes.length === 0) return []
		const candidates = [
			{
				key: "cheapest",
				label: t("profile.bonds.routeCheapest"),
				index: presetIndices.cheapest,
			},
			{
				key: "balanced",
				label: t("profile.bonds.routeBalanced"),
				index: presetIndices.balanced,
			},
			{
				key: "fastest",
				label: t("profile.bonds.routeFastest"),
				index: presetIndices.fastest,
			},
		]
		const seen = new Set<number>()
		return candidates.filter((c) => {
			if (seen.has(c.index)) return false
			seen.add(c.index)
			return true
		})
	}, [dailyMixes.length, presetIndices, t])

	const selectedRoute = routeEvaluations[selectedMixIndex]

	const activePresetLabel = presetCards.find(
		(c) => c.index === selectedMixIndex
	)?.label

	const formatMonths = (days: number) =>
		days >= 30 ? (days / 30).toFixed(1) : null

	return (
		<>
			<SectionPanel
				as="section"
				title={t("profile.bonds.plannerTitle")}
				action={
					<span className={styles.levelReadout}>
						{t("profile.bonds.levelLabel", { level: currentLevel })}{" "}
						<span
							className={styles.levelArrow}
							role="img"
							aria-label={t("profile.materials.to")}
						/>
						<strong>
							{t("profile.bonds.levelLabel", { level: targetLevel })}
						</strong>
					</span>
				}>
				<div className={`inset-control ${styles.panelBody} ${styles.bondBody}`}>
					<div className={styles.bondControls}>
						<label className={styles.bondField}>
							<span className={styles.bondFieldLabel}>
								{t("profile.bonds.currentLevel")}
							</span>
							<select
								className={`inset-control ${styles.bondSelect}`}
								value={currentLevel}
								onChange={(e) => {
									setXpDraft(null)
									setCurrentLevel(Number(e.currentTarget.value))
								}}>
								{Array.from({ length: maxLevel + 1 }, (_, level) => (
									<option key={level} value={level}>
										{t("profile.bonds.levelLabel", { level })}
									</option>
								))}
							</select>
						</label>

						<div className={styles.bondField}>
							<span className={styles.bondFieldLabel}>
								{t("profile.bonds.currentXp")}
							</span>
							<div
								className={styles.bondXpInputWrap}
								data-disabled={currentLevel >= maxLevel}>
								<span className={styles.bondStepper}>
									<QuantityInput
										name={t("profile.bonds.currentXp")}
										styles={inventoryStyles}
										value={
											currentLevel >= maxLevel ? 0 : (xpDraft ?? currentXp)
										}
										onChange={(e) => {
											if (currentLevel >= maxLevel) return
											const digits = e.currentTarget.value.replace(/\D/g, "")
											setXpDraft(digits)
											if (digits !== "") setCurrentXp(Number(digits))
										}}
										onFocus={(e) => e.currentTarget.select()}
										onBlur={() => setXpDraft(null)}
										onKeyDown={(e) => {
											if (currentLevel >= maxLevel) return
											if (e.key === "ArrowUp") {
												e.preventDefault()
												setXpDraft(null)
												setCurrentXp(currentXp + 50)
											} else if (e.key === "ArrowDown") {
												e.preventDefault()
												setXpDraft(null)
												setCurrentXp(currentXp - 50)
											}
										}}
										onIncrement={() => {
											if (currentLevel >= maxLevel) return
											setXpDraft(null)
											setCurrentXp(currentXp + 50)
										}}
										onDecrement={() => {
											if (currentLevel >= maxLevel) return
											setXpDraft(null)
											setCurrentXp(currentXp - 50)
										}}
									/>
								</span>
								<span className={styles.bondXpCap}>
									/ {numFormat.format(currentStepMax)}
								</span>
							</div>
						</div>

						<label className={styles.bondField}>
							<span className={styles.bondFieldLabel}>
								{t("profile.bonds.targetLevel")}
							</span>
							<select
								className={`inset-control ${styles.bondSelect}`}
								value={targetLevel}
								onChange={(e) =>
									setTargetLevelState(Number(e.currentTarget.value))
								}>
								{Array.from({ length: maxLevel }, (_, i) => i + 1).map(
									(level) => (
										<option
											key={level}
											value={level}
											disabled={level < currentLevel}>
											{t("profile.bonds.levelLabel", { level })}
										</option>
									)
								)}
							</select>
						</label>
					</div>

					<div className={styles.bondSummary} aria-live="polite">
						<div className={styles.bondRemaining}>
							<span className={styles.bondRemainingValue}>
								{numFormat.format(remainingXp)}
							</span>
							<span className={styles.bondRemainingLabel}>
								{remainingXp > 0
									? t("profile.bonds.xpNeeded", { level: targetLevel })
									: t("profile.bonds.targetReached")}
							</span>
						</div>

						<div className={styles.bondTierCounts}>
							{SUMMARY_TIERS.map((tierXp) => {
								const count =
									remainingXp > 0 ? Math.ceil(remainingXp / tierXp) : 0
								return (
									<div key={tierXp} className={styles.bondTierCard}>
										<span className={styles.bondTierXp}>
											+{numFormat.format(tierXp)} XP
										</span>
										<strong className={styles.bondTierCount}>
											×{numFormat.format(count)}
										</strong>
									</div>
								)
							})}
						</div>
					</div>

					<div className={styles.bondMilestones}>
						<h3 className={styles.bondSubheading}>
							{t("profile.bonds.milestonesTitle")}
						</h3>
						<p className={styles.bondHint}>
							{t("profile.bonds.milestonesHint")}
						</p>
						<div className={styles.bondTableWrap}>
							<table className={styles.bondTable}>
								<thead>
									<tr>
										<th>{t("profile.bonds.colLevel")}</th>
										<th>{t("profile.bonds.colStepXp")}</th>
										<th>{t("profile.bonds.colTotalXp")}</th>
										<th>{t("profile.bonds.colRemaining")}</th>
									</tr>
								</thead>
								<tbody>
									{levelThresholds.map((totalXp, index) => {
										const level = index + 1
										const prevTotal = index === 0 ? 0 : levelThresholds[index - 1]
										const stepXp = totalXp - prevTotal
										const left = Math.max(0, totalXp - currentTotalXp)
										const isReached = currentTotalXp >= totalXp
										const isTarget = level === targetLevel
										const isSelectable = level >= currentLevel

										return (
											<tr
												key={level}
												data-reached={isReached}
												data-target={isTarget}
												data-selectable={isSelectable}
												onClick={() => {
													if (isSelectable) setTargetLevelState(level)
												}}>
												<td>
													<strong>
														{t("profile.bonds.levelLabel", { level })}
													</strong>
												</td>
												<td>+{numFormat.format(stepXp)}</td>
												<td>{numFormat.format(totalXp)}</td>
												<td>
													{isReached
														? t("profile.bonds.reached")
														: numFormat.format(left)}
												</td>
											</tr>
										)
									})}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</SectionPanel>

			{selectedRoute && (
				<SectionPanel
					as="section"
					title={t("profile.bonds.routesTitle")}
					action={
						<span className={styles.levelReadout}>
							<strong>
								{activePresetLabel ??
									t("profile.bonds.routeXpPerDay", {
										xp: numFormat.format(selectedRoute.dailyXp),
									})}
							</strong>
						</span>
					}>
					<div className={`inset-control ${styles.panelBody} ${styles.bondBody}`}>
						{dailyMixes.length > 1 && (
							<div className={`${styles.levelSlider} ${styles.bondRouteSlider}`}>
								<div className={styles.bondRouteSliderEnds}>
									<button
										type="button"
										className={styles.bondRouteEndBtn}
										data-active={selectedMixIndex === presetIndices.cheapest}
										onClick={() =>
											setSelectedMixIndexState(presetIndices.cheapest)
										}>
										{t("profile.bonds.routeCheapest")}
									</button>
									<span className={styles.bondRouteXpRate}>
										{t("profile.bonds.routeXpPerDay", {
											xp: numFormat.format(selectedRoute.dailyXp),
										})}
									</span>
									<button
										type="button"
										className={styles.bondRouteEndBtn}
										data-active={selectedMixIndex === presetIndices.fastest}
										onClick={() =>
											setSelectedMixIndexState(presetIndices.fastest)
										}>
										{t("profile.bonds.routeFastest")}
									</button>
								</div>
								<div
									className={styles.levelTrack}
									style={
										{
											"--percentage": `${(selectedMixIndex / (dailyMixes.length - 1)) * 100}%`,
										} as CSSProperties
									}>
									<input
										type="range"
										min={0}
										max={dailyMixes.length - 1}
										step={1}
										value={selectedMixIndex}
										aria-label={t("profile.bonds.routeSliderLabel")}
										aria-valuetext={t("profile.bonds.routeXpPerDay", {
											xp: numFormat.format(selectedRoute.dailyXp),
										})}
										onChange={(e) =>
											setSelectedMixIndexState(Number(e.currentTarget.value))
										}
									/>
								</div>
								<div className={styles.levelNotches} aria-hidden>
									{dailyMixes.map((mix, mixIndex) => (
										<span
											key={mix.id}
											data-reached={mixIndex <= selectedMixIndex}
											onClick={() => setSelectedMixIndexState(mixIndex)}>
											+{numFormat.format(mix.dailyXp)}
										</span>
									))}
								</div>
							</div>
						)}

						<div className={styles.bondRouteHeadline} aria-live="polite">
							<div className={styles.bondRoutePrimary}>
								<div className={styles.bondRouteMetric}>
									<span className={styles.bondRemainingValue}>
										{t("profile.bonds.routeDays", {
											count: selectedRoute.days,
										})}
									</span>
									<span className={styles.bondRemainingLabel}>
										{formatMonths(selectedRoute.days)
											? `${t("profile.bonds.routeMonths", {
													months: formatMonths(selectedRoute.days)!,
												})} · ${t("profile.bonds.routeXpPerDay", {
													xp: numFormat.format(selectedRoute.dailyXp),
												})}`
											: t("profile.bonds.routeXpPerDay", {
													xp: numFormat.format(selectedRoute.dailyXp),
												})}
									</span>
								</div>

								<div className={styles.bondRouteMetric}>
									<span className={styles.bondRouteFonsValue}>
										<Image
											src="/materials/currency_fons.webp"
											alt={t("profile.bonds.fons")}
											width={24}
											height={24}
											className={styles.bondFonsIcon}
										/>
										<span>{numFormat.format(selectedRoute.totalFons)}</span>
									</span>
									<span className={styles.bondRemainingLabel}>
										{t("profile.bonds.routeFonsPerDay", {
											fons: numFormat.format(selectedRoute.dailyFons),
										})}{" "}
										·{" "}
										{t("profile.bonds.routeFonsPer100Xp", {
											fons: numFormat.format(selectedRoute.fonsPer100Xp),
										})}
									</span>
								</div>
							</div>
						</div>

						{selectedRoute.totalParts.length > 0 && (
							<ul className={styles.materialList}>
								{selectedRoute.totalParts.map((totalPart) => {
									const dailyCount =
										selectedRoute.dailyParts.find(
											(dp) => dp.tier.xp === totalPart.tier.xp
										)?.count ?? 0
									return (
										<li
											key={totalPart.tier.item.id}
											className={`${styles.material} ${getItemRarityStyle(totalPart.tier.item)}`}>
											<span className={styles.materialFrame}>
												{totalPart.tier.item.iconSrc && (
													<Image
														src={totalPart.tier.item.iconSrc}
														alt={totalPart.tier.item.name}
														width={96}
														height={96}
														className={styles.materialIcon}
													/>
												)}
											</span>
											<span className={styles.bondGiftInfo}>
												<span className={styles.materialName}>
													{totalPart.tier.item.name}
												</span>
												<span className={styles.bondRouteComboMeta}>
													{dailyCount > 0
														? t("profile.bonds.routePerDay", {
																count: dailyCount,
															})
														: t("profile.bonds.routeFinalDay")}{" "}
													· +{numFormat.format(totalPart.tier.xp)} XP
												</span>
											</span>
											<span className={styles.bondGiftMeta}>
												<span className={styles.materialAmount}>
													×{numFormat.format(totalPart.count)}
												</span>
												<span className={styles.bondFonsTotal}>
													<Image
														src="/materials/currency_fons.webp"
														alt={t("profile.bonds.fons")}
														width={18}
														height={18}
														className={styles.bondFonsIcon}
													/>
													<span>
														{numFormat.format(
															totalPart.tier.fonsCost * totalPart.count
														)}
													</span>
												</span>
											</span>
										</li>
									)
								})}
							</ul>
						)}
					</div>
				</SectionPanel>
			)}

			<SectionPanel as="section" title={t("profile.bonds.giftsTitle")}>
				<div className={`inset-control ${styles.panelBody} ${styles.bondBody}`}>
					{giftGroups.map(([xp, entries]) => {
						const needed = remainingXp > 0 ? Math.ceil(remainingXp / xp) : 0
						return (
							<div key={xp} className={styles.bondGiftGroup}>
								<header className={styles.bondGiftGroupHeader}>
									<span className={styles.abilityKind}>
										+{numFormat.format(xp)} XP
									</span>
									{needed > 0 && (
										<span className={styles.bondGiftNeeded}>
											{t("profile.bonds.giftsNeeded", {
												count: numFormat.format(needed),
											})}
										</span>
									)}
								</header>
								<ul className={styles.materialList}>
									{entries.map(({ item, exclusive }) => (
										<li
											key={item.id}
											className={`${styles.material} ${getItemRarityStyle(item)}`}>
											<span className={styles.materialFrame}>
												{item.iconSrc && (
													<Image
														src={item.iconSrc}
														alt={item.name}
														width={96}
														height={96}
														className={styles.materialIcon}
													/>
												)}
											</span>
											<span className={styles.bondGiftInfo}>
												<span className={styles.materialName}>
													{item.name}
													{exclusive && (
														<span className={styles.bondExclusiveTag}>
															{t("profile.bonds.exclusive")}
														</span>
													)}
												</span>
												{item.fonsCost !== undefined && (
													<span className={styles.bondFonsCost}>
														<Image
															src="/materials/currency_fons.webp"
															alt={t("profile.bonds.fons")}
															width={20}
															height={20}
															className={styles.bondFonsIcon}
														/>
														<span>{numFormat.format(item.fonsCost)}</span>
													</span>
												)}
											</span>
											{item.fonsCost !== undefined && needed > 0 && (
												<span className={styles.bondGiftTotal}>
													<span className={styles.bondFonsTotal}>
														<Image
															src="/materials/currency_fons.webp"
															alt={t("profile.bonds.fons")}
															width={18}
															height={18}
															className={styles.bondFonsIcon}
														/>
														<span>
															{numFormat.format(item.fonsCost * needed)}
														</span>
													</span>
													<span className={styles.bondFonsTotalLabel}>
														{t("profile.bonds.fonsForTarget", {
															level: targetLevel,
														})}
													</span>
												</span>
											)}
										</li>
									))}
								</ul>
							</div>
						)
					})}

					{universalGifts.length > 0 && (
						<div className={styles.bondGiftGroup}>
							<header className={styles.bondGiftGroupHeader}>
								<span className={styles.bondUniversalLabel}>
									{t("profile.bonds.universalGifts")}
								</span>
							</header>
							<ul className={styles.materialList}>
								{universalGifts.map((item) => {
									const needed =
										remainingXp > 0
											? Math.ceil(remainingXp / item.defaultXp)
											: 0
									return (
										<li
											key={item.id}
											className={`${styles.material} ${getItemRarityStyle(item)}`}>
											<span className={styles.materialFrame}>
												{item.iconSrc && (
													<Image
														src={item.iconSrc}
														alt={item.name}
														width={96}
														height={96}
														className={styles.materialIcon}
													/>
												)}
											</span>
											<span className={styles.materialName}>{item.name}</span>
											<span className={styles.bondGiftMeta}>
												<span className={styles.materialAmount}>
													+{numFormat.format(item.defaultXp)}
												</span>
												{needed > 0 && (
													<span className={styles.bondFonsTotal}>
														×{numFormat.format(needed)}
													</span>
												)}
											</span>
										</li>
									)
								})}
							</ul>
						</div>
					)}
				</div>
			</SectionPanel>
		</>
	)
}
