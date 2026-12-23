import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascDelusionsSet,
	eternalMemory,
	talentHeartSet,
	tearOfTheSea,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const chaos: Character = {
	id: "chaos",
	imageSrc: "chaos.webp",
	name: "Chaos",
	gender: "male",
	description:
		"Current member of ETD-6. Your most righteous and reliable friend.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.LAKSHANA,
	arcType: EnumArcType.Condensate,
	ascensionMaterialSet: ascDelusionsSet,
	ascensionBossMaterial: tearOfTheSea,
	talentMaterialSet: talentHeartSet,
	talentBossMaterial: eternalMemory,
	abilities: {
		basicAttack: {
			name: "Pursuit",
			description: [
				{
					section: "Basic Attack: Pursuit",
					description:
						"Wields his weapon and performs up to <dn>5</> consecutive attacks, dealing <el>Lakshana DMG</> and building up Crime.",
				},
				{
					section: "Basic Attack: Final Verdict",
					description:
						"Your guilt is plain to see. Hold Basic Attack to trigger Final Verdict. Consumes all Crime to add a <dn>2nd</> hit to Final Verdict and deal heavy Settlement DMG if current Crime is at its cap (<dn>1000</>). Performs only the <dn>1st</> hit of Final Verdict, dealing <dn>2</> instances of damage, if Crime has not reached its cap.",
				},
				{
					section: "Basic Attack: Overturn",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>1×</>. Focuses his mind and awakens a hunter's perception, sensing nearby enemies for a short time. Sensed targets are highlighted with a special outline.",
				},
				{
					section: "Critical Riposte: Intuition / Instinct",
					description:
						"Triggers when using Pursuit after performing a Critical Dodge. Swings his hatchet at the target, dealing <dn>1</> instance of <el>Lakshana DMG</> and reducing Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Doubtmark",
			description: [
				{
					description:
						"Target traits confirmed. Fires at enemies ahead and summons his hound to pounce on the target. The hound bites the target back and forth <dn>twice</>. Inflicts Warrant on up to <dn>2</> enemies for <dn>15</>s when the skill hits. Increases damage dealt by <dn>20%</> when attacking targets with Warrant.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Retribution",
			description: [
				{
					description:
						"Summons his hound to suppress nearby enemies, inflicting Warrant on all enemies within range and entering the Dread Echo state. Rapidly increases Crime over time while Chaos and Dread Echo are active, allowing Final Verdict to be cast more often and deal heavy Settlement DMG.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Onslaught",
			description: [
				{
					description:
						"Don't even think about running! Swings his scythe upward, dealing <dn>1</> instance of <el>Lakshana DMG</>.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Justice in Time",
			description: [
				{
					description:
						"<sh>Remora Enhancement:</> Deals <el>Lakshana DMG</> equal to <dn>800%</> of ATK to the target when Remora ends, based on Remora's duration. Each second beyond the base <dn>5</>s duration increases total DMG by <dn>45%</>, up to <dn>300%</>. Resets Remora's duration when reapplied.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Prime Target",
			description: [
				{
					description:
						"Increases the damage bonus from Warrant to <dn>30%</>.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Master Angler",
			description: [
				{
					description:
						"<sh>Level 1:</> Increases the daily high-value order limit in the Fish Market in Sea Angler by <dn>1</>.",
				},
				{
					description:
						"<sh>Level 2:</> Increases special bait effects in Sea Angler by <dn>25%</>.",
				},
				{
					description:
						"<sh>Level 3:</> Reduces the Stamina of valuable and rare fish in Sea Angler by <dn>1</>.",
				},
				{
					description:
						"<sh>Level 4:</> Increases the daily high-value order limit in the Fish Market in Sea Angler by <dn>1</>.",
				},
				{
					description:
						"<sh>Level 5:</> Reduces the Stamina of all fish in Sea Angler by <dn>1</>.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "Memory / Anchor",
			description: [
				{
					description:
						"<sh>Level 1:</> Increases the Teleport Anchor placement limit to <dn>2</>.",
				},
			],
			maxLvl: 1,
		},
	},
	levelStats: {
		hp: [1300, 3276, 4316, 5356, 6396, 7436, 8476, 9516, 10556, 11596, 12636, 13676, 14716, 15756],
		atk: [80, 156, 196, 236, 276, 316, 356, 396, 436, 476, 516, 556, 596, 636],
		def: [76, 192, 253, 313, 374, 435, 495, 556, 617, 678, 739, 800, 861, 921],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Piercing Insight",
				description: "Grants an additional <dn>40%</> Crime when attacking enemies with Warrant.",
			},
			{
				tier: 2,
				name: "Charge / Sin",
				description: "Ignores <dn>20%</> of the target's DEF when attacking enemies with Warrant.",
			},
			{
				tier: 3,
				name: "Emberflare",
				description: "Increases Crit DMG by <dn>30%</> for <dn>20</>s after casting Retribution. Resets the duration when triggered again.",
			},
			{
				tier: 4,
				name: "Drowning Tide",
				description: "Transfers Warrant to a nearby unmarked target and recalculates its duration when defeating a target with Warrant.",
			},
			{
				tier: 5,
				name: "Voidgaze",
				description: "Increases damage dealt to the target by <dn>20%</> when only <dn>1</> target with Warrant remains on the field.",
			},
			{
				tier: 6,
				name: "False Origin",
				description: "Immediately restores Crime to its cap after casting Retribution.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Justice / Truth",
				description: "Increases the skill level of Pursuit, Doubtmark, and Retribution by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Light / Daybreak",
				description: "Reduces the <el>Lakshana Resistance</> of enemies with Warrant by <dn>10%</>.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1071", xp: 1200, exclusive: true },
			{ giftId: "Figure_maskerrider_01_001", xp: 400 },
			{ giftId: "Figure_maskerrider_01_002", xp: 400 },
			{ giftId: "Furniture_Ornament_003", xp: 400 },
			{ giftId: "BigPoster003", xp: 200 },
			{ giftId: "Furniture_draw_004", xp: 200 },
			{ giftId: "Furniture_Gacha_Blue_002", xp: 200 },
			{ giftId: "Food_009", xp: 100 },
			{ giftId: "Food_091", xp: 100 },
			{ giftId: "Food_119", xp: 100 },
			{ giftId: "Food_139", xp: 100 },
			{ giftId: "Food_140", xp: 100 },
			{ giftId: "Furniture_Gacha_Blue_004", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1071", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1071", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1071", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1071", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1071", count: 1 }, { itemId: "Friendship_4_1071", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1071", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1071", count: 1 }, { itemId: "Fashion_character_1071_nighty", count: 1 }] },
		],
	},
}
