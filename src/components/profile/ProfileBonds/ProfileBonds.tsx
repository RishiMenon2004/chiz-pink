"use client"

import { CSSProperties, useMemo, useState } from "react"
import Image from "next/image"

import type { BondGiftItem, BondRewardItem, CharacterBondData } from "@/types/character"

import { DEFAULT_BOND_LEVEL_THRESHOLDS } from "@/data/characters/bondGifts"
import { getItemRarityStyle } from "@/data/items/item"

import { useCharacterBondsStore } from "@/hooks/useCharacterBondsStore"

import { formatLocale } from "@/helpers/locale"

import { useLocale, useT } from "@/contexts"

import { QuantityInput } from "@/components/layout/QuantityInput"
import { SectionPanel } from "@/components/layout/SectionPanel"

import {
	getCheapestGiftByTier,
	getDayRange,
	solveRouteForDays,
} from "./bondRoutes"

import inventoryStyles from "@/components/inventory/MaterialBox/inventoryMaterial.module.css"
import styles from "../profile.module.css"

// Bond XP keeps adding up past the last level, so only the input is capped.
const MAX_OVERCAP_XP = 999_999

type GiftEntry = {
	item: BondGiftItem
	xp: number
	exclusive?: boolean
}

export function ProfileBonds({
	characterId,
	bond,
	giftItems,
	rewardItems,
	universalGifts,
}: {
	characterId: string
	bond: CharacterBondData
	giftItems: Record<string, BondGiftItem>
	rewardItems: Record<string, BondRewardItem>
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

	const maxXpFor = (level: number) =>
		level >= maxLevel ? MAX_OVERCAP_XP : Math.max(0, stepXpFor(level) - 1)

	const saved = bonds[characterId]
	const currentLevel = Math.min(maxLevel, Math.max(0, saved?.level ?? 0))
	const currentStepMax = stepXpFor(currentLevel)
	const currentXp = Math.min(
		maxXpFor(currentLevel),
		Math.max(0, saved?.xp ?? 0)
	)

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
	const [selectedDaysState, setSelectedDaysState] = useState<number | null>(
		null
	)

	const currentTotalXp = cumulativeAt(currentLevel) + currentXp
	const targetTotalXp = cumulativeAt(targetLevel)
	const remainingXp = Math.max(0, targetTotalXp - currentTotalXp)

	const dayRange = useMemo(
		() => getDayRange(remainingXp, cheapestByTier),
		[remainingXp, cheapestByTier]
	)
	const selectedDays =
		dayRange.maxDays > 0
			? Math.min(
					dayRange.maxDays,
					Math.max(
						dayRange.minDays,
						selectedDaysState ?? dayRange.balancedDays
					)
				)
			: 0

	const setCurrentLevel = (nextLevel: number) => {
		const clamped = Math.min(maxLevel, Math.max(0, nextLevel))
		// Overcapped XP means nothing at another level, and vice versa.
		const crossesMax = clamped >= maxLevel !== currentLevel >= maxLevel
		const nextXp = crossesMax ? 0 : Math.min(currentXp, maxXpFor(clamped))
		actions.setProgress(characterId, { level: clamped, xp: nextXp })
		if (targetLevelState < clamped) setTargetLevelState(clamped)
	}

	const setCurrentXp = (nextXp: number) => {
		const clamped = Math.min(
			maxXpFor(currentLevel),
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

	const selectedRoute = useMemo(
		() => solveRouteForDays(selectedDays, remainingXp, cheapestByTier),
		[selectedDays, remainingXp, cheapestByTier]
	)

	const dayNotches = useMemo(() => {
		const { minDays, maxDays } = dayRange
		const span = maxDays - minDays
		if (span <= 0) return []
		const steps = Math.min(span, 6)
		const values: number[] = []
		for (let i = 0; i <= steps; i++) {
			const day = Math.round(minDays + (span * i) / steps)
			if (values[values.length - 1] !== day) values.push(day)
		}
		return values
	}, [dayRange])

	const activePresetLabel =
		dayRange.maxDays === 0
			? undefined
			: selectedDays === dayRange.minDays
				? t("profile.bonds.routeFastest")
				: selectedDays === dayRange.maxDays
					? t("profile.bonds.routeCheapest")
					: selectedDays === dayRange.balancedDays
						? t("profile.bonds.routeBalanced")
						: undefined

	const formatMonths = (days: number) =>
		days >= 30 ? (days / 30).toFixed(1) : null

	const milestoneRewards = bond.milestoneRewards ?? []
	const reachedMilestonesCount = milestoneRewards.filter(
		(m) => currentLevel >= m.level
	).length

	return (
		<>
			<SectionPanel
				as="section"
				title={t("profile.bonds.plannerTitle")}>
				<div className={styles.bondOverview}>
					<div className={styles.bondField}>
						<span className={styles.bondFieldLabel} aria-hidden>
							{t("profile.bonds.currentLevel")}
						</span>
						<select
							aria-label={t("profile.bonds.currentLevel")}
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
					</div>

					<div className={styles.bondField}>
						<span className={styles.bondFieldLabel}>
							{t("profile.bonds.currentXp")}
							{currentLevel < maxLevel && (
								<span className={styles.bondXpCap}>
									{" / "}
									{numFormat.format(currentStepMax)}
								</span>
							)}
						</span>
						<span className={styles.bondStepper}>
							<QuantityInput
								name={t("profile.bonds.currentXp")}
								styles={inventoryStyles}
								value={xpDraft ?? currentXp}
								onChange={(e) => {
									const digits = e.currentTarget.value.replace(/\D/g, "")
									setXpDraft(digits)
									if (digits !== "") setCurrentXp(Number(digits))
								}}
								onFocus={(e) => e.currentTarget.select()}
								onBlur={() => setXpDraft(null)}
								onKeyDown={(e) => {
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
									setXpDraft(null)
									setCurrentXp(currentXp + 50)
								}}
								onDecrement={() => {
									setXpDraft(null)
									setCurrentXp(currentXp - 50)
								}}
							/>
						</span>
					</div>

					<span
						className={`${styles.levelArrow} ${styles.bondControlsArrow}`}
						role="img"
						aria-label={t("profile.materials.to")}
					/>

					<div className={styles.bondField}>
						<span className={styles.bondFieldLabel} aria-hidden>
							{t("profile.bonds.targetLevel")}
						</span>
						<select
							aria-label={t("profile.bonds.targetLevel")}
							className={`inset-control ${styles.bondSelect} ${styles.bondSelectTarget}`}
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
					</div>

					<div className={styles.bondField} aria-live="polite">
						<span className={styles.bondFieldLabel}>
							{remainingXp > 0
								? t("profile.bonds.xpNeeded")
								: t("profile.bonds.targetReached")}
						</span>
						<strong className={styles.bondResult}>
							{numFormat.format(remainingXp)}
						</strong>
					</div>
				</div>

				{selectedRoute && (
					<div
						className={`inset-control ${styles.panelBody} ${styles.bondBody} ${styles.bondRoutes}`}>
						<div className={styles.bondRoutesHeader}>
							<h3 className={styles.bondSubheading}>
								{t("profile.bonds.routesTitle")}
							</h3>
							<span className={styles.bondRoutePreset}>
								{activePresetLabel ??
									t("profile.bonds.routeDays", {
										count: selectedRoute.days,
									})}
							</span>
						</div>

						{dayRange.maxDays > dayRange.minDays && (
							<div className={`${styles.levelSlider} ${styles.bondRouteSlider}`}>
								<div className={styles.bondRouteSliderEnds}>
									<button
										type="button"
										className={styles.bondRouteEndBtn}
										data-active={selectedDays === dayRange.minDays}
										onClick={() => setSelectedDaysState(dayRange.minDays)}>
										{t("profile.bonds.routeFastest")}
									</button>
									<span className={styles.bondRouteXpRate}>
										{t("profile.bonds.routeDays", {
											count: selectedDays,
										})}
									</span>
									<button
										type="button"
										className={styles.bondRouteEndBtn}
										data-active={selectedDays === dayRange.maxDays}
										onClick={() => setSelectedDaysState(dayRange.maxDays)}>
										{t("profile.bonds.routeCheapest")}
									</button>
								</div>
								<div
									className={styles.levelTrack}
									style={
										{
											"--percentage": `${((selectedDays - dayRange.minDays) / (dayRange.maxDays - dayRange.minDays)) * 100}%`,
										} as CSSProperties
									}>
									<input
										type="range"
										min={dayRange.minDays}
										max={dayRange.maxDays}
										step={1}
										value={selectedDays}
										aria-label={t("profile.bonds.routeSliderLabel")}
										aria-valuetext={t("profile.bonds.routeDays", {
											count: selectedDays,
										})}
										onChange={(e) =>
											setSelectedDaysState(Number(e.currentTarget.value))
										}
									/>
								</div>
								<div className={styles.levelNotches} aria-hidden>
									{dayNotches.map((day) => (
										<span
											key={day}
											data-reached={day <= selectedDays}
											onClick={() => setSelectedDaysState(day)}>
											{t("profile.bonds.routeDayShort", { count: day })}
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
													xp: numFormat.format(selectedRoute.avgDailyXp),
												})}`
											: t("profile.bonds.routeXpPerDay", {
													xp: numFormat.format(selectedRoute.avgDailyXp),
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
											fons: numFormat.format(selectedRoute.avgDailyFons),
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
								{selectedRoute.totalParts.map((totalPart) => (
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
												+{numFormat.format(totalPart.tier.xp)} XP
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
								))}
							</ul>
						)}

						{selectedRoute.schedule.length > 0 && (
							<div className={styles.bondSchedule}>
								<h3 className={styles.bondSubheading}>
									{t("profile.bonds.scheduleTitle")}
								</h3>
								<ol className={styles.bondRewardList}>
									{selectedRoute.schedule.map((block) => (
										<li
											key={block.fromDay}
											className={styles.bondRewardRow}>
											<span className={styles.bondScheduleDay}>
												<span className={styles.bondRewardLevel}>
													{block.fromDay === block.toDay
														? t("profile.bonds.scheduleDay", {
																day: block.fromDay,
															})
														: t("profile.bonds.scheduleDayRange", {
																from: block.fromDay,
																to: block.toDay,
															})}
												</span>
												<span className={styles.bondRouteComboMeta}>
													{t("profile.bonds.routeXpPerDay", {
														xp: numFormat.format(block.dailyXp),
													})}
												</span>
											</span>
											<ul className={styles.bondRewardItems}>
												{block.parts.map(({ tier, count }) => (
													<li
														key={tier.item.id}
														className={`${styles.bondRewardChip} ${getItemRarityStyle(tier.item)}`}>
														<span className={styles.materialFrame}>
															{tier.item.iconSrc && (
																<Image
																	src={tier.item.iconSrc}
																	alt=""
																	width={96}
																	height={96}
																	className={styles.materialIcon}
																/>
															)}
														</span>
														<span className={styles.bondRewardMeta}>
															<span className={styles.bondRewardName}>
																{tier.item.name}
															</span>
															<span className={styles.materialAmount}>
																×{numFormat.format(count)}
															</span>
														</span>
													</li>
												))}
											</ul>
											<span className={styles.bondFonsTotal}>
												<Image
													src="/materials/currency_fons.webp"
													alt={t("profile.bonds.fons")}
													width={18}
													height={18}
													className={styles.bondFonsIcon}
												/>
												<span>
													{t("profile.bonds.routeFonsPerDay", {
														fons: numFormat.format(block.dailyFons),
													})}
												</span>
											</span>
										</li>
									))}
								</ol>
							</div>
						)}
					</div>
				)}
			</SectionPanel>

			{milestoneRewards.length > 0 && (
				<SectionPanel
					as="section"
					title={t("profile.bonds.milestoneRewardsTitle")}
					action={
						<span className={styles.levelReadout}>
							<strong>
								{t("profile.bonds.milestoneRewardsProgress", {
									reached: reachedMilestonesCount,
									total: milestoneRewards.length,
								})}
							</strong>
						</span>
					}>
					<div className={`inset-control ${styles.panelBody} ${styles.bondBody}`}>
						<ol className={styles.bondRewardList}>
							{milestoneRewards.map((milestone) => {
								const isReached = currentLevel >= milestone.level
								const isTarget = milestone.level === targetLevel
								const isSelectable = milestone.level >= currentLevel
								return (
									<li
										key={milestone.level}
										className={styles.bondRewardRow}
										data-reached={isReached}
										data-target={isTarget}
										data-selectable={isSelectable}
										onClick={() => {
											if (isSelectable) setTargetLevelState(milestone.level)
										}}>
										<span className={styles.bondRewardLevel}>
											{t("profile.bonds.levelLabel", {
												level: milestone.level,
											})}
										</span>
										<ul className={styles.bondRewardItems}>
											{milestone.rewards.map((entry) => {
												const item = rewardItems[entry.itemId]
												if (!item) return null
												return (
													<li
														key={`${milestone.level}-${entry.itemId}`}
														className={`${styles.bondRewardChip} ${getItemRarityStyle(item)}`}>
														<span className={styles.materialFrame}>
															{item.iconSrc ? (
																<Image
																	src={item.iconSrc}
																	alt={item.name}
																	width={96}
																	height={96}
																	className={styles.materialIcon}
																/>
															) : (
																<span className={styles.bondRewardNoIcon} aria-hidden>
																	?
																</span>
															)}
														</span>
														<span className={styles.bondRewardMeta}>
															<span className={styles.bondRewardName}>
																{item.name}
															</span>
															{entry.count > 1 && (
																<span className={styles.bondRewardCount}>
																	×{numFormat.format(entry.count)}
																</span>
															)}
														</span>
													</li>
												)
											})}
										</ul>
									</li>
								)
							})}
						</ol>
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
