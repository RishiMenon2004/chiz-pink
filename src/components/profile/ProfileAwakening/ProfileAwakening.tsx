import Image from "next/image"

import type { CharacterAwakeningData } from "@/types/character"

import type { Locale } from "@/helpers/locale"
import { getTranslator } from "@/helpers/messages"
import { parseDescription } from "@/helpers/parseDescription"

import { SectionPanel } from "@/components/layout/SectionPanel"

import styles from "../profile.module.css"

export async function ProfileAwakening({
	awakening,
	locale,
}: {
	awakening: CharacterAwakeningData
	locale: Locale
}) {
	const t = await getTranslator(locale)

	return (
		<>
			<SectionPanel as="section" title={t("profile.awakening.title")}>
				<div className={`inset-control ${styles.panelBody}`}>
					{awakening.tiers.map((tier) => (
						<article key={tier.tier} className={styles.awakeningItem}>
							<div className={styles.awakeningIconFrame}>
								{tier.iconSrc ? (
									<Image
										src={tier.iconSrc}
										alt={tier.name}
										width={64}
										height={64}
										className={styles.awakeningIcon}
									/>
								) : (
									<span className={styles.awakeningFallback}>
										{tier.tier}
									</span>
								)}
							</div>
							<div className={styles.awakeningBody}>
								<header className={styles.abilityHeader}>
									<span className={styles.abilityKind}>
										{t("profile.awakening.tier", { tier: tier.tier })}
									</span>
									<h3 className={styles.abilityName}>{tier.name}</h3>
								</header>
								<p className={styles.descriptionText}>
									{parseDescription(tier.description, 1)}
								</p>
							</div>
						</article>
					))}
				</div>
			</SectionPanel>

			{awakening.resonances.length > 0 && (
				<SectionPanel as="section" title={t("profile.awakening.resonanceTitle")}>
					<div className={`inset-control ${styles.panelBody}`}>
						{awakening.resonances.map((resonance) => (
							<article key={resonance.tier} className={styles.ability}>
								<header className={styles.abilityHeader}>
									<span className={styles.abilityKind}>
										{t("profile.awakening.resonanceTier", {
											tier: resonance.tier,
										})}
									</span>
									<h3 className={styles.abilityName}>{resonance.name}</h3>
								</header>
								<p className={styles.descriptionText}>
									{parseDescription(resonance.description, 1)}
								</p>
							</article>
						))}
					</div>
				</SectionPanel>
			)}
		</>
	)
}
