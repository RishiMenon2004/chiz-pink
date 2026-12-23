import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascNumeralSet,
	dressSleevesOfVanity,
	talentMagicSet,
	waterMoonPick,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const adler: Character = {
	id: "adler",
	imageSrc: "adler.webp",
	name: "Adler",
	gender: "male",
	description:
		"The perfect butler who brings peace of mind to everyone at Eibon and the neighborhood.",
	rarity: EnumRarity.Rare,
	element: EnumCharacterElement.INCANTATION,
	arcType: EnumArcType.Condensate,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: waterMoonPick,
	talentMaterialSet: talentMagicSet,
	talentBossMaterial: dressSleevesOfVanity,
	abilities: {
		basicAttack: {
			name: "Deliverance",
			description: [
				{
					section: "Basic Attack: Deliverance",
					description:
						"Wields his weapon and performs up to <dn>5</> consecutive attacks, dealing <el>Incantation DMG</>.",
				},
				{
					section: "Basic Attack: Liberation",
					description:
						"Enters aiming mode, dealing <dn>1</> instance of single-target <el>Incantation DMG</> to the enemy in the crosshair.",
				},
				{
					section: "Basic Attack: Ignorance",
					description:
						"Plunges, dealing <dn>1</> instance of <el>Incantation DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Revelation",
					description:
						"Triggers when casting Deliverance after a Critical Dodge. Dodges an attack with a quick dash, seizes the enemy's opening and swiftly swings his weapon, dealing <dn>1</> instance of <el>Incantation DMG</> to an area, reducing their Break.",
				},
				{
					section: "Karma",
					description:
						"Grants Adler <dn>1</> stack of Karma when Deliverance or Ignorance hits an enemy.\nGrants Adler <dn>2</> stacks of Karma when Liberation hits an enemy.\nMax Karma stacks: <dn>20</>.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Evil's Bane",
			description: [
				{
					description:
						"Need help? Summons Sunya phantoms to strike enemies, dealing <dn>1</> instance of <el>Incantation DMG</> to an area, then inflicting <el>Incantation DMG</> over time on enemies and granting active characters a shield with Blessing.\nConsumes all stacks of Karma on skill cast. <dn>Each</> stack consumed grants Adler <dn>2%</> Skill DMG.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Tranquility",
			description: [
				{
					description:
						"I wish not fight if possible. Summons Rupa, Vedana, Sanna, Vinnana, and Sankhara, <dn>5</> Sunyas in total, to strike all enemy targets. Each target takes <dn>5</> instances of <el>Incantation DMG</>. When only a single enemy remains on the field, Sunyas will perform a second strike, dealing a total of <dn>10</> instances of <el>Incantation DMG</>.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Pristine Reflection",
			description: [
				{
					description:
						"This fight shall not be prolonged any longer. Aims and fires <dn>1</> Compressed Round at the enemy, dealing <dn>1</> instance of <el>Incantation DMG</> to an area on hit.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Temperance",
			description: [
				{
					description:
						"<sh>Scorch Enhancement:</> Applies one of three random debuffs whenever Scorch is inflicted on a target: -20% ATK, -10% Esper Resistance & Mental Resistance, or +<dn>10%</> Break Efficiency, lasting for <dn>15</>s. The same effect cannot stack.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Righteous Heart",
			description: [{ description: "Adler DEF +<dn>20%</>" }],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Coffee Master",
			description: [
				{
					description:
						"<sh>Level 1:</> Adler increases dish prices by an additional <dn>0.12</> Fons.",
				},
				{
					description:
						"<sh>Level 2:</> Adler reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> In Owner's Selection, coffee is automatically prepared.",
				},
				{
					description:
						"<sh>Level 4:</> Adler reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Adler increases dish prices by an additional <dn>0.18</> Fons.",
				},
			],
			maxLvl: 5,
		},
	},
}
