import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascSilhouetteSet,
	hollowflowerSeed,
	talentBirdSet,
	tearOfTheSea,
} from "../items/materials"

export const elyms: Character = {
	id: "elyms",
	imageSrc: "elyms.webp",
	name: "Elyms",
	gender: "female",
	description:
		"Beep-beep~ Remember to stay in touch with your good friends!",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.COSMOS,
	arcType: EnumArcType.Solid,
	ascensionMaterialSet: ascSilhouetteSet,
	ascensionBossMaterial: tearOfTheSea,
	talentMaterialSet: talentBirdSet,
	talentBossMaterial: hollowflowerSeed,
	abilities: {
		basicAttack: {
			name: "Instant Glitch",
			description: [
				{
					section: "Instant Glitch",
					description:
						"A longing for an immediate response.\nElyms's connection has varying levels of Connection Strength. Controls the Dreamworn Terminal to perform up to five consecutive attacks when she is at the Weak Connection level, dealing <el>Cosmos DMG</>.\nAllows Elyms to activate Intermittent Existence directly for a short time after performing the final instance of Instant Glitch.",
				},
				{
					section: "Crosstalk",
					description:
						"A regret that time cannot fade.\nControls the Dreamworn Terminal to perform up to three consecutive attacks when she is at the Medium Connection or Strong Connection level, dealing <el>Cosmos DMG</>.\nAllows Goodbye to You to be activated directly for a limited time after Elyms performs the final instance of Crosstalk while in Medium Connection or Strong Connection.",
				},
				{
					section: "Interference",
					description:
						"It's still a little blurry…\nHold Basic Attack during Instant Glitch while she is at Weak Connection level to trigger Interference, dealing <el>Cosmos DMG</>.",
				},
				{
					section: "Memory Anchor",
					description:
						"Let's… remember it once more…\nPress Aim at any Connection Strength level to cast Memory Anchor, dealing <el>Cosmos DMG</>.",
				},
				{
					section: "Falling Dream",
					description:
						"Falling in a dream once again.\nPress Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Cosmos DMG</> to an area upon impact. Increases DMG based on fall height, by up to <dn>100%</>.",
				},
				{
					section: "Okay! Shake on It!",
					description:
						"High five! Fist bump! Friends for life!\nTriggers when pressing Basic Attack after performing a Critical Dodge, dealing <el>Cosmos DMG</>.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Counting Electric Sheep",
			description: [
				{
					section: "The Ones Who Left",
					description:
						"Like the one yet to arrive.\nControls the Dreamworn Terminal, dealing <el>Cosmos DMG</> to targets in an area.\nAllows Elyms to cast Intermittent Existence directly within a limited time after casting this skill while at Weak Connection.",
				},
				{
					section: "Intermittent Existence",
					description:
						"Continuity is the past pressing ever forward, slowly eroding the future.\nDeals <el>Cosmos DMG</> to targets in an area. Increases her Connection Strength from Weak Connection to Medium Connection after casting Intermittent Existence at Weak Connection. Automatically switches Do You Get Deja Vu between its AoE and single-target forms based on the number of targets within range.\nGrants Optical Illusion for a limited time when her Connection Strength increases from Weak Connection to Medium Connection.",
				},
				{
					section: "Goodbye to You",
					description:
						"The unknown world is a midsummer mirage, and even you are a distant phantom.\nAllows Elyms to activate Goodbye to You directly for a short time after performing the final instance of Crosstalk at Medium Connection or Strong Connection.\nDeals <el>Cosmos DMG</> to targets in an area. Consumes all existing Optical Illusion stacks when cast, increasing this skill's DMG Ratio based on the number consumed.\nAfter casting, advances her Connection Strength to Strong Connection if she is in Medium Connection. Automatically scans nearby targets and switches her Ultimate between its AoE and single-target forms based on the number detected.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Do You Get Deja Vu",
			description: [
				{
					description:
						"The ordinary moments of our lives may be miracles still unfolding.\nWhose fleeting shadow will you glimpse in a scene from yesterday?\n\nFeatures both single-target and AoE forms.\nDefaults to the AoE form at Weak Connection.\nAt Medium Connection or Strong Connection, automatically switches between the two forms based on the target-scan results of the Intermittent Existence, Goodbye to You, and I'm Here while she is active.\nThe DMG Ratio of Do You Get Deja Vu is determined by her Connection Strength at the time of casting. After casting or leaving combat, her Connection Strength resets to Weak Connection.\n\nGrants the whole team an ATK Bonus based on her Base ATK after casting Do You Get Deja Vu, increasing their Follow-up Attack DMG for a limited time.\nGrants the <sh>On the Line</> buff. While this buff is active, <sh>Remembrance</> automatically triggers as a coordinated attack if Elyms is off-field.\n<sh>Remembrance</> takes the same single-target or AoE form as the preceding Do You Get Deja Vu, with its DMG Ratio determined by her Connection Strength when that skill was cast.\nDMG dealt by <sh>Remembrance</> counts as Follow-up Attack DMG.\nThe <sh>On the Line</> buff ends when <sh>Remembrance</> reaches its use limit.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "I'm Here",
			description: [
				{
					description:
						"Online! Controls the Dreamworn Terminal, dealing <el>Cosmos DMG</>.\nUpgrades her Weak Connection state to Medium Connection after casting I'm Here while she is active. Checks the number of targets within a certain range and automatically switches Do You Get Deja Vu between its single-target and AoE forms accordingly.\nGrants the Optical Illusion for a limited time when Weak Connection is upgraded to Medium Connection.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Relay Node",
			description: [
				{
					description:
						"<sh>Charge Enhancement:</> Increases the whole team's <el>Cosmos DMG</> by <dn>3.75%</> for <dn>30</>s whenever the active character gains Ultimate Energy, up to <dn>8</> stacks. Resets the duration when triggered again.\n<sh>Remora Enhancement:</> Causes Elyms to reapply Remora to the same target after <dn>7.5</>s whenever an ally applies Remora. Triggers at most once every <dn>7</>s. Remora applied this way cannot trigger this effect again.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Pity System",
			description: [
				{
					description: "Increases her Crit DMG by <dn>10%</>.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Social Network",
			description: [
				{
					description:
						"<sh>Level 1:</> Increases the satisfaction rating for driver-delivered orders by <dn>5</> while Elyms is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 2:</> Increases the maximum number of partner drivers by <dn>1</> while Elyms is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 3:</> Increases the satisfaction rating for driver-delivered orders by <dn>5</> while Elyms is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 4:</> Increases the maximum number of partner drivers by <dn>1</> while Elyms is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 5:</> Increases the number of drivers you can dispatch at once by <dn>1</> while Elyms is assigned as a Logistics Assistant at the Logistics Hub.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "Social Connections",
			description: [
				{
					description:
						"<sh>Level 1:</> Going, Going, Gone!: Reduces the collectible cost of the <dn>1</>st furniture exchange at the Collection Showcase by <dn>1</>. (Resets each exchange cycle.)",
				},
				{
					description:
						"<sh>Level 2:</> Effect Changes - Going, Going, Gone!: Reduces the collectible cost of the first <dn>2</> furniture exchanges at the Collection Showcase by <dn>1</>. (Resets each exchange cycle.)",
				},
			],
			maxLvl: 2,
		},
	},
	levelStats: {
		hp: [1270, 3200, 4216, 5232, 6248, 7264, 8280, 9296, 10312, 11328, 12344, 13360, 14376, 15392],
		atk: [83, 162, 204, 245, 286, 328, 370, 411, 452, 494, 536, 577, 618, 660],
		def: [75, 189, 249, 309, 369, 429, 489, 549, 609, 669, 729, 789, 849, 909],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "404: Island Out of Reach",
				description: "Increases the whole team's Crit DMG by <dn>10%</> for <dn>20</>s for each <dn>1</> stack of Optical Illusion consumed before casting Do You Get Deja Vu. Clears the accumulated count of consumed Optical Illusion stacks and refreshes the buff's effect and duration when triggered again.",
			},
			{
				tier: 2,
				name: "200: Nodes Connected",
				description: "Increases the DMG Ratio of Do You Get Deja Vu by <dn>30%</>.\nWhen casting Goodbye to You, its DMG ignores <dn>5%</> of the target's DEF per <dn>1</> stack of Optical Illusion consumed.",
			},
			{
				tier: 3,
				name: "504: Gateway Timeout",
				description: "Grants <dn>3</> stacks of Optical Illusion when Connection Strength increases from Medium Connection to Strong Connection.\nAllows Optical Illusion to be stacked, up to <dn>4</> stacks.",
			},
			{
				tier: 4,
				name: "302: Wish Redirected",
				description: "Increases the whole team's Crit DMG by <dn>20%</> while Elyms is on the team and alive.",
			},
			{
				tier: 5,
				name: "304: Nothing Has Changed",
				description: "Increases the DMG Ratio of The Ones Who Left by <dn>100%</>.\nSets Elyms's Cycle Energy to <dn>100</> upon entering battle. Cooldown: <dn>30</>s. Triggers only <dn>once</> per battle.",
			},
			{
				tier: 6,
				name: "301: Moved Permanently",
				description: "Increases Elyms's Follow-up Attack DMG by <dn>25%</> for <dn>20</>s per <dn>1</> stack of Optical Illusion consumed before casting Do You Get Deja Vu. Clears the accumulated count of consumed Optical Illusion stacks and refreshes the buff's effect and duration when triggered again.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "For Auld Lang Syne, My Dear",
				description: "Increases the skill level of Elyms's Basic Attack, Redirect Skill, and Ultimate by <dn>1</>. Increases Connection Strength directly to Strong Connection after casting I'm Here or Intermittent Existence while at Weak Connection.\nTriggers the effects of advancing from Weak Connection to Medium Connection, followed by those of advancing from Medium Connection to Strong Connection. Allows Elyms to cast Goodbye to You immediately when Connection Strength increases to Strong Connection.",
			},
			{
				tier: 6,
				name: "Until Next Time, New Friend",
				description: "Allows DMG dealt by all team members to ignore <dn>12%</> of the target's All Resistances while Elyms is alive and on the team.\nDeals <dn>1</> additional instance of <el>Cosmos DMG</> when the final instance of Goodbye to You hits a target, provided the skill consumed Optical Illusion. At the current level of Counting Electric Sheep, this additional hit's DMG Ratio is <dn>335.8%</> per Optical Illusion<dn> stack consumed</>.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1090", xp: 1200, exclusive: true },
			{ giftId: "Furniture_draw_008", xp: 400 },
			{ giftId: "Furniture_Light_003", xp: 400 },
			{ giftId: "Furniture_Ornament_031", xp: 400 },
			{ giftId: "Furniture_Ornament_038", xp: 400 },
			{ giftId: "Flower0024", xp: 200 },
			{ giftId: "SpecialGift_elyms1", xp: 200 },
			{ giftId: "SpecialGift_elyms2", xp: 200 },
			{ giftId: "SpecialGift_elyms3", xp: 200 },
			{ giftId: "Food_096", xp: 100 },
			{ giftId: "Food_097", xp: 100 },
			{ giftId: "Food_143", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1090", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1090", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1090", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1090", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1090", count: 1 }, { itemId: "Friendship_4_1090", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1090", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1090", count: 1 }, { itemId: "Fashion_character_1090_nighty", count: 1 }] },
		],
	},
}
