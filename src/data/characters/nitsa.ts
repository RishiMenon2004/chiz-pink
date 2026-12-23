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

export const nitsa: Character = {
	id: "nitsa",
	imageSrc: "nitsa.webp",
	name: "Nitsa",
	gender: "female",
	description:
		"Holds the record for most maintenance requests submitted by BAC staff.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.PSYCHE,
	arcType: EnumArcType.Solid,
	ascensionMaterialSet: ascDelusionsSet,
	ascensionBossMaterial: nestGuardFragment,
	talentMaterialSet: talentHeartSet,
	talentBossMaterial: hollowflowerSeed,
	abilities: {
		basicAttack: {
			name: "Lockdown",
			description: [
				{
					section: "Lockdown",
					description:
						"Performs up to <dn>5</> consecutive attacks using Martial Arts and Esper Locks, dealing <el>Psyche DMG</> and Mental DMG. Grants Scattered Thoughts whenever Lockdown deals DMG, up to <dn>100</>. Reduces the cooldown of Sow Fear by a set duration.",
				},
				{
					section: "Pressure Play",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Psyche DMG</> to an area upon impact. Increases DMG based on fall height, by up to <dn>100%</>.",
				},
				{
					section: "Gambit",
					description:
						"Triggers when Nitsa uses Lockdown after a Critical Dodge, attacking the target to deal <el>Psyche DMG</>. Grants Nitsa Scattered Thoughts whenever Gambit deals DMG, up to <dn>100</>. Reduces the cooldown of Sow Fear by a set duration.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Sow Fear",
			description: [
				{
					section: "Sow Fear",
					description:
						"Press to make Nitsa rapidly attack the target from multiple directions, dealing <el>Psyche DMG</>. Grants Scattered Thoughts when Sow Fear deals damage, up to <dn>100</>.",
				},
				{
					section: "Hyperempathy",
					description:
						"Press the skill button when Nitsa has <dn>100</> Scattered Thoughts to make her circle the target, dealing <el>Psyche DMG</> and Mental DMG. Casting this skill consumes all Scattered Thoughts and enters the Hyperempathy state.",
				},
				{
					section: "Dread Manifest",
					description:
						"Brings fear to life.\nTransforms Nitsa's Esper Locks into Dreadforms while Hyperempathy is active. Press to perform up to <dn>3</> consecutive attacks using Martial Arts and Dreadforms, dealing <el>Psyche DMG</>. The <dn>third</> attack also deals Mental DMG. Each attack grants <dn>1</> stack of Condensed Emotion, up to <dn>3</> stacks.",
				},
				{
					section: "Checkmate",
					description:
						"Triggers when Basic Attack is held while Nitsa has Condensed Emotion. Moves above the target and unleashes a downward stomp followed by attacks around the target, dealing <el>Psyche DMG</> and Mental DMG. Grants buffs at the start of the move based on the number of Condensed Emotion stacks: ATK Bonus at <dn>1</> stack, Crit DMG Bonus at <dn>2</> stacks, and Mental DMG Bonus at <dn>3</> stacks. Consumes all Condensed Emotion and grants her an equal number of stacks of Renewed Resolve after the move ends.",
				},
				{
					section: "Fractured Psyche",
					description:
						"Consumes <dn>1</> stack of Condensed Emotion to trigger Fractured Psyche whenever another ally uses a Redirect Skill or Support Skill while Nitsa is off-field, provided she has Condensed Emotion.\nGrants a <el>Psyche DMG</> Bonus whenever Fractured Psyche triggers, up to <dn>3</> stacks. Deals AoE <el>Psyche DMG</> to the target, then grants Nitsa <dn>1</> stack of Reforged Self.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Unraveled Alter Ego",
			description: [
				{
					description:
						"Press the skill button when Ultimate Energy is full to unleash Unraveled Alter Ego. Nitsa channels her emotions, pushing her Esper Ability to the brink of losing control. Her Esper Locks transform into multiple Dreadforms that rush the target, dealing <el>Psyche DMG</> over multiple hits. Enemies hit are suppressed for a period (not effective against Bosses), during which they cannot move. Enhances the Ultimate based on the number of Reforged Self and Renewed Resolve stacks held when it is cast.\n\nReforged Self: Each stack allows this Ultimate to ignore a portion of the target's Psyche Resistance and deal additional <el>Psyche DMG</>.\nRenewed Resolve: Each stack allows this Ultimate to ignore a portion of the target's Mental Resistance and deal additional Mental DMG.\nConsumes all Reforged Self and Renewed Resolve stacks after the Ultimate ends.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Final Piece",
			description: [
				{
					description:
						"Pulls the target with Esper Locks and follows up with a kick, dealing <dn>1</> instance of <el>Psyche DMG</>.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Discovered Check",
			description: [
				{
					description:
						"Grants the active character and Nitsa <dn>1</> stack each of a <dn>10%</> <el>Psyche DMG</> Bonus and a <dn>10%</> Mental DMG Bonus for <dn>30</>s whenever a Support Skill triggers a Psyche-related Esper Cycle, up to <dn>2</> stacks. Causes both characters to deal <dn>2</> additional instances of Mental DMG (counting as Redirect Skill DMG) to the target, with each hit dealing DMG equal to <dn>600%</> of the attacking character's ATK. This effect can trigger once every <dn>18</>s.\n\n<sh>Nova Enhancement:</> Deals additional Mental DMG to the target when Nova ends, equal to <dn>12%</> of the total DMG the target actually took while Nova was active, capped at <dn>800</> times Nitsa's Base ATK (unaffected by other DMG bonuses or reductions). Excludes DMG from the triggering Support Skill and that instance of Nova from this total. Reapplies Nova <dn>once</> to the target afterward. Nova applied this way cannot trigger another reapplication through this effect. Only the highest-damage effect of this type takes effect each time.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Double Check",
			description: [
				{
					description:
						"Increases Nitsa's ATK by <dn>7.5%</> for <dn>30</>s when she enters Hyperempathy. If the team includes a character with the Chaos attribute, Hyperempathy applies <dn>1</> instance of Nova to each target it hits.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Four Hands",
			description: [
				{
					description:
						"<sh>Level 1:</> Nitsa increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 2:</> Nitsa reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> Nitsa increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 4:</> Nitsa reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Nitsa increases traffic by <dn>27</>.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "City Puzzle",
			description: [
				{
					description:
						"<sh>Level 1:</> Reduces the time drivers need to deliver orders by <dn>5%</> while Nitsa is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 2:</> Increases the satisfaction rating for driver-delivered orders by <dn>5</> while Nitsa is assigned as a Logistics Assistant at the Logistics Hub.",
				},
			],
			maxLvl: 2,
		},
	},
	levelStats: {
		hp: [1300, 3276, 4316, 5356, 6396, 7436, 8476, 9516, 10556, 11596, 12636, 13676, 14716, 15756],
		atk: [82, 160, 201, 242, 283, 324, 365, 406, 447, 488, 529, 570, 611, 652],
		def: [74, 186, 245, 305, 364, 423, 483, 542, 601, 660, 719, 778, 837, 897],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Starfall in Spring Snow",
				description: "Grants Nitsa <dn>100</> Scattered Thoughts upon entering battle.\nReduces the Mental Resistance of targets hit by Checkmate by <dn>4%</> <dn>per</> Condensed Emotion stack held. Reduces the Psyche Resistance of targets hit by Fractured Psyche by <dn>4%</> whenever it triggers. Each reduction lasts <dn>25</>s, up to <dn>3</> stacks.",
			},
			{
				tier: 2,
				name: "A Beloved Empty Shell",
				description: "Increases Nitsa's Crit Rate by <dn>12%</>. Pulls nearby enemies toward the target when she uses Sow Fear, enters Hyperempathy State or triggers Fractured Psyche.",
			},
			{
				tier: 3,
				name: "We Meet, We Part",
				description: "Increases the DMG Ratio per Condensed Emotion stack for Checkmate and Fractured Psyche by <dn>50%</>. Deals <dn>1</> additional hit with a DMG Ratio equal to <dn>36%</> of the current Condensed Emotion DMG Ratio if only <dn>1</> target is hit. This hit deals Mental DMG when triggered by Checkmate or <el>Psyche DMG</> when triggered by Fractured Psyche.",
			},
			{
				tier: 4,
				name: "Born with a Cry",
				description: "Grants a <dn>4%</> DMG bonus for <dn>30</>s whenever she gains Reforged Self or Renewed Resolve, up to <dn>5</> stacks.",
			},
			{
				tier: 5,
				name: "When Fairy Tales Fade",
				description: "Increases her Resistance to Interruptions by <dn>50%</> when she casts Lockdown.\nRestores Nitsa's HP by an amount equal to <dn>300%</> of her Base ATK for each stack of Condensed Emotion consumed. Each stack consumed also grants her <dn>10%</> DEF for <dn>20</>s, up to <dn>3</> stacks.",
			},
			{
				tier: 6,
				name: "See Me as I Am",
				description: "Increases ATK by <dn>20%</> for <dn>30</>s, and Resistance to Interruptions by <dn>80%</> while Hyperempathy is active.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "The Heart's Riddle",
				description: "Increases the skill level of Lockdown, Sow Fear, and Unraveled Alter Ego by <dn>1</>. Increases the base DMG Ratio of Unraveled Alter Ego, Reforged Self, and Renewed Resolve by <dn>40%</>.\nGrants Nitsa <dn>3</> stacks of Reforged Self and <dn>3</> stacks of Renewed Resolve upon entering battle.\n\nReduces stamina cost by <dn>20%</> while Sky Patrol is active.",
			},
			{
				tier: 6,
				name: "Remaking Myself",
				description: "Grants Nitsa <dn>1</> stack of Renewed Resolve whenever she uses Sow Fear or Final Piece. Grants her <dn>1</> stack of Reforged Self whenever an ally uses a Support Skill or Ultimate. When casting Unraveled Alter Ego, <dn>each</> stack of Reforged Self or Renewed Resolve grants her <dn>1</> stack of a <dn>10%</> Crit DMG bonus for <dn>30</>s, up to <dn>5</> stacks.\n\nReduces stamina cost by <dn>40%</> while Sky Patrol is active.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1078", xp: 1200, exclusive: true },
			{ giftId: "Furniture_Light_001", xp: 400 },
			{ giftId: "Furniture_Ornament_027", xp: 400 },
			{ giftId: "Furniture_Ornament_038", xp: 400 },
			{ giftId: "Flower0019", xp: 200 },
			{ giftId: "Furniture_Ornament_044_book", xp: 200 },
			{ giftId: "Food_008", xp: 100 },
			{ giftId: "Food_025", xp: 100 },
			{ giftId: "Food_065", xp: 100 },
			{ giftId: "Food_120", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1078", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1078", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1078", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1078", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1078", count: 1 }, { itemId: "Friendship_4_1078", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1078", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1078", count: 1 }, { itemId: "Fashion_character_1078_nighty", count: 1 }] },
		],
	},
}
