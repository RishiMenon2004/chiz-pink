"use client"

import { CSSProperties, useState } from "react"

import type { Arc } from "@/types/weapon"

import { parseDescription } from "@/helpers/parseDescription"

import { useT } from "@/contexts"

import { SectionPanel } from "@/components/layout/SectionPanel"

import styles from "../profile.module.css"

export function ArcEffect({ effect }: { effect: Arc["effect"] }) {
	const tiers = Object.keys(effect.values)
		.map(Number)
		.toSorted((a, b) => a - b)
	const [tier, setTier] = useState(tiers[0] ?? 1)
	const t = useT()

	return (
		<SectionPanel
			as="section"
			title={t("profile.arc.effect")}
			action={
				tiers.length > 1 && (
					<div
						className={styles.tierSelector}
						role="group"
						aria-label={t("profile.arc.tierGroup")}>
						<span className={styles.tierLabel}>{t("profile.arc.tier")}</span>
						<div className={styles.tierTrack}>
							<div
								className={styles.tierConnector}
								style={
									{
										"--percentage": `${(tiers.indexOf(tier) / (tiers.length - 1)) * 100}%`,
									} as CSSProperties
								}
							/>
							{tiers.map((value) => (
								<button
									key={value}
									type="button"
									aria-pressed={value === tier}
									data-reached={value <= tier}
									className={styles.tierNode}
									onClick={() => setTier(value)}>
									{value}
								</button>
							))}
						</div>
					</div>
				)
			}>
			<div className={`inset-control ${styles.panelBody}`}>
				<article className={styles.ability}>
					<header className={styles.abilityHeader}>
						<span className={styles.abilityKind}>{t("profile.arc.tierN", { tier })}</span>
						<h3 className={styles.abilityName}>{effect.name}</h3>
					</header>
					<p className={styles.descriptionText}>
						{parseDescription(effect.description, tier, effect.values)}
					</p>
				</article>
			</div>
		</SectionPanel>
	)
}
