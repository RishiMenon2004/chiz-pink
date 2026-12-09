"use client"

import { CSSProperties, useState } from "react"

import { Material } from "@/types/item"
import { Arc } from "@/types/weapon"
import { Character } from "@/types/character"
import { PullsRecord } from "@/types/pulls"

import {
	findPullItem,
	getItemDisplayName,
	isArcRateUp,
	isScarboroughPull,
} from "@/helpers"

import { RateUpPull, usePullTrackerContext, useT } from "@/contexts"

import { ArcIcon, CharacterAvatar, SectionPanel } from "@/components/layout"
import { ConfigCheckbox } from "@/components/settings"

import styles from "./rateUpSection.module.css"

const hardPity: Record<keyof PullsRecord, number> = {
	arcsBanner: 80,
	limitedBanner: 90,
	permanentBanner: 90,
}

function isCharacter(item: Arc | Material | Character): item is Character {
	return Boolean(item && "abilities" in item)
}

function isArc(item: Arc | Material | Character): item is Arc {
	return Boolean(item && "effect" in item)
}

function isNotMaterial(
	item: Arc | Material | Character
): item is Exclude<Arc | Material | Character, Material> {
	return isCharacter(item) || isArc(item)
}

function ItemImage({ item }: { item: Arc | Character }) {
	return isCharacter(item) ? (
		<CharacterAvatar
			character={item}
			height={256}
			width={256}
			className={styles.rateupItemImage}
		/>
	) : (
		<ArcIcon
			arc={item}
			width={256}
			height={256}
			className={styles.rateupItemImage}
		/>
	)
}

export function RateUpSection() {
	const { rateUpPulls, showPull } = usePullTrackerContext()
	const [onlyRateUp, setOnlyRateUp] = useState<boolean>(false)
	const t = useT()

	const bannerNames = {
		limitedBanner: t("pulls.banners.limited"),
		arcsBanner: t("pulls.banners.arc"),
		permanentBanner: t("pulls.banners.permanent"),
	}

	const hasPulls = Object.values(rateUpPulls).some((pulls) => pulls.length > 0)

	return (
		<SectionPanel
			className={styles.rateupSection}
			title={t("pulls.rateUp.title")}
			config={
				<ConfigCheckbox
					checked={onlyRateUp}
					onChange={(e) => setOnlyRateUp(e.target.checked)}
					name={t("pulls.rateUp.onlyRateUpArcs")}
				/>
			}>
			<div className={`inset-control ${styles.rateupBannerList}`}>
				{!hasPulls && (
					<p className={styles.emptyNotice}>{t("pulls.rateUp.empty")}</p>
				)}
				{(
					Object.entries(rateUpPulls) as [
						keyof PullsRecord,
						RateUpPull[],
					][]
				).map(([banner, pulls]) => {
					const displayPulls =
						banner === "arcsBanner" && onlyRateUp
							? pulls.filter(({ pull }) => isArcRateUp(pull))
							: pulls

					return (
						pulls.length > 0 && (
							<div key={banner} className={styles.rateupBanner}>
								<div className={styles.rateupBannerNameRow}>
									<div className={styles.rateupBannerName}>
										{bannerNames[banner]}
									</div>
								</div>
								<hr />
								<div className={styles.rateupList} key={banner}>
									{displayPulls.map(
										({ pull, pity, themeColor }) => {
											const isScarborough =
												isScarboroughPull(pull)
											const item = findPullItem(
												pull.rewardId,
												isScarborough
													? pull.rewardType
													: "arc"
											)
											const bannerColor = themeColor
											return (
												isNotMaterial(item) && (
													<button
														type="button"
														className={`epic ${styles.rateupItem}`}
														key={pull.uid}
														aria-label={t("pulls.rateUp.showPull", {
															name: getItemDisplayName(item, t),
															pity,
														})}
														onClick={() => showPull(banner, pull.uid)}
														style={
															{
																"--mix-percent": `${((pity - 0) / hardPity[banner]) * 100}%`,
																"--theme-color":
																	bannerColor,
															} as CSSProperties
														}>
														<ItemImage item={item} />
														<span
															className={
																styles.rateupPity
															}>
															{pity}
														</span>
													</button>
												)
											)
										}
									)}
								</div>
							</div>
						)
					)
				})}
			</div>
		</SectionPanel>
	)
}
