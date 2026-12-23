import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascNumeralSet,
	chargingKnightSparkPlug,
	goodBoyStamp,
	talentMagicSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const sakiri: Character = {
	id: "sakiri",
	imageSrc: "sakiri.webp",
	name: "Sakiri",
	gender: "female",
	description: "Unrivaled at Eibon and as scary as she looks.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.INCANTATION,
	arcType: EnumArcType.Gas,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: chargingKnightSparkPlug,
	talentMaterialSet: talentMagicSet,
	talentBossMaterial: goodBoyStamp,
	abilities: {
		basicAttack: {
			name: "Kiroumaru Headbutt",
			description: [
				{
					section: "Ram",
					description:
						"Sakiri swings Kiroumaru and performs up to <dn>5</> consecutive attacks, dealing <el>Incantation DMG</>.",
				},
				{
					section: "Eating Mode",
					description:
						"Hold to activate Eating Mode with Kiroumaru. Mounts Sakiri onto Kiroumaru, allowing movement.\nOpens its mouth to continuously pull nearby targets within a cone while Hungry. Destroys movable objects in the scene and devours weak enemies.\nTakes <dn>180</>s to digest <dn>each</> devoured enemy, with only <dn>1</> target digested at a time.\nBecomes Full when the number of enemies being digested reaches the limit, remaining movable but unable to pull or devour enemies.\nRelease to exit the mode.",
				},
				{
					section: "Swallow",
					description:
						"Wields Kiroumaru in the air and plunges, dealing <dn>1</> instance of <el>Incantation DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Mischief",
					description:
						"Triggers when using Ram after a Critical Dodge. Leaps high into the air and strikes down hard with Kiroumaru against enemies left vulnerable by their missed attacks. Deals <dn>1</> instance of <el>Incantation DMG</> to an area and reduces Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Devour Whole",
			description: [
				{
					section: "Burp",
					description:
						"Press to activate. Kiroumaru opens its mouth, pulling in nearby enemies. Kiroumaru then inflates and knocks down the enemy.",
				},
				{
					section: "Gravity Eater",
					description:
						"Hold to activate. Kiroumaru opens its mouth, pulling in nearby enemies. Kiroumaru then bites through the ground, devouring the gravity in that area, levitating enemies there (not effective against powerful enemies).",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Feast of Gluttony",
			description: [
				{
					description:
						"No escaping this time! Kiroumaru spits out a large amount of Gravity Slurry from above, dealing <dn>6</> instances of <el>Incantation DMG</> to an area. Applies strong gravity to hit enemies, pressing them heavily to the ground (not effective against Bosses). Prevents <sh>Suppressed</> enemies from moving for a period. Increases Team ATK (excluding Sakiri) based on Sakiri's Base ATK.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Squash!",
			description: [
				{
					description:
						"Let's see which unlucky soul is about to get squashed? Sakiri slams the enlarged Kiroumaru heavily onto the target, dealing <dn>1</> instance of <el>Incantation DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Can I Eat This?",
			description: [
				{
					description:
						"<sh>Scorch Enhancement:</> Increases DoT taken by the target by <dn>25%</> for each type of DoT effect while in Scorch state, up to <dn>100%</>.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Impish Trick",
			description: [
				{
					description:
						"Reduces enemies' DEF by <dn>10%</> for <dn>20</>s after inflicting Airborne or <sh>Suppress</>.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "No Work, No Reward",
			description: [
				{
					description:
						"<sh>Level 1:</> Sakiri increases dish prices by an additional <dn>0.12</> Fons.",
				},
				{
					description:
						"<sh>Level 2:</> Sakiri reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> In Owner's Selection, Kiroumaru actively attacks and drives away Danzaburou.",
				},
				{
					description:
						"<sh>Level 4:</> Sakiri reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Sakiri increases dish prices by <dn>0.3</> Fons when a dish contains <dn>3</> identical tags.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1360, 3427, 4515, 5603, 6691, 7779, 8867, 9955, 11043, 12131, 13219, 14307, 15395, 16483],
		atk: [78, 152, 191, 230, 269, 308, 347, 386, 425, 464, 503, 542, 581, 620],
		def: [75, 189, 249, 309, 369, 429, 489, 549, 609, 669, 729, 789, 849, 909],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Diffusive Haze",
				description: "Extends the immovable effect inflicted by Feast of Gluttony to <dn>6</>s.",
			},
			{
				tier: 2,
				name: "Dextrous Separation",
				description: "Deals extra damage with Feast of Gluttony to airborne enemies, scaling with the target's mass and capped at <dn>600%</> of ATK.",
			},
			{
				tier: 3,
				name: "Adhesive Grip",
				description: "Increases Devour Whole and Feast of Gluttony damage by <dn>6%</> for <dn>each</> enemy defeated by the Team over the next <dn>15</>s, up to <dn>60%</>. Resets when out of combat.",
			},
			{
				tier: 4,
				name: "Wishful Reliance",
				description: "Increases Team ATK (excluding Sakiri) by <dn>30%</> of Sakiri's Base ATK for <dn>20</>s after casting Feast of Gluttony.",
			},
			{
				tier: 5,
				name: "Sensory Collapse",
				description: "Fully restores Feast of Gluttony's Ultimate Energy and resets its cooldown immediately when Devour Whole makes the target airborne.",
			},
			{
				tier: 6,
				name: "Gluttonous Dissolution",
				description: "Allows Kiroumaru to devour and digest up to <dn>3</> enemies at a time in Eating Mode, with the digestion time for each enemy calculated independently.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Insatiable Appetite",
				description: "Increases the skill level of Kiroumaru Headbutt, Devour Whole, and Feast of Gluttony by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Fog Penetration",
				description: "For each negative effect on the target, Sakiri deals <dn>3%</> increased damage to the target, up to <dn>12%</>.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Furniture_Ornament_001", xp: 400 },
			{ giftId: "Flower0002", xp: 200 },
			{ giftId: "Furniture_draw_002", xp: 200 },
			{ giftId: "Food_015", xp: 100 },
			{ giftId: "Food_064", xp: 100 },
			{ giftId: "Food_093", xp: 100 },
			{ giftId: "Food_133", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1003", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }, { itemId: "Likeprice_1003_0", count: 1 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1003", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1003", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1003", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1003", count: 1 }] },
		],
	},
}
