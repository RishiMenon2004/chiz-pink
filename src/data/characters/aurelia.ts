import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascDelusionsSet,
	goodBoyStamp,
	nestGuardFragment,
	talentRoseSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const aurelia: Character = {
	id: "aurelia",
	imageSrc: "aurelia.webp",
	name: "Aurelia",
	gender: "female",
	description:
		"A fun fact about Hethereau, thanks to meeting Aurelia: cruising the streets on a jellyfish isn't a traffic violation.",
	rarity: EnumRarity.Rare,
	element: EnumCharacterElement.PSYCHE,
	arcType: EnumArcType.Plasma,
	ascensionMaterialSet: ascDelusionsSet,
	ascensionBossMaterial: nestGuardFragment,
	talentMaterialSet: talentRoseSet,
	talentBossMaterial: goodBoyStamp,
	abilities: {
		basicAttack: {
			name: "Cappella",
			description: [
				{
					section: "Basic Attack: Legato",
					description:
						"Sing smoothly and naturally! Wields her weapon and performs up to <dn>4</> consecutive attacks, dealing <el>Psyche DMG</>.",
				},
				{
					section: "Basic Attack: Staccato",
					description:
						'Sing loudly and fully! Hold Dodge while moving to ride a jellyfish, sprinting at high speed for the duration. Generates a jellyfish blast at intervals when targets are nearby, dealing <el>Psyche DMG</>.\nPerforms a special Dodge in this state, and "Critical Dodge Riposte: Syncopation" automatically fires four jellyfish blasts.\nEnds automatically when stamina drops below a certain amount.',
				},
				{
					section: "Basic Attack: Portamento",
					description:
						"Sing clearly and beautifully! Wields the weapon mid-air and plunges, dealing <dn>1</> instance of <el>Psyche DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Syncopation",
					description:
						"Triggers when casting Legato after a Critical Dodge.\nThink you can handle my rhythm? Wields her weapon to deal <dn>1</> instance of <el>Psyche DMG</> to an area and reduces Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Cadenza Aria",
			description: [
				{
					description:
						"Transform the everyday into a rainbow melody and let it roar across the skyline. Deals <dn>1</> instance of AoE <el>Psyche DMG</> and enters the Cadenza state for <dn>12</>s.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Canon Chorus",
			description: [
				{
					description:
						"Let's play the next verse together. Gathers nearby jellyfish, dealing <dn>6</> instances of AoE <el>Psyche DMG</> and slightly pulling targets together.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Dissonance",
			description: [
				{
					description:
						"True command means never mistaking the timing. Commands the jellyfish to strike, dealing <dn>1</> instance of AoE <el>Psyche DMG</> on hit.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Harmonics",
			description: [
				{
					description:
						"<sh>Nova Enhancement:</> Deals <dn>3</> instances of <el>Psyche DMG</> to the target after their Nova status ends, each equal to <dn>50%</> of ATK.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Crescendo",
			description: [
				{
					description:
						"Increases Aurelia's ATK by <dn>1%</> for <dn>5</>s when a jellyfish blast hits a target, up to <dn>10</> stacks.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Perfect Fit",
			description: [
				{
					description:
						"<sh>Level 1:</> Aurelia increases dish prices by an additional <dn>0.12</> Fons.",
				},
				{
					description:
						"<sh>Level 2:</> Aurelia increases traffic by <dn>1%</> for every <dn>2</> Beverage tag on dishes.",
				},
				{
					description:
						"<sh>Level 3:</> In Owner's Selection, customers leave additional tips upon departure.",
				},
				{
					description:
						"<sh>Level 4:</> Aurelia reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Aurelia increases traffic by <dn>1.5%</> for every <dn>2</> Beverage tags on dishes.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [980, 2470, 3254, 4038, 4822, 5606, 6390, 7174, 7958, 8742, 9526, 10310, 11094, 11878],
		atk: [76, 148, 186, 224, 262, 300, 338, 376, 414, 452, 490, 528, 566, 604],
		def: [60, 151, 199, 247, 295, 343, 391, 439, 487, 535, 583, 631, 679, 727],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Futuristic Prelude",
				description: "Increases Crit Rate by <dn>15%</> while in the Cadenza state.",
			},
			{
				tier: 2,
				name: "Unique Melody",
				description: "Enters the Cadenza state for <dn>5</>s after a successful Critical Dodge or casting Dissonance. Extends the duration by <dn>5</>s if the state's already active. The Cadenza state lasts for up to <dn>12</>s.",
			},
			{
				tier: 3,
				name: "Trio Rest",
				description: "Increases Canon Chorus DMG by <dn>20%</> while in the Cadenza state.",
			},
			{
				tier: 4,
				name: "Staff Gap",
				description: "Increases Aurelia's DEF by <dn>20%</> when casting Staccato.",
			},
			{
				tier: 5,
				name: "Simple Melody",
				description: "Increases Canon Chorus's Crit Rate by <dn>15%</>.",
			},
			{
				tier: 6,
				name: "Bygone Fugue",
				description: "Increases the maximum stacks of Crescendo to <dn>20</>. Grants <dn>10</> Crescendo stacks after casting Cadenza Aria.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Universal Harmony",
				description: "Increases the skill levels of Cappella, Cadenza Aria, and Canon Chorus by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Shared Melody",
				description: "Increases all allies' <el>Psyche DMG</> by <dn>8%</> for <dn>15</>s when entering the Cadenza state or when its duration is extended. Resets the duration when reapplied.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Furniture_draw_006", xp: 400 },
			{ giftId: "Furniture_Light_002", xp: 400 },
			{ giftId: "BigPoster004", xp: 200 },
			{ giftId: "Flower0002", xp: 200 },
			{ giftId: "Flower0009", xp: 200 },
			{ giftId: "Food_009", xp: 100 },
			{ giftId: "Food_078", xp: 100 },
			{ giftId: "Food_103", xp: 100 },
			{ giftId: "Food_137", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1070", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1070", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1070", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1070", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1070", count: 1 }] },
		],
	},
}
