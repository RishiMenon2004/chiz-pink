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
	id: "ellie",
	imageSrc: "ellie.webp",
	name: "Ellie",
	gender: "female",
	description:
		"A dangerous yet captivating ETD member who represents the director's unpredictable hiring standards.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.INCANTATION,
	arcType: EnumArcType.Condensate,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: colorfulTicketStub,
	talentMaterialSet: talentMagicSet,
	talentBossMaterial: smolderingBranches,
	abilities: {
		basicAttack: {
			name: "Pulling Strings",
			description: [
				{
					section: "Basic Attack: Soliloquy",
					description:
						"Two figures, one solo act. Performs up to <dn>5</> consecutive Basic Attacks using her strings or the Crimson Knight, dealing <el>Incantation DMG</>.",
				},
				{
					section: "Basic Attack: Final Curtain",
					description:
						"The curtain falls today, but tomorrow it rises again with the sun. Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Incantation DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Encore",
					description:
						"An encore like this deserves a response worthy of the audience!\nCommands the Crimson Knight to counterattack when Soliloquy is used after a Critical Dodge, dealing <dn>1</> instance of AoE <el>Incantation DMG</> and additionally reducing enemies' Break. Dealing DMG to a Spotlight Target grants Applause.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Intermezzo",
			description: [
				{
					description:
						"Let's take a short break before the next act. Commands the Crimson Knight to attack, dealing AoE DMG. Gains <dn>40</> Applause and restores HP to the entire team.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Stringed Waltz Denouement",
			description: [
				{
					description:
						"On this grand stage, we write our own stories and shape who we are.\nDances with the Crimson Knight, dealing multiple instances of AoE <el>Incantation DMG</> and pulling enemies to the center of the stage in a single motion.\nGrants Ellie String Stage and grants the active character Highlights. Applies the Spotlight mark to up to <dn>5</> targets on the field.\nResets Scene Change charges to <dn>1</> after casting Stringed Waltz Denouement.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Stage Direction",
			description: [
				{
					description:
						"Don't miss your mark! Pulls on her strings to deal DMG to the target and draw nearby enemies in.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Ensemble Cast",
			description: [
				{
					description:
						"Increases the DMG dealt by the allies' summons by <dn>25%</> for <dn>25</>s whenever Scene Change is triggered. Resets the duration when triggered again.\n<sh>Scorch Empowerment:</> Grants Ellie an additional <dn>4</> Applause whenever Scorch deals DMG, independently of other Applause gains. Triggers up to once per second.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Plot Armor",
			description: [
				{
					description:
						"Grants Ellie the maximum <dn>120</> Applause upon entering combat. Negates any lethal hit that a character with Highlights would take and grants the active character a shield equal to <dn>50%</> of Ellie's Max HP for <dn>20</>s. Triggers at most once every <dn>10</> minutes.\nGrants <dn>20%</> Resistance to Interruptions to the character with Highlights.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: placeholderAbilities.lifeSkill1,
		lifeSkill2: placeholderAbilities.lifeSkill2,
	},
	levelStats: {
		hp: [1430, 3604, 4748, 5892, 7036, 8180, 9324, 10468, 11612, 12756, 13900, 15044, 16188, 17332],
		atk: [74, 144, 181, 218, 255, 292, 329, 366, 403, 440, 477, 514, 551, 588],
		def: [75, 189, 249, 309, 369, 429, 489, 549, 609, 669, 729, 789, 849, 909],
	},
}
