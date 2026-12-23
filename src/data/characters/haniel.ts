import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascNumeralSet,
	dressSleevesOfVanity,
	nestGuardFragment,
	talentTarotSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const haniel: Character = {
	id: "haniel",
	imageSrc: "haniel.webp",
	name: "Haniel",
	gender: "female",
	description:
		"My dream is to become a beautiful high school girl who saves the world!",
	rarity: EnumRarity.Rare,
	element: EnumCharacterElement.PSYCHE,
	arcType: EnumArcType.Solid,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: nestGuardFragment,
	talentMaterialSet: talentTarotSet,
	talentBossMaterial: dressSleevesOfVanity,
	abilities: {
		basicAttack: {
			name: "Genesse Technique",
			description: [
				{
					section: "Basic Attack: Genesse Technique",
					description:
						"Fires magic projectiles and performs up to <dn>5</> consecutive attacks, dealing <el>Psyche DMG</>.",
				},
				{
					section: "Basic Attack: Paranormal Cannon",
					description:
						"Hold Basic Attack during the <dn>1st</> hit to charge, then fire <dn>a</> charged cannon forward.",
				},
				{
					section: "Basic Attack: Paranormal Entrance",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Psyche DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Ace Sweep",
					description:
						"Triggers when using Genesse Technique after a Critical Dodge. Being this slow will get us customer complaints, you know? Dodges the attack and fires a missile, dealing <dn>1</> instance of <el>Psyche DMG</>, and reducing Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Silent Moonlit Forest Guardian",
			description: [
				{
					description:
						"\"O owl of the quiet, moonlit forest depths, answer my call!\" Throws her portable speaker Hootie, dealing <el>Psyche DMG</> to an area.\nGrants the Team an ATK bonus based on Haniel's Base ATK while Hootie is active.\nGrants Hootie <dn>1</> stack of Four-Part Harmony when the current character attacks, up to <dn>1</> stack every <dn>0.5</>s. Accumulating <dn>4</> stacks of Four-Part Harmony triggers Ensemble, dealing <el>Psyche DMG</> to enemies in an area around Hootie.\nOnly <dn>1</> Hootie can exist at a time. Casting again refreshes Hootie's duration. Hootie remains when switching characters.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "A Melody Named Haniel",
			description: [
				{
					description:
						"Genesse Girls' Academy Paranormal Department! Assuming control! Releases an enhancement field centered on herself and gaining the Paranormal Ace effect for a period of time.\nGrants the Team an ATK bonus based on Haniel's Base ATK.\nTriggering Ensemble simultaneously triggers <dn>1</> additional Ensemble - Symphony effect around the character with increased DMG and range. Ensemble - Symphony does not grant Plot Armor for Haniel. When triggering Ensemble, the current active character's next attack deals additional damage for <dn>3</>s. Effect does not stack.\nWhile Paranormal Ace is active, Hootie's duration timer is paused until the end of the effect.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Easter Egg Time",
			description: [
				{
					description:
						"Don't be so boring! How about a little easter egg? Fires <dn>1</> magic projectile at the enemy, dealing <dn>1</> instance of <el>Psyche DMG</>.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "It's Friendship!",
			description: [
				{
					description:
						"<sh>Nova Enhancement:</> Allows all allies to drain ATK from the target when Nova ends. The target loses ATK equal to <dn>4%</> of Haniel's Base ATK, and each ally gains ATK equal to <dn>8%</> of Haniel's Base ATK. The total drain is capped at <dn>16%</> of Haniel's Base ATK, and the target cannot lose more than <dn>20%</> of their initial ATK. Restores both parties' stats upon exiting combat.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "It's Bond!",
			description: [
				{
					description:
						"Grants Haniel <dn>1</> stack of Plot Armor when the current character triggers Ensemble, increasing the ricochet cap of Paranormal Cannon. Grants <dn>1</> stack of Plot Armor <dn>per</> Ensemble trigger.\nGrants <dn>2</> stacks of Plot Armor <dn>per</> Ensemble trigger while Haniel is in Paranormal Ace state.\nCan accumulate up to <dn>4</> stacks of Plot Armor.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "A Pro on the Job",
			description: [
				{
					description:
						"<sh>Level 1:</> Haniel increases dish prices by an additional <dn>0.12</> Fons.",
				},
				{
					description:
						"<sh>Level 2:</> Haniel reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> Haniel increases dish prices by an additional <dn>0.12</> Fons.",
				},
				{
					description:
						"<sh>Level 4:</> Haniel reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Haniel increases dish prices by an additional <dn>0.18</> Fons.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1130, 2848, 3752, 4656, 5560, 6464, 7368, 8272, 9176, 10080, 10984, 11888, 12792, 13696],
		atk: [62, 121, 152, 183, 214, 245, 276, 307, 338, 369, 400, 431, 462, 493],
		def: [70, 176, 232, 288, 344, 400, 456, 512, 568, 624, 680, 736, 792, 848],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "New here! Genius transfer student reporting in!",
				description: "Increases Plot Armor's max stacks to <dn>6</> and raises Paranormal Cannon's ricochet limit to <dn>6</>.",
			},
			{
				tier: 2,
				name: "Legendary! The g'old back row window seat!",
				description: "Increases Hootie's duration by <dn>4</>s.",
			},
			{
				tier: 3,
				name: "Assemble! The hero team is formed!",
				description: "Increases Haniel's Crit Chance by <dn>20%</> while in Paranormal Ace state.",
			},
			{
				tier: 4,
				name: "Seaside! Beach episode!",
				description: "While in Paranormal Ace state, if Haniel triggers Ensemble, her next attack's additional DMG increases by <dn>100%</>.",
			},
			{
				tier: 5,
				name: "Crisis! Shattering trust!",
				description: "Increases Haniel's <el>Psyche DMG</> by <dn>30%</> while in Paranormal Ace state.",
			},
			{
				tier: 6,
				name: "Finale! For the coming dawn!",
				description: "Reduces Hootie's CD by <dn>4</>s.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Prequel",
				description: "Increases the skill level of Genesse Technique, Silent Moonlit Forest Guardian, and A Melody Named Haniel by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Sequel",
				description: "Increases the team's Crit DMG by <dn>12%</> while in the Paranormal Ace state.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Doll_amusementpark_spc006", xp: 400 },
			{ giftId: "Figure_eri_01_001", xp: 400 },
			{ giftId: "Figure_eri_01_002", xp: 400 },
			{ giftId: "Furniture_Gacha_eri_001", xp: 400 },
			{ giftId: "BigPoster001", xp: 200 },
			{ giftId: "BigPoster003", xp: 200 },
			{ giftId: "Flower0009", xp: 200 },
			{ giftId: "Furniture_Gacha_eri_002", xp: 200 },
			{ giftId: "Food_005", xp: 100 },
			{ giftId: "Food_006", xp: 100 },
			{ giftId: "Food_026", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1020", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1020", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1020", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1020", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1020", count: 1 }] },
		],
	},
}
