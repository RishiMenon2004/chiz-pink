import { Character } from "@/types/character"

import { EnumRarity } from "../items"
import {
	ascWhispersSet,
	chargingKnightSparkPlug,
	dressSleevesOfVanity,
	talentBirdSet,
} from "../items/materials"
import { EnumArcType } from "../arcs"
import { EnumCharacterElement } from "./character"

export const shinku: Character = {
	id: "shinku",
	imageSrc: "shinku.webp",
	name: "Shinku",
	gender: "female",
	description:
		"A cold, distant type who's used to keeping people at arm's length.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.COSMOS,
	arcType: EnumArcType.Condensate,
	ascensionMaterialSet: ascWhispersSet,
	ascensionBossMaterial: chargingKnightSparkPlug,
	talentMaterialSet: talentBirdSet,
	talentBossMaterial: dressSleevesOfVanity,
	abilities: {
		basicAttack: {
			name: "Special Combat Arts",
			description: [
				{
					section: "Basic Attack: Special Combat Arts",
					description:
						"Performs up to <dn>5</> consecutive attacks, dealing <el>Cosmos DMG</>. Grants Defiant Spirit on hit.",
				},
				{
					section: "Basic Attack: Arrowfall",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Cosmos DMG</> upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Basic Attack: Special Combat Arts (Altered)",
					description:
						"Hold Basic Attack during the <dn>3rd</>/<dn>4th</>/<dn>5th</> hit of Special Combat Arts to trigger Special Combat Arts (Altered), dealing <el>Cosmos DMG</> and granting Defiant Spirit on hit.",
				},
				{
					section: "Critical Riposte: Split-Second Victory",
					description:
						"Triggers when using Special Combat Arts after a Critical Dodge. Retaliates against the target with a sharp kick, dealing <dn>1</> instance of <el>Cosmos DMG</>, reducing their Break, and gaining Defiant Spirit.",
				},
				{
					section: "Basic Attack: Tidal Assault",
					description:
						"Performs up to <dn>5</> consecutive attacks, dealing <el>Cosmos DMG</>. Grants Fading Reason on hit.",
				},
				{
					section: "Basic Attack: Hammerfall",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Cosmos DMG</> upon impact. Increases DMG based on fall height, up to <dn>100%</>. Grants Fading Reason on hit.",
				},
				{
					section: "Basic Attack: Tidal Assault (Scorn)",
					description:
						"Hold Basic Attack during the <dn>3rd</>/<dn>4th</>/<dn>5th</> hit of Tidal Assault to trigger Tidal Assault (Scorn), dealing <dn>1</> instance of <el>Cosmos DMG</> and granting Fading Reason on hit.",
				},
				{
					section: "Critical Riposte: No Respite",
					description:
						"Triggers when using Tidal Assault after a Critical Dodge. Retaliates against the target with a sharp kick, dealing <dn>1</> instance of <el>Cosmos DMG</>, reducing the target's Break, and gaining Fading Reason.\nInflicts Forced Knockback and briefly stuns (not effective against Bosses) the target when Parry Attack or Critical Riposte hits while in the Menacing Gaze state, then deals <dn>1</> additional instance of DMG to the target equal to <dn>20%</> of Instant Strike.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "High-Speed Breach",
			description: [
				{
					section: "Redirect Skill: High-Speed Breach",
					description:
						"No time to catch your breath. Charges toward the target and launches a fierce assault, dealing multiple instances of <el>Cosmos DMG</> and gaining Defiant Spirit.",
				},
				{
					section: "Redirect Skill: Scarlet Descent",
					description:
						"Consumes all Fading Reason. Leaps above the target into their blind spot and unleashes a powerful downward claw strike, dealing high <el>Cosmos DMG</>. Casts up to <dn>5</> times during each Surging Crimson state.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Crimson Fury",
			description: [
				{
					section: "Ultimate: Crimson Fury",
					description:
						"Don't think you can pull something like that and escape unscathed… Consumes all Defiant Spirit to enter the Surging Crimson state, then launches multiple attacks, dealing high <el>Cosmos DMG</> to the target.\nReplaces Special Combat Arts with Tidal Assault and High-Speed Breach with Scarlet Descent while in Surging Crimson state. Increases DMG dealt and Resistance to Interruptions, greatly boosts Movement, and lasts for <dn>13</>s. Ends Surging Crimson when switching characters.\nHold Dodge while moving to partially release her Esper Ability and greatly boost Movement.",
				},
				{
					section: "Ultimate: Crimson Judgment",
					description:
						"Casts Crimson Judgment when Surging Crimson is about to end. Press Ultimate repeatedly to dash rapidly between targets, dealing high <el>Cosmos DMG</>.\nGrants <dn>1</> additional instance of Crimson Judgment for <dn>each</> use of Scarlet Descent during Surging Crimson. Can be cast up to <dn>3</> times during each Surging Crimson state.",
				},
				{
					section: "Ultimate: Dragonflame Verdict",
					description:
						"Press Ultimate again to cast Dragonflame Verdict after all uses of Crimson Judgment have been consumed or after Surging Crimson ends, dealing massive <el>Cosmos DMG</> to targets in a large area.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Breaching Tactics",
			description: [
				{
					description:
						"Enough already! Delivers a forceful knee strike, dealing <dn>1</> instance of <el>Cosmos DMG</> and gaining Defiant Spirit.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Lone Stride",
			description: [
				{
					description:
						"<sh>Charge Enhancement:</> Grants off-field characters the same amount of Charge when the active character gains Ultimate Energy. While Shinku is active and in Charge state, each trigger deals AoE DMG equal to <dn>400%</> of ATK (scales with Basic Attack level, reaching <dn>863.6%</> at level <dn>11</>), and increases her ATK by <dn>5%</> for <dn>30</>s, up to <dn>10</> stacks. Cooldown: <dn>1</>s.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Wrathscale",
			description: [
				{
					description:
						"Increases Ultimate DMG against non-Boss enemies by <dn>50%</>.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Sneaking a Break",
			description: [
				{
					description:
						"<sh>Level 1:</> Shinku increases dish prices by <dn>0.3</> Fons for every <dn>3</> Beverage Tags on dishes.",
				},
				{
					description:
						"<sh>Level 2:</> Shinku reduces Ingredient Consumption Rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> Shinku increases dish prices by <dn>0.3</> Fons for every <dn>3</> Beverage Tags on dishes.",
				},
				{
					description:
						"<sh>Level 4:</> Shinku reduces Ingredient Consumption Rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Shinku increases dish prices by <dn>3%</> for every <dn>3</> Beverage Tags on dishes.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "Always Up for a Challenge",
			description: [
				{
					description:
						"<sh>Level 1:</> Spend an additional <dn>2</> City Stamina in Little Sparrow: Mahjong Inferno mode, or an additional <dn>6</> City Stamina in Little Sparrow: Riichi Mahjong mode, and receive corresponding rewards for spending more Stamina.",
				},
				{
					description:
						"<sh>Level 2:</> Spend an additional <dn>1</> City Stamina in Little Sparrow: Mahjong Inferno mode, or an additional <dn>3</> City Stamina in Little Sparrow: Riichi Mahjong mode, and receive corresponding rewards for spending more Stamina.",
				},
			],
			maxLvl: 2,
		},
	},
	levelStats: {
		hp: [1330, 3352, 4416, 5480, 6544, 7608, 8672, 9736, 10800, 11864, 12928, 13992, 15056, 16120],
		atk: [80, 156, 196, 236, 276, 316, 356, 396, 436, 476, 516, 556, 596, 636],
		def: [74, 186, 245, 305, 364, 423, 483, 542, 601, 660, 719, 778, 837, 897],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Rain-Lashed Alley",
				description: "Shinku's damage ignores <dn>12%</> of the target's DEF.",
			},
			{
				tier: 2,
				name: "Pre-Dawn Training Grounds",
				description: "Reduces the target's Cosmos Resistance by <dn>10%</> for <dn>20</>s after the Ultimate hits.",
			},
			{
				tier: 3,
				name: "Sunset Beach",
				description: "Keeps Menacing Gaze active after switching characters and allows Shinku to gain Menacing Gaze stacks while off-field.",
			},
			{
				tier: 4,
				name: "Snowfall Slope",
				description: "Increases the Menacing Gaze stack cap to <dn>16</> stacks. Enhances the triggered Instant Strike when Menacing Gaze reaches <dn>16</> stacks, granting it the additional effects of the Instant Strike triggered by Parry Attack or Critical Riposte: inflicts Forced Knockback on the target, briefly stuns (not effective against Bosses) them, and deals an additional instance of DMG equal to <dn>20%</> of Instant Strike DMG.",
			},
			{
				tier: 5,
				name: "Room of Laughter",
				description: "Increases Shinku's DEF by <dn>50%</> and Resistance to Interruptions by <dn>50%</> during Surging Crimson, and recovers HP equal to <dn>300%</> of her Base ATK after casting Scarlet Descent.",
			},
			{
				tier: 6,
				name: "Dragon's Treasure",
				description: "Increases Shinku's damage ratios for Scarlet Descent, Crimson Judgment, and Dragonflame Verdict by <dn>30%</>, and allows Scarlet Descent and Crimson Judgment to pull in targets within range.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Awakened Resolve",
				description: "Increases the skill level of Basic Attack, Redirect Skill, and Ultimate by <dn>1</>. Increases DMG dealt by an additional <dn>30%</> while in Surging Crimson.",
			},
			{
				tier: 6,
				name: "Crimson Hero",
				description: "Increases Shinku's Crit Rate by <dn>10%</> and causes her damage to ignore <dn>15%</> of the target's DEF.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1076", xp: 1200, exclusive: true },
			{ giftId: "Doll_amusementpark_spc004", xp: 400 },
			{ giftId: "Doll_amusementpark_spc005", xp: 400 },
			{ giftId: "Doll_amusementpark_spc006", xp: 400 },
			{ giftId: "Doll_amusementpark_spc007", xp: 400 },
			{ giftId: "Figure_maskerrider_02_001", xp: 400 },
			{ giftId: "Figure_miniblack_01_002", xp: 400 },
			{ giftId: "Furniture_Ornament_002", xp: 400 },
			{ giftId: "Furniture_Ornament_038", xp: 400 },
			{ giftId: "Flower0000", xp: 200 },
			{ giftId: "Furniture_Gacha_eri_002", xp: 200 },
			{ giftId: "Furniture_Gacha_MiniBlack_002", xp: 200 },
			{ giftId: "Food_026", xp: 100 },
			{ giftId: "Furniture_Gacha_eri_004", xp: 100 },
			{ giftId: "Furniture_Gacha_MiniBlack_005", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1076", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1076", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1076", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1076", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1076", count: 1 }, { itemId: "Friendship_4_1076", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1076", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1076", count: 1 }, { itemId: "Fashion_character_1076_nighty", count: 1 }] },
		],
	},
}
