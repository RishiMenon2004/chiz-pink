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

export const mint: Character = {
	id: "mint",
	imageSrc: "mint.webp",
	name: "Mint",
	gender: "female",
	description:
		"If there was such a ranking, I'd probably hold the record for \"Most Times Tricked by Anomalies\" in the Containment Units…",
	rarity: EnumRarity.Rare,
	element: EnumCharacterElement.ANIMA,
	arcType: EnumArcType.Liquid,
	ascensionMaterialSet: ascSilhouetteSet,
	ascensionBossMaterial: aPageFromDelusionsShore,
	talentMaterialSet: talentRoseSet,
	talentBossMaterial: goodBoyStamp,
	abilities: {
		basicAttack: {
			name: "Perfect Containment",
			description: [
				{
					section: "Basic Attack: Perfect Containment",
					description:
						"Wields her weapon and performs up to <dn>5</> consecutive attacks, dealing <el>Anima DMG</>.",
				},
				{
					section: "Basic Attack: Justice from Above",
					description:
						"Wields her weapon in the air and plunges, dealing <dn>1</> instance of <el>Anima DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Caramel Crisp",
					description:
						"Triggers when using Perfect Containment after a Critical Dodge. Leaps up to dodge an attack, seizes the enemy's opening, and swiftly swings her weapon, dealing <dn>1</> instance of <el>Anima DMG</> to an area and reducing Break.",
				},
				{
					section: "Basic Attack: Minty Whirlwind",
					description:
						"Hold Basic Attack to make Mint dance and spin, forming a tornado that continuously drains Stamina and deals continuous <el>Anima DMG</> to surrounding enemies.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Super Claws",
			description: [
				{
					description:
						"Time to cool things down! Dashes forward, then returns to her original position, dealing <dn>2</> instances of AoE <el>Anima DMG</> to enemies along the path.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Thunderous Whirlwind Slash",
			description: [
				{
					description:
						"Are you ready! Channels the surrounding wind into her dual blades, transforming them into wind blades that deal multiple instances of <el>Anima DMG</> to an area. Lands with a final hit that deals massive <el>Anima DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Invincible Tornado Slash",
			description: [
				{
					description:
						"Perfect finishing work from an elite member! Charges and leaps into the air, performing a penetrating attack on enemies, dealing <dn>1</> instance of <el>Anima DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Transform! Super Mint!",
			description: [
				{
					description:
						"<sh>Blossom Enhancement:</> Expands Vita Pistils' damage area on hit.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Bingo! We're Done Here!",
			description: [
				{
					description:
						"While Mint is on the field, her DEF is increased by <dn>20%</> and her resistance to Interruptions is increased by <dn>30%</>.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Mint Tornado",
			description: [
				{
					description:
						"<sh>Level 1:</> Mint increases dish prices by an additional <dn>0.12</> Fons.",
				},
				{
					description:
						"<sh>Level 2:</> Mint reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> In Owner's Selection, tips increase with each combo. Up to <dn>5</> times per combo.",
				},
				{
					description:
						"<sh>Level 4:</> Mint reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Mint increases dish prices by an additional <dn>0.18</> Fons.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1000, 2520, 3320, 4120, 4920, 5720, 6520, 7320, 8120, 8920, 9720, 10520, 11320, 12120],
		atk: [75, 146, 184, 222, 259, 296, 334, 372, 409, 446, 484, 522, 559, 596],
		def: [60, 151, 199, 247, 295, 343, 391, 439, 487, 535, 583, 631, 679, 727],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Task Force Operation",
				description: "Resets the cooldown of Ultimate: Super Claws when Caramel Crisp hits an enemy. Triggers once every <dn>3</>s.",
			},
			{
				tier: 2,
				name: "Re-examination",
				description: "Redirect Skill: Ultimate: Super Claws damage increases by <dn>40%</>.",
			},
			{
				tier: 3,
				name: "Attendance Bonus",
				description: "When any character triggers Blossom or Hexed against an enemy, Mint's ATK is increased by <dn>15%</> for <dn>15</>s.",
			},
			{
				tier: 4,
				name: "Lunch Break",
				description: "Increases Mint's Crit Chance by <dn>12%</> when dealing damage to the last enemy on the field.",
			},
			{
				tier: 5,
				name: "First Instinct",
				description: "After casting Redirect Skill: Ultimate: Super Claws, Mint's CRIT DMG increases by <dn>25%</> for <dn>6</>s.",
			},
			{
				tier: 6,
				name: "Elite Member",
				description: "Mint deals <dn>15%</> increased damage to targets below <dn>40%</> HP.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Minty Bubble Tea",
				description: "Increases the skill level of Perfect Containment, Ultimate: Super Claws, and Ultimate: Thunderous Whirlwind Slash by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Fluffy Mousse",
				description: "Grants an additional <dn>2</> Cycle Energy after successfully casting Ultimate: Super Claws.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Doll_amusementpark_spc004", xp: 400 },
			{ giftId: "Figure_eri_01_001", xp: 400 },
			{ giftId: "Figure_eri_01_002", xp: 400 },
			{ giftId: "Furniture_Gacha_eri_001", xp: 400 },
			{ giftId: "Flower0010", xp: 200 },
			{ giftId: "SmallPoster006", xp: 200 },
			{ giftId: "Food_017", xp: 100 },
			{ giftId: "Food_033", xp: 100 },
			{ giftId: "Food_063", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1019", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1019", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }, { itemId: "Furniture_draw_0036_KV_solo", count: 1 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }, { itemId: "Friendship_3_1019", count: 1 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1019", count: 1 }, { itemId: "Likeprice_1019_0", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1019", count: 1 }, { itemId: "Friendship_4_1019", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1019", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1019", count: 1 }, { itemId: "Fashion_character_1019_nighty", count: 1 }] },
		],
	},
}
