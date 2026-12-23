import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascWhispersSet,
	dressSleevesOfVanity,
	talentRoseSet,
	waterMoonPick,
} from "../items/materials"

export const linko: Character = {
	id: "linko",
	imageSrc: "linko.webp",
	name: "Linko",
	gender: "female",
	description:
		'A girl who can detect "frequencies" of all things, perceiving the world like no one else.',
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.ANIMA,
	arcType: EnumArcType.Plasma,
	ascensionMaterialSet: ascWhispersSet,
	ascensionBossMaterial: waterMoonPick,
	talentMaterialSet: talentRoseSet,
	talentBossMaterial: dressSleevesOfVanity,
	abilities: {
		basicAttack: {
			name: "Poltergeist CQC",
			description: [
				{
					section: "Basic Attack: Poltergeist CQC",
					description:
						"Casts Poltergeist CQC to perform up to <dn>5</> consecutive attacks, dealing <el>Anima DMG</>. Builds up Modulation points with each hit.\nCasts Full-Frequency Pulse to consume Modulation points and enhance the triggered Synced Strike.",
				},
				{
					section: "Basic Attack: Spectral Smack",
					description:
						"Hold Basic Attack during Poltergeist CQC to make Linko strike the current target with both palms, dealing <el>Anima DMG</>.",
				},
				{
					section: "Basic Attack: Spectral Entrance",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Anima DMG</> in an area upon impact. Increases DMG based on fall height by up to <dn>100%</>.",
				},
				{
					section: "Basic Attack: Spectral Rush",
					description:
						"Sends Xiaozhen to ambush the target every <dn>8</>s while Linko is off-field, causing Xiaozhen to attack once and inflict a Hit 'Em Here! mark.",
				},
				{
					section: "Critical Riposte: Ghosthand Counter",
					description:
						"Triggers when using Poltergeist CQC after a Critical Dodge. Charges toward the target, dealing <dn>4</> instances of <el>Anima DMG</> in an area and building up Modulation.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Full-Frequency Pulse",
			description: [
				{
					description:
						"Channels Esper Ability upon casting Full-Frequency Pulse, bombarding the target with ghost energy to deal up to <dn>4</> instances of <el>Anima DMG</> and calling Xiaozhen or an ally to perform a Synced Strike. Opens a selection wheel to choose Xiaozhen or an ally, then performs the selected character's Synced Strike, dealing DMG of the corresponding attribute. Grants this Synced Strike a DMG Bonus and consumes all accumulated Modulation, converting it into an additional DMG Bonus.\nBriefly pauses the battle timer while selecting the attacker and initiating the Synced Strike.\nReplaces an ally's position on the wheel with Xiaozhen if the ally is unable to act or is not on the team. Grants Xiaozhen's Synced Strike an additional DMG Bonus for each additional Xiaozhen on the wheel.\nEnable Auto-Cast Skills under \"Settings > System Features\" to have the first ally in the team perform Synced Strike by default.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Oversync",
			description: [
				{
					description:
						'Enters Overdrive upon casting Oversync, deploying a Resonance Field for a set duration and Syncing with up to <dn>3</> allies. Allows Redirect Skill to be pressed to call on Synced allies in sequence to perform Synced Strikes, up to <dn>3</> times. Deals <dn>1</> additional instance of <el>Anima Area DMG</> when a Synced Strike is performed within Resonance Field.\nEnds Overdrive when its duration expires or when Oversync is pressed again, releasing an overloaded noise burst that deals multiple instances of <el>Anima Area DMG</> and <dn>1</> instance of <el>Anima Burst DMG</> to all enemies within Resonance Field. Increases this <el>Anima Burst DMG</> based on the number of different debuffs on each target.\nExtends Resonance Field for a set duration after Overdrive ends. Counts Support Skills triggered by allies within Resonance Field as Synced Strikes, treats their DMG as Follow-up Attack DMG, and grants them the bonuses from Precision Tuning, Starlit Whispers, and The World Answers.\nEnable Auto-Cast Skills under "Settings > System Features" to have allies perform Synced Strikes in sequence by default.',
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Spectral Cross",
			description: [
				{
					description:
						"Strikes the target together with Xiaozhen, dealing <dn>1</> instance of <el>Anima DMG</> in an area.\nSummons an ally to perform a Synced Strike by breaking a Hit 'Em Here! mark, casting Full-Frequency Pulse, or casting Oversync. Scales Synced Strike's DMG Ratio with Spectral Cross's skill level.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Weakness Radar",
			description: [
				{
					description:
						"<sh>Hexed Enhancement:</> Increases the base DMG of additional Follow-up Attacks from Hexed to <dn>30%</> while Linko is on the team. Targets affected by Hexed take <dn>10%</> more Follow-up Attack DMG.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Precision Tuning",
			description: [
				{
					description:
						"Reduces the target's Esper Ability Resistance corresponding to the attribute of the character who triggers Synced Strike by <dn>8%</> for <dn>12</>s. Resistance Reduction effects for different attributes can coexist on the same target. Effects of the same attribute inflicted by Synced Strike do not stack. Resets the duration when triggered again.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Kitchen Magic",
			description: [
				{
					description:
						"<sh>Level 1:</> Linko increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 2:</> Linko reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> Linko increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 4:</> Linko reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Linko increases traffic by <dn>27</>.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "Show & Tell",
			description: [
				{
					description:
						"<sh>Level 1:</> Increases Fons Earnings from display cases in Going, Going, Gone! by <dn>10%</>.",
				},
				{
					description:
						"<sh>Level 2:</> Increases Fons Earnings from display cases in Going, Going, Gone! by <dn>5%</>.",
				},
			],
			maxLvl: 2,
		},
	},
	levelStats: {
		hp: [1280, 3226, 4250, 5274, 6298, 7322, 8346, 9370, 10394, 11418, 12442, 13466, 14490, 15514],
		atk: [82, 160, 201, 242, 283, 324, 365, 406, 447, 488, 529, 570, 611, 652],
		def: [76, 192, 253, 313, 374, 435, 495, 556, 617, 678, 739, 800, 861, 921],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "All Frequencies Live",
				description: "Reduces Spectral Rush's appearance interval by <dn>25%</> while Linko is off-field.",
			},
			{
				tier: 2,
				name: "Friendly Haunting",
				description: "Increases the DMG Ratio of Oversync's <el>Anima Burst DMG</> by <dn>30%</>.",
			},
			{
				tier: 3,
				name: "Across the Airwaves",
				description: "Resets Full-Frequency Pulse's cooldown upon casting Oversync.",
			},
			{
				tier: 4,
				name: "Starlit Whispers",
				description: "Deals <dn>1</> additional instance of <el>Anima DMG</> in an area each time a Synced Strike is triggered within Resonance Field. DMG Ratio at the current Oversync Skill Level: <dn>199.9%</>. Allows this attack to consume a Hit 'Em Here! mark and trigger a Synced Strike.",
			},
			{
				tier: 5,
				name: "Love, Loud and Clear",
				description: "Allows Synced Strikes triggered by Full-Frequency Pulse to trigger Cycle effects. Increases this Synced Strike's DMG by <dn>50%</> if the selected ally cannot trigger a Cycle with Linko.",
			},
			{
				tier: 6,
				name: "The World Answers",
				description: "Increases allies' Synced Strike Crit Rate by <dn>25%</> while Linko is on the team. Grants allies' Synced Strikes the Charge effect.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Shared Pulse",
				description: "Increases the skill levels of Spectral Cross, Full-Frequency Pulse, and Oversync by <dn>1</>. Increases Linko's ATK by <dn>20%</>.",
			},
			{
				tier: 6,
				name: "Perfect Reception",
				description: "Extends Resonance Field's duration by <dn>5</>s and increases all allies' Anima and <el>Incantation DMG</> by <dn>30%</> while it is active.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1072", xp: 1200, exclusive: true },
			{ giftId: "Furniture_Ornament_002", xp: 400 },
			{ giftId: "BigPoster004", xp: 200 },
			{ giftId: "Flower0009", xp: 200 },
			{ giftId: "Furniture_Gacha_Pink_002", xp: 200 },
			{ giftId: "Food_027", xp: 100 },
			{ giftId: "Food_093", xp: 100 },
			{ giftId: "Food_132", xp: 100 },
			{ giftId: "Food_141", xp: 100 },
			{ giftId: "Furniture_Gacha_Pink_005", xp: 100 },
			{ giftId: "SpecialGift_radio_room", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1072", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1072", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1072", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1072", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1072", count: 1 }, { itemId: "Friendship_4_1072", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1072", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1072", count: 1 }, { itemId: "Fashion_character_1072_nighty", count: 1 }] },
		],
	},
}
