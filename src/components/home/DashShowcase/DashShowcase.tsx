import { useT } from "@/contexts"

import { useArcCatalog, useCharacterCatalog } from "@/components/catalog/useCatalog"

import { DashFeaturedArcs } from "../DashFeaturedArcs"
import { DashFeaturedCarousel } from "../DashFeaturedCarousel"

import { LocaleLink } from "@/components/layout/LocaleLink"
import { SectionPanel } from "@/components/layout/SectionPanel"

import pageStyles from "@/app/[lang]/page.module.css"

export function DashShowcase() {
	const t = useT()
	const characters = useCharacterCatalog(true)
	const arcs = useArcCatalog(true)

	if (characters.length === 0 && arcs.length === 0) return null

	const viewAll = (href: string) => (
		<LocaleLink href={href} className="pill-button">
			{t("home.showcase.viewAll")}
		</LocaleLink>
	)

	return (
		<div className={pageStyles.twoColumns}>
			{characters.length > 0 && (
				<SectionPanel
					as="section"
					title={t("game.characters")}
					action={viewAll("/characters")}>
					<DashFeaturedCarousel entries={characters} />
				</SectionPanel>
			)}
			{arcs.length > 0 && (
				<SectionPanel
					as="section"
					title={t("game.arcs")}
					action={viewAll("/arcs")}>
					<DashFeaturedArcs entries={arcs} />
				</SectionPanel>
			)}
		</div>
	)
}
