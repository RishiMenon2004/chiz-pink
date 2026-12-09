import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascDelusionsSet,
	hollowflowerSeed,
	nestGuardFragment,
	talentHeartSet,
} from "../items/materials"
import { placeholderAbilities } from "./placeholder"

export const nitsa: Character = {
	isPlaceholder: true,
	id: "nitsa",
	imageSrc: "nitsa.webp",
	name: "Nitsa",
	gender: "female",
	description: "Details to be announced.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.PSYCHE,
	arcType: EnumArcType.Solid,
	ascensionMaterialSet: ascDelusionsSet,
	ascensionBossMaterial: nestGuardFragment,
	talentMaterialSet: talentHeartSet,
	talentBossMaterial: hollowflowerSeed,
	abilities: placeholderAbilities,
}
