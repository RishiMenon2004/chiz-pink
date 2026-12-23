import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascWhispersSet,
	colorfulTicketStub,
	goodBoyStamp,
	talentBirdSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const edgar: Character = {
	id: "edgar",
	imageSrc: "edgar.webp",
	name: "Edgar",
	gender: "male",
	description:
		"Thinks quick, looks like a kid. Is a kid, actually.",
	rarity: EnumRarity.Rare,
	element: EnumCharacterElement.COSMOS,
	arcType: EnumArcType.Liquid,
	ascensionMaterialSet: ascWhispersSet,
	ascensionBossMaterial: colorfulTicketStub,
	talentMaterialSet: talentBirdSet,
	talentBossMaterial: goodBoyStamp,
	abilities: {
		basicAttack: {
			name: "Combat Practice",
			description: [
				{
					section: "Basic Attack: Combat Practice",
					description:
						"Applies what he learned in Twinkle School of Espers' physical education class to perform up to <dn>5</> consecutive attacks that deal <el>Cosmos DMG</>.",
				},
				{
					section: "Basic Attack: Calculated Landing",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Cosmos DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Crisis is Opportunity",
					description:
						"Triggers when using Combat Practice after a Critical Dodge.\nCharges toward the target and uses his backpack to unleash a Flow attack, dealing <dn>1</> instance of <el>Cosmos DMG</> to an area and reducing Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Wild Current",
			description: [
				{
					description:
						"Hold to enter a channeling state, continuously casting Current at the target, dealing <el>Cosmos DMG</> and continuously healing the teammate with the lowest HP.\nThe CD of Redirect Skill: Wild Current increases based on the duration of use.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Finnegan's Wake",
			description: [
				{
					description:
						"Immerses in his own thoughts, unleashing a labyrinthine domain for <dn>10</>s. Deals <dn>1</> instance of AoE <el>Cosmos DMG</>. Heals the current character over the domain's duration.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Weight of Knowledge",
			description: [
				{
					description:
						"This bag is really heavy. Edgar charges toward the target and swings his bag with all his might, dealing <dn>1</> instance of <el>Cosmos DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Gentle Edge",
			description: [
				{
					description:
						"<sh>Charge Enhancement:</> Grants <dn>120</> Ultimate Energy instantly when a character triggers Charge using a Support Skill. Disables Ultimate Energy gain from Vita Pistils when hitting Slowed targets afterward. Cooldown: <dn>30</>s.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Unchanging Warmth",
			description: [
				{
					description:
						"Cast Redirect Skill Wild Current or Support Skill Weight of Knowledge to gain a Key of Truth, up to <dn>3</> keys.\nEach Key of Truth extends the duration of Ultimate: Finnegan's Vigil by <dn>1</>s.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Knowledge in Action",
			description: [
				{
					description:
						"<sh>Level 1:</> Edgar increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 2:</> Edgar reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> Edgar increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 4:</> Edgar reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Edgar increases traffic by <dn>27</>.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1350, 3402, 4482, 5562, 6642, 7722, 8802, 9882, 10962, 12042, 13122, 14202, 15282, 16362],
		atk: [53, 103, 130, 157, 183, 209, 236, 263, 289, 315, 342, 369, 395, 421],
		def: [68, 171, 225, 280, 335, 389, 443, 498, 553, 607, 661, 715, 769, 824],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Anomaly-Loving Observer",
				description: "Grants Edgar <dn>1</> Key of Truth whenever any teammate casts a Support Skill.",
			},
			{
				tier: 2,
				name: "Intern Anomaly Hunter",
				description: "Caps the max cooldown extension from Wild Current at <dn>3</>s.",
			},
			{
				tier: 3,
				name: "One of the Eibon Detectives",
				description: "Increases Wild Current's healing effectiveness for allies with current HP below <dn>30%</> by <dn>15%</>.",
			},
			{
				tier: 4,
				name: "Skilled Strategist",
				description: "Wild Current DMG +<dn>50%</>",
			},
			{
				tier: 5,
				name: "Guardian of the Antique Shop's Light",
				description: "Edgar's Max HP +<dn>20%</>",
			},
			{
				tier: 6,
				name: "Visitor from Planet Curiosity",
				description: "Grants <dn>15%</> DEF to all allies in the range of Finnegan's Wake.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Pursuit of Knowledge",
				description: "Increases the skill level of Wild Current, Finnegan's Wake, and Weight of Knowledge by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Keen Insight",
				description: "Edgar's thoughts are stirred by his allies' safety. Converts <dn>3%</> of any teammate's Max HP lost into <dn>1</> Charge for Finnegan's Vigil, up to <dn>20</> Charges. Resets after casting Finnegan's Vigil.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Doll_amusementpark_spc004", xp: 400 },
			{ giftId: "Furniture_draw_001", xp: 400 },
			{ giftId: "SpecialGift_CD", xp: 400 },
			{ giftId: "Flower0002", xp: 200 },
			{ giftId: "SmallPoster001", xp: 200 },
			{ giftId: "SmallPoster003", xp: 200 },
			{ giftId: "SmallPoster004", xp: 200 },
			{ giftId: "Food_032", xp: 100 },
			{ giftId: "Food_044", xp: 100 },
			{ giftId: "Food_078", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1021", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1021", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1021", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1021", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1021", count: 1 }, { itemId: "Likeprice_1021_0", count: 1 }] },
		],
	},
}
