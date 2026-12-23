import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	aPageFromDelusionsShore,
	ascSilhouetteSet,
	goodBoyStamp,
	talentRoseSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const nanally: Character = {
	id: "nanally",
	imageSrc: "nanally.webp",
	name: "Nanally",
	gender: "female",
	description:
		"The Ichi-daime of the Coluccis—currently seeking new recruits!",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.ANIMA,
	arcType: EnumArcType.Plasma,
	ascensionMaterialSet: ascSilhouetteSet,
	ascensionBossMaterial: aPageFromDelusionsShore,
	talentMaterialSet: talentRoseSet,
	talentBossMaterial: goodBoyStamp,
	abilities: {
		basicAttack: {
			name: "Colucci Secret Skill",
			description: [
				{
					section: "Basic Attack: Colucci Secret Skill",
					description:
						"Bares her fangs and brandishes her claws, performing up to <dn>5</> consecutive attacks, dealing <el>Anima DMG</>. Dodging does not interrupt the combo.",
				},
				{
					section: "Basic Attack: Heavy Hitter!",
					description:
						"Triggers by holding Basic Attack. Performs up to <dn>3</> powerful attacks, dealing <el>Anima DMG</>. Chains after Critical Riposte and the <dn>1st</>, <dn>2nd</>, <dn>3rd</>, and <dn>5th</> attacks of Colucci Secret Skill. Dodging does not interrupt the combo.",
				},
				{
					section: "Basic Attack: Colucci Secret Gundo",
					description:
						"Enters aiming mode, dealing <dn>1</> instance of single-target <el>Anima DMG</> to the enemy in the crosshair.",
				},
				{
					section: "Basic Attack: Grand Entrance!",
					description:
						"Swings her claws in the air and plunges, dealing <dn>1</> instance of <el>Anima DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Can't Touch This!",
					description:
						"Triggers when using Colucci Secret Skill after a Critical Dodge. Charges toward the target at full speed, planting one hand on the ground, delivering a roundhouse kick that deals <dn>1</> instance of <el>Anima DMG</> to an area, and reducing Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Colucci Howling Technique",
			description: [
				{
					description:
						"Hehe, surprise time! Deals <dn>5</> instances of <el>Anima DMG</> to surrounding enemies and wraps herself in Anima Esper Ability, gaining the Ichi-daime's Authority effect.\nLasts <dn>12</>s or until Nanally is switched out.\nEnds Ichi-daime's Authority early when recast.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Colucci Ultimate Technique",
			description: [
				{
					description:
						"I'm way stronger than them! Deals <dn>7</> instances of <el>Anima DMG</> immediately to surrounding enemies and summons Underboss to fight alongside her.\nCreates a small pull effect on surrounding enemies with Nanally's attacks while Underboss is active, and coordinates with all of Nanally's attacks to launch strikes, dealing <el>Anima DMG</> that also counts as <sh>follow-up attack</> damage.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Justice from Above",
			description: [
				{
					description:
						"Time to get serious! Charges with a spinning motion, delivering a kick and dealing <dn>1</> instance of <el>Anima DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "More Than Passionate",
			description: [
				{
					description:
						"<sh>Blossom Enhancement:</> Fires <dn>10</> Vita Pistils with Vita Bud, reducing the interval between each shot to <dn>1</>s.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Fair Duel",
			description: [
				{
					description:
						"Applies <dn>1</> <sh>follow-up attack</> to a single enemy, dealing <el>Anima DMG</> of <dn>60%</> ATK whenever any ally deals <dn>1</> instance of Esper Cycle DMG while Nanally is in Ichi-daime's Authority state. DMG Ratio scales with Basic Attack skill level, reaching <dn>129.5%</> at Lvl <dn>11</>.\nTriggers <dn>once</> every <dn>2</>s.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Family Business",
			description: [
				{
					description:
						"<sh>Level 1:</> Nanally increases dish prices by <dn>0.2</> Fons for each Main Dish tag on dishes.",
				},
				{
					description:
						"<sh>Level 2:</> Nanally reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> In Owner's Selection, hitting customers with the hammer grants <dn>115%</> of the current dish price.",
				},
				{
					description:
						"<sh>Level 4:</> Nanally reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Nanally increases dish prices by <dn>0.3</> Fons for every <dn>2</> Main Dish tags on dishes.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1320, 3326, 4382, 5438, 6494, 7550, 8606, 9662, 10718, 11774, 12830, 13886, 14942, 15998],
		atk: [80, 156, 196, 236, 276, 316, 356, 396, 436, 476, 516, 556, 596, 636],
		def: [75, 189, 249, 309, 369, 429, 489, 549, 609, 669, 729, 789, 849, 909],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Gang Formation",
				description: "Grants Nanally <dn>2.5</> Ultimate Energy for <dn>each</> <sh>follow-up attack</> she performs. Triggers at most <dn>once</> every <dn>1</>s.",
			},
			{
				tier: 2,
				name: "Second Member",
				description: "Underboss lasts <dn>3</>s longer.",
			},
			{
				tier: 3,
				name: "Call Me the Boss",
				description: "Applies <dn>1</> <sh>follow-up attack</> to a single enemy, dealing <el>Anima DMG</> of <dn>100%</> ATK whenever Nanally deals damage to an enemy while she's in Ichi-daime's Authority state. DMG Ratio scales with Basic Attack skill level, reaching <dn>107.9%</> at Lvl <dn>11</>. Triggers <dn>once</> per second.",
			},
			{
				tier: 4,
				name: "Not a Troublemaker",
				description: "Increases Underboss's damage by <dn>100%</>.",
			},
			{
				tier: 5,
				name: "Followers Everywhere",
				description: "Increases Nanally's ATK by <dn>2%</> for <dn>each</> <sh>follow-up attack</> she performs, up to <dn>20%</>. Disappears when Nanally leaves the battlefield or exits combat.",
			},
			{
				tier: 6,
				name: "Because We're Family",
				description: "Extends the duration of Ichi-daime's Authority state to <dn>15</>s, and further extends it to <dn>20</>s when out of combat.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Colucci Secrets - Part 1",
				description: "Increases the skill level of Colucci Secret Skill, Colucci Howling Technique, and Colucci Ultimate Technique by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Colucci Secrets - Part 2",
				description: "Increases damage dealt by <dn>15%</>.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1010", xp: 1200, exclusive: true },
			{ giftId: "Figure_maskerrider_01_001", xp: 400 },
			{ giftId: "Figure_maskerrider_01_002", xp: 400 },
			{ giftId: "Furniture_Gacha_Blue_001", xp: 400 },
			{ giftId: "BigPoster001", xp: 200 },
			{ giftId: "BigPoster003", xp: 200 },
			{ giftId: "Flower0007", xp: 200 },
			{ giftId: "Furniture_Gacha_Blue_002", xp: 200 },
			{ giftId: "Food_006", xp: 100 },
			{ giftId: "Food_012", xp: 100 },
			{ giftId: "Food_084", xp: 100 },
			{ giftId: "Food_136", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1010", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1010", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }, { itemId: "Friendship_3_1010", count: 1 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1010", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1010", count: 1 }, { itemId: "Friendship_4_1010", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1010", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1010", count: 1 }, { itemId: "Fashion_character_1010_nighty", count: 1 }] },
		],
	},
}
