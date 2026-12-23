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
	levelStats: {
		hp: [1180, 2974, 3918, 4862, 5806, 6750, 7694, 8638, 9582, 10526, 11470, 12414, 13358, 14302],
		atk: [55, 107, 135, 163, 190, 217, 245, 273, 300, 327, 355, 383, 410, 437],
		def: [82, 207, 273, 338, 403, 469, 535, 600, 665, 731, 797, 863, 929, 994],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Form",
				description: "Grants Adler <dn>20</> stacks of Karma when casting Tranquility.",
			},
			{
				tier: 2,
				name: "Sensation",
				description: "Each stack of Karma grants Adler <dn>3%</> DMG Bonus.",
			},
			{
				tier: 3,
				name: "Perception",
				description: "Increases the Shield of Blessing by <dn>20%</>.",
			},
			{
				tier: 4,
				name: "Formation",
				description: "Absorbs a portion of overflow damage based on <dn>50%</> of Adler's DEF when Blessing breaks.",
			},
			{
				tier: 5,
				name: "Discernment",
				description: "Grants Adler <dn>20</> Ultimate Energy when casting Tranquility.",
			},
			{
				tier: 6,
				name: "All Forms Are Void",
				description: "Extends the duration of Blessing to <dn>12</>s.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Cleanse",
				description: "Increases the skill level of Deliverance, Evil's Bane, and Tranquility by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Enlightened Guardian",
				description: "Increases team's <el>Incantation DMG</> by <dn>10%</> while protected by Blessing.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Furniture_draw_006", xp: 400 },
			{ giftId: "Flower0003", xp: 200 },
			{ giftId: "Furniture_FlowerPot_004", xp: 200 },
			{ giftId: "Food_061", xp: 100 },
			{ giftId: "Food_095", xp: 100 },
			{ giftId: "Food_097", xp: 100 },
			{ giftId: "Food_128", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1033", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }, { itemId: "Furniture_draw_0030_KV_solo", count: 1 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1033", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1033", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1033", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1033", count: 1 }, { itemId: "Likeprice_1033_0", count: 1 }] },
		],
	},
}
