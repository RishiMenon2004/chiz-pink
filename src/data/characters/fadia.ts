import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascSilhouetteSet,
	dressSleevesOfVanity,
	talentHeartSet,
	waterMoonPick,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const fadia: Character = {
	id: "fadia",
	imageSrc: "fadia.webp",
	name: "Fadia",
	gender: "female",
	description:
		"A dangerous yet captivating ETD member who represents the director's unpredictable hiring standards.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.PSYCHE,
	arcType: EnumArcType.Condensate,
	ascensionMaterialSet: ascSilhouetteSet,
	ascensionBossMaterial: waterMoonPick,
	talentMaterialSet: talentHeartSet,
	talentBossMaterial: dressSleevesOfVanity,
	abilities: {
		basicAttack: {
			name: "Wordless Rejection",
			description: [
				{
					section: "Wordless Rejection",
					description:
						"Swings her cross shield and performs up to <dn>5</> consecutive attacks, dealing <el>Psyche DMG</>.",
				},
				{
					section: "All Eyes on Me",
					description:
						"When Fadia's current HP is greater than <dn>1</>, she redirects a portion of damage taken by her teammates to herself before any shield mitigation is applied. Redirected damage cannot be further redistributed.\nOnce Fadia's current HP drops to <dn>1</>, she ceases to redirect damage. At this point, if Fadia receives damage, she will share it with surviving teammates before any shield mitigation, and will absorb the remaining damage herself.",
				},
				{
					section: "Falling Contempt",
					description:
						"Swings her cross shield in the air and plunges, dealing <dn>1</> instance of <el>Psyche DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Evasion Trigger",
					description:
						"Triggers when casting Wordless Rejection after a Critical Dodge. Charges toward the target at high speed and deals <dn>1</> instance of <el>Psyche DMG</> to an area, reducing Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Existence",
			description: [
				{
					description:
						"Come, have a taste of this. Deals <dn>1</> instance of <el>Psyche DMG</> to an area and inflicts Destructive Experience on the enemy with the highest Max HP in the area for a period.\nDuring the duration, when Fadia takes damage, the target shares a percentage of the damage taken.\nDestructive Experience ends when the duration expires, when the Redirection DMG taken by the target reaches its cap, or when the target and Fadia leave combat.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Agony to Euphoria",
			description: [
				{
					description:
						"Without pain, life closes in on itself. Enters Lilith state, dealing <dn>6</> instances of Mental DMG and restoring HP. Recasts Wordless Rejection while in Lilith state to perform up to <dn>5</> follow-up attacks, each dealing Mental DMG.\nFully restores the energy of Agony to Euphoria when lost HP reaches the <sh>Destructive Threshold</>. Increases the damage and HP restored by Agony to Euphoria when it is cast with lost HP greater than or equal to the <sh>Destructive Threshold</>.\nExits Lilith state when the duration ends, all <dn>5</> follow-up attacks are performed, characters are switched, or other skills of Fadia are used.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Outsider",
			description: [
				{
					description:
						"Swings her cross shield, dealing <dn>1</> instance of <el>Psyche DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Furnace of Guilt",
			description: [
				{
					description:
						"<sh>Nova Enhancement:</> Allows all allies to drain Max HP from the target when Nova ends. The target loses Max HP equal to <dn>200%</> of Fadia's base Max HP, and each ally gains Max HP equal to <dn>10%</> of Fadia's base Max HP. Total drained cannot exceed <dn>50%</> of Fadia's base Max HP. Restores both parties' stats upon exiting combat.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Denial and Plunder",
			description: [
				{
					description:
						"Like a baby yearning for nourishment from mommy. When Fadia is in the team, increases team max HP by <dn>10%</>.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Good Driving",
			description: [
				{
					description:
						"<sh>Level 1:</> Grants an additional <dn>1000</> Fons in tips for each order in Swift Cab.",
				},
				{
					description:
						"<sh>Level 2:</> In Swift Cab, final satisfaction for orders is increased by an additional <dn>25</> points.",
				},
				{
					description:
						"<sh>Level 3:</> Grants an additional <dn>1000</> Fons in tips for each order in Swift Cab.",
				},
				{
					description:
						"<sh>Level 4:</> In Swift Cab, final satisfaction for orders is increased by an additional <dn>25</> points.",
				},
				{
					description:
						"<sh>Level 5:</> In Swift Cab, the satisfaction cap for each customer is increased by <dn>50</> points.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1410, 3553, 4681, 5809, 6937, 8065, 9193, 10321, 11449, 12577, 13705, 14833, 15961, 17089],
		atk: [75, 146, 184, 222, 259, 296, 334, 372, 409, 446, 484, 522, 559, 596],
		def: [75, 189, 249, 309, 369, 429, 489, 549, 609, 669, 729, 789, 849, 909],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Apostate",
				description: "Fadia's damage redirect ratio is increased to <dn>75%</>.",
			},
			{
				tier: 2,
				name: "Instinct",
				description: "Increases the damage ratio enemies take through Destructive Experience to <dn>600%</> and raises its damage cap to <dn>25%</> of Fadia's Max HP. Deals immediate damage equal to the difference between the damage already taken and the damage cap when Destructive Experience is removed.",
			},
			{
				tier: 3,
				name: "Curser of Blessings",
				description: "Upon entering combat, Fadia increases her base Max HP by <dn>30%</>. After leaving combat, she loses the increased Max HP.",
			},
			{
				tier: 4,
				name: "Breaker of Taboos",
				description: "Increases Fadia's healing ratio to <dn>30%</> of Max HP while in Lilith form. Further increases the healing ratio to <dn>60%</> of Max HP when her lost HP is greater than or equal to the <sh>Destructive Threshold</>.",
			},
			{
				tier: 5,
				name: "Survivor of Death",
				description: "Increases Fadia's CRIT Rate by <dn>50%</> while in Lilith state.",
			},
			{
				tier: 6,
				name: "Bringer of Love and Death",
				description: "Inflicts Destructive Experience on up to <dn>10</> targets within range. Each Destructive Experience's duration and damage cap are calculated individually.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "The Disrespecting Saint",
				description: "Increases the skill level of Wordless Rejection, Existence, and Agony to Euphoria by <dn>1</>.",
			},
			{
				tier: 6,
				name: "The Unified Saint",
				description: "Grants all team members <dn>10%</> ATK while Fadia is on the team.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Furniture_FlowerPot_005", xp: 400 },
			{ giftId: "Flower0000", xp: 200 },
			{ giftId: "Furniture_draw_005", xp: 200 },
			{ giftId: "Food_011", xp: 100 },
			{ giftId: "Food_060", xp: 100 },
			{ giftId: "Food_085", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1039", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1039", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }, { itemId: "Friendship_3_1039", count: 1 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1039", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1039", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1039", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1039", count: 1 }, { itemId: "Fashion_character_1039_nighty", count: 1 }] },
		],
	},
}
