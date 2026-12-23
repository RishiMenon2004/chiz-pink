import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascDelusionsSet,
	confessionalFLowerSeed,
	dressSleevesOfVanity,
	talentHeartSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const skia: Character = {
	id: "skia",
	imageSrc: "skia.webp",
	name: "Skia",
	gender: "male",
	description:
		"Often mistaken for Squad <dn>4</>'s captain, despite being the lieutenant.",
	rarity: EnumRarity.Rare,
	element: EnumCharacterElement.LAKSHANA,
	arcType: EnumArcType.Gas,
	ascensionMaterialSet: ascDelusionsSet,
	ascensionBossMaterial: confessionalFLowerSeed,
	talentMaterialSet: talentHeartSet,
	talentBossMaterial: dressSleevesOfVanity,
	abilities: {
		basicAttack: {
			name: "Arresting Art",
			description: [
				{
					section: "Basic Attack: Arresting Art",
					description:
						"Performs up to <dn>5</> consecutive attacks using steady martial arts techniques, dealing <el>Lakshana DMG</>.\nSplits <dn>1</> Fang Thrust from his shadow to pursue <dn>each</> target hit. Locks each target with up to <dn>3</> Fang Thrusts simultaneously.",
				},
				{
					section: "Basic Attack: Territory Control",
					description:
						"Strikes in the air and plunges, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Fang Thrust",
					description:
						"Splitting from Skia's shadow, these shattered shadows resemble the fangs of a giant beast. They automatically track and attach to targets, disappearing after dealing <dn>1</> instance of <el>Lakshana DMG</>.",
				},
				{
					section: "Critical Riposte: Pen to Paper",
					description:
						"Triggers when using Arresting Art after a Critical Dodge. Strikes enemies with ink-splash shadows, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area and reducing Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Shadow Hound Chase",
			description: [
				{
					description:
						"A workflow designed for pursuit. Enters the Tailed state, leaps into own shadow, and deals <dn>6</> instances of <el>Lakshana DMG</> to an area. Splits <dn>3</> Fang Thrusts from shadow for each target hit, then enters Shadow Hound Gnaw mode.\n\nTailed\nPrevents Fang Thrusts from disappearing after dealing damage to targets during the state.\n\nShadow Hound Gnaw\nAllows movement on ground or wall surfaces, similar to Shadow Hound mode.\nRemains undetected when approaching enemy targets.\nGrants immunity to certain attacks, but cancels the mode when hit by ground damage.\nTriggers additional attacks from Fang Thrusts whenever touching an enemy already marked by them.\nPress Basic Attack or switch characters to exit this mode during its duration.\nMoves forward at the edge of a high place to end this mode.\nDeals <dn>1</> instance of <el>Lakshana DMG</> to an area upon exiting the mode.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "The Pack",
			description: [
				{
					description:
						"A workflow designed for suppression. Throws a spinning lighter, causing his shadow to spread across the ground in all directions, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area.\nConverges multiple shadows on a single location like well-trained canines, dealing <dn>3</> instances of <el>Lakshana DMG</> to an area.\nIncreases Fang Thrust's damage after casting The Pack (including collision damage in Shadow Hound Gnaw mode) and inflicts a control effect on targets with each attack.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Arrest Warrant",
			description: [
				{
					description:
						"The relentless shadows cannot be shaken off. Commands the shadow like a police canine to bite the target, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Suppression",
			description: [
				{
					description:
						"<sh>Remora Enhancement:</> Inflicts an additional Remora on a target when Fang Thrust locks onto them in Remora state.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Apprehension",
			description: [
				{
					description:
						"Increases Fang Thrust damage by <dn>10%</> for <dn>15</>s after casting The Pack, including collision damage in Shadow Hound Gnaw mode.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Middle Manager",
			description: [
				{
					description:
						"<sh>Level 1:</> Skia increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 2:</> Skia reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> In Owner's Selection, customer patience is boosted by <dn>50%</>.",
				},
				{
					description:
						"<sh>Level 4:</> Skia reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Skia increases traffic by <dn>27</>.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1100, 2772, 3652, 4532, 5412, 6292, 7172, 8052, 8932, 9812, 10692, 11572, 12452, 13332],
		atk: [70, 137, 172, 207, 242, 277, 312, 347, 382, 417, 452, 487, 522, 557],
		def: [55, 139, 183, 227, 271, 315, 359, 403, 447, 491, 535, 579, 623, 667],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Process of Elimination",
				description: "Increses the auto-attack DMG Ratio for Fang Thrust by <dn>60%</>.",
			},
			{
				tier: 2,
				name: "Law and Order",
				description: "Increases Skia's Crit Chance by <dn>10%</> and Resistance to Interruptions by <dn>50%</> for <dn>15</>s after casting Shadow Hound Chase.",
			},
			{
				tier: 3,
				name: "Solution",
				description: "Skia's damage to targets locked by Fang Thrust is increased by <dn>4%</>.\nIf only one target is locked onto by Fang Thrust on the field, Skia's damage to it is further increased by <dn>4%</>.",
			},
			{
				tier: 4,
				name: "Resolution",
				description: "Extends the duration of Tailed to <dn>12</>s. Increases Attachment DMG by <dn>2%</> per second a target is attached, up to <dn>40%</>.",
			},
			{
				tier: 5,
				name: "Social Contract",
				description: "Increases the target's mass by <dn>50</> and reduces its Movement Speed by <dn>20%</> for each Fang Thrust locked onto it.",
			},
			{
				tier: 6,
				name: "Unbothered Appearance",
				description: "Increases the Extra DMG Ratio of Fang Thrust by <dn>20%</> while in Shadow Hound Gnaw mode when touching an enemy locked onto by Fang Thrust.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Cubical Survival Manual",
				description: "Increases the skill level of Arresting Art, Shadow Hound Chase, and The Pack by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Employee of the Month",
				description: "Reduces the locked-on target's Lakshana Resistance by <dn>2%</> per Fang Thrust, up to <dn>6%</>.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Furniture_Light_007", xp: 400 },
			{ giftId: "SmallPoster002", xp: 200 },
			{ giftId: "SmallPoster005", xp: 200 },
			{ giftId: "SmallPoster006", xp: 200 },
			{ giftId: "Food_018", xp: 100 },
			{ giftId: "Food_045", xp: 100 },
			{ giftId: "Food_062", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1008", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }, { itemId: "Furniture_draw_0035_KV_solo", count: 1 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1008", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1008", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1008", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1008", count: 1 }] },
		],
	},
}
