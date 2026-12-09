import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascNumeralSet,
	colorfulTicketStub,
	smolderingBranches,
	talentMagicSet,
} from "../items/materials"
import { placeholderAbilities } from "./placeholder"

export const ellie: Character = {
	isPlaceholder: true,
	id: "ellie",
	imageSrc: "ellie.webp",
	name: "Ellie",
	gender: "female",
	description: "Details to be announced.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.INCANTATION,
	arcType: EnumArcType.Condensate,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: colorfulTicketStub,
	talentMaterialSet: talentMagicSet,
	talentBossMaterial: smolderingBranches,
	abilities: placeholderAbilities,
}
