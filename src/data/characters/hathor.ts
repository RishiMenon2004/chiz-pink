import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascDelusionsSet,
	colorfulTicketStub,
	goodBoyStamp,
	talentHeartSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const hathor: Character = {
	id: "hathor",
	imageSrc: "hathor.webp",
	name: "Hathor",
	gender: "female",
	description:
		"An efficient courier who enjoys creating comprehensive task schedules and strictly executing them to completion.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.LAKSHANA,
	arcType: EnumArcType.Plasma,
	ascensionMaterialSet: ascDelusionsSet,
	ascensionBossMaterial: colorfulTicketStub,
	talentMaterialSet: talentHeartSet,
	talentBossMaterial: goodBoyStamp,
	abilities: {
		basicAttack: {
			name: "Rapid Delivery",
			description: [
				{
					section: "Basic Attack: Rapid Delivery",
					description:
						"Displays superior martial arts, performing up to <dn>5</> consecutive attacks, dealing <el>Lakshana DMG</>.",
				},
				{
					section: "Basic Attack: Final Dispatch",
					description:
						"Plunges from the air, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Basic Attack: To The Skies",
					description:
						"Hold Basic Attack to trigger. Sweeps around the target at high speed to knock them up, then restrains and plunges, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area on impact. Performs Final Dispatch if the target cannot be knocked up.",
				},
				{
					section: "Critical Riposte: Zero-Error Operation",
					description:
						"Triggers when using Rapid Delivery after a Critical Dodge. Launches a lightning-fast counterattack, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area, reducing Break, and gaining Express Delivery Power on hit (up to <dn>1</> stack every <dn>5</>s).",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Aerial Command",
			description: [
				{
					section: "Redirect Skill: Aerial Command",
					description:
						"Target locked, time to wrap this up quickly. Leaps into the air and slashes the target in front with wings, gaining <dn>2</> stacks of Express Delivery Power.\nHold to enter charge status, increasing the power of Aerial Command and inflicting targets in range with Five-Star Tracking effect. The charge lasts up to <dn>5</>s, during which Hathor constantly deals AoE <el>Lakshana DMG</> while the skill range gradually expands. The effect ends when the skill button is released, concluding the charging phase.\n<sh>Five-Star Tracking</>\nLasts for <dn>5</>s. Grants <dn>3</> stacks of Express Delivery Power when the target attacks or hits Hathor or an ally during this time.",
				},
				{
					section: "Redirect Skill: Cyclone Strike",
					description:
						"Consumes Express Delivery Power to cast this skill while in Emergency Delivery status. Summons a motorcycle of thorns and unleashes a rapid combo on the target. Increases DEF while the skill is active.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Rider Express",
			description: [
				{
					description:
						"Get out of the way. Summons a motorcycle made of thorns and circles around targets, charging at enemies ahead with increased speed. Launches into the air and dive-bombs the ground, dealing <dn>1</> instance of <el>Lakshana DMG</> to an area.\nEnters <sh>Emergency Delivery</> state for a period after skill activation and stops gaining Express Delivery Power. Upgrades Aerial Command to Cyclone Strike in this state. Increases Movement Speed and grants ATK bonus based on Express Delivery Power stacks. Ends <sh>Emergency Delivery</> state immediately when switching characters during this period.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Impact Point Designation",
			description: [
				{
					description:
						"The time has come. Strikes from the air, kicking the target to trigger an impact, dealing <dn>2</> instances of <el>Lakshana DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Delay Warning",
			description: [
				{
					description:
						"<sh>Remora Enhancement:</> Extends the target's Remora duration to <dn>12</>s and increases Crit Rate by <dn>10%</> when the whole team attack a target affected by Remora.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Efficiency Boost",
			description: [
				{
					description:
						"Grants <dn>1</> stack of Express Delivery Power after defeating a target.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Elite Courier",
			description: [
				{
					description:
						"<sh>Level 1:</> Increases delivery points for City Delivery by <dn>2</> per day.",
				},
				{
					description:
						"<sh>Level 2:</> Increases customer satisfaction for City Delivery by an additional <dn>10</> points.",
				},
				{
					description:
						"<sh>Level 3:</> Increases delivery points for City Delivery by <dn>2</> per day.",
				},
				{
					description:
						"<sh>Level 4:</> Increases customer satisfaction for City Delivery by an additional <dn>10</> points.",
				},
				{
					description:
						"<sh>Level 5:</> Hathor can help complete <dn>1</> City Delivery per day and directly obtain the rewards.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1320, 3326, 4382, 5438, 6494, 7550, 8606, 9662, 10718, 11774, 12830, 13886, 14942, 15998],
		atk: [81, 158, 199, 239, 279, 320, 361, 401, 441, 482, 523, 563, 603, 644],
		def: [73, 184, 242, 300, 359, 418, 476, 534, 593, 652, 710, 768, 826, 884],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Elite Courier",
				description: "Holding the Redirect Skill button for the first time in battle grants <dn>6</> stacks of Express Delivery Power.",
			},
			{
				tier: 2,
				name: "Thorn Dominion",
				description: "Grants Hathor Express Delivery Power when Excellent Rating Lock and Five-Star Tracking naturally expire.",
			},
			{
				tier: 3,
				name: "Lost Wings",
				description: "Hathor deals <dn>15%</> increased damage to non-Boss targets.",
			},
			{
				tier: 4,
				name: "Engine Resonance",
				description: "Increases the Crit Chance of the next Cyclone Strike by <dn>25%</> each time Cyclone Strike is successfully cast while in Emergency Delivery state. This effect is cleared when the current Emergency Delivery state ends.",
			},
			{
				tier: 5,
				name: "Regular Sandwich",
				description: "Increases damage against targets by <dn>1%</> for <dn>every</> stack of Express Delivery Power gained. This effect stacks up to <dn>15%</> and is removed upon leaving combat.",
			},
			{
				tier: 6,
				name: "Daily Life Walkthrough",
				description: "Increases Crit DMG by <dn>30%</> while in Emergency Delivery state.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Doubled Capacity",
				description: "Increases the skill level of Rapid Delivery, Aerial Command, and Rider Express by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Unhindered Passage",
				description: "Ignores <dn>10%</> of the target's DEF while in Emergency Delivery state.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "Furniture_Ornament_003", xp: 400 },
			{ giftId: "Flower0001", xp: 200 },
			{ giftId: "Furniture_draw_002", xp: 200 },
			{ giftId: "Food_003", xp: 100 },
			{ giftId: "Food_092", xp: 100 },
			{ giftId: "Food_094", xp: 100 },
			{ giftId: "Food_129", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1025", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }, { itemId: "Furniture_draw_0037_KV_solo", count: 1 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1025", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1025", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1025", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1025", count: 1 }] },
		],
	},
}
