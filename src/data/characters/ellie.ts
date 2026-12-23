import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascNumeralSet,
	colorfulTicketStub,
	smolderingBranches,
	talentMagicSet,
} from "../items/materials"
import { placeholderAbilities } from "./placeholder"

export const ellie: Character = {
	id: "ellie",
	imageSrc: "ellie.webp",
	name: "Ellie",
	gender: "female",
	description:
		"A dangerous yet captivating ETD member who represents the director's unpredictable hiring standards.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.INCANTATION,
	arcType: EnumArcType.Condensate,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: colorfulTicketStub,
	talentMaterialSet: talentMagicSet,
	talentBossMaterial: smolderingBranches,
	abilities: {
		basicAttack: {
			name: "Pulling Strings",
			description: [
				{
					section: "Basic Attack: Soliloquy",
					description:
						"Two figures, one solo act. Performs up to <dn>5</> consecutive Basic Attacks using her strings or the Crimson Knight, dealing <el>Incantation DMG</>.",
				},
				{
					section: "Basic Attack: Final Curtain",
					description:
						"The curtain falls today, but tomorrow it rises again with the sun. Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Incantation DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Encore",
					description:
						"An encore like this deserves a response worthy of the audience!\nCommands the Crimson Knight to counterattack when Soliloquy is used after a Critical Dodge, dealing <dn>1</> instance of AoE <el>Incantation DMG</> and additionally reducing enemies' Break. Dealing DMG to a Spotlight Target grants Applause.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Intermezzo",
			description: [
				{
					description:
						"Let's take a short break before the next act. Commands the Crimson Knight to attack, dealing AoE DMG. Gains <dn>40</> Applause and restores HP to the entire team.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Stringed Waltz Denouement",
			description: [
				{
					description:
						"On this grand stage, we write our own stories and shape who we are.\nDances with the Crimson Knight, dealing multiple instances of AoE <el>Incantation DMG</> and pulling enemies to the center of the stage in a single motion.\nGrants Ellie String Stage and grants the active character Highlights. Applies the Spotlight mark to up to <dn>5</> targets on the field.\nResets Scene Change charges to <dn>1</> after casting Stringed Waltz Denouement.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Stage Direction",
			description: [
				{
					description:
						"Don't miss your mark! Pulls on her strings to deal DMG to the target and draw nearby enemies in.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Ensemble Cast",
			description: [
				{
					description:
						"Increases the DMG dealt by the allies' summons by <dn>25%</> for <dn>25</>s whenever Scene Change is triggered. Resets the duration when triggered again.\n<sh>Scorch Empowerment:</> Grants Ellie an additional <dn>4</> Applause whenever Scorch deals DMG, independently of other Applause gains. Triggers up to once per second.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Plot Armor",
			description: [
				{
					description:
						"Grants Ellie the maximum <dn>120</> Applause upon entering combat. Negates any lethal hit that a character with Highlights would take and grants the active character a shield equal to <dn>50%</> of Ellie's Max HP for <dn>20</>s. Triggers at most once every <dn>10</> minutes.\nGrants <dn>20%</> Resistance to Interruptions to the character with Highlights.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: placeholderAbilities.lifeSkill1,
		lifeSkill2: placeholderAbilities.lifeSkill2,
	},
	levelStats: {
		hp: [1430, 3604, 4748, 5892, 7036, 8180, 9324, 10468, 11612, 12756, 13900, 15044, 16188, 17332],
		atk: [74, 144, 181, 218, 255, 292, 329, 366, 403, 440, 477, 514, 551, 588],
		def: [75, 189, 249, 309, 369, 429, 489, 549, 609, 669, 729, 789, 849, 909],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Prologue: Once Upon a Time",
				description: "Increases the DMG dealt by the character with Highlights by <dn>20%</> while it is active.",
			},
			{
				tier: 2,
				name: "Act I: The Lonely Kingdom",
				description: "Grants Ellie a <dn>36%</> Healing Bonus. Restores <dn>2%</>/<dn>2.5%</>/<dn>3%</>/<dn>3.5%</> HP to the entire team every <dn>2</>s and an additional <dn>1%</>/<dn>1.25%</>/<dn>1.5%</>/<dn>1.75%</> HP to the character with Highlights while Highlights is active. Both healing amounts depend on the Highlights tier.",
			},
			{
				tier: 3,
				name: "Intermezzo: A Forgotten Tale",
				description: "Grants Ellie <dn>5</> Applause <dn>every second</> while she is off-field.",
			},
			{
				tier: 4,
				name: "Act II: The Storyteller",
				description: "Increases the DMG Ratio of String Stage from <dn>2</>/<dn>4</>/<dn>6</>/<dn>8%</> to <dn>3</>/<dn>6</>/<dn>9</>/<dn>12%</>.",
			},
			{
				tier: 5,
				name: "Act III: A Chorus of Blooms",
				description: "Increases the DMG dealt by Stringed Waltz Denouement by <dn>30%</>.\nAllows Ellie to cast Stringed Waltz Denouement immediately after using Intermezzo. This effect does not charge teammates' Ultimates and can trigger <dn>once</> every <dn>16</>s.",
			},
			{
				tier: 6,
				name: "Epilogue: Happily Ever After",
				description: "Transfers the Spotlight mark to a nearby unmarked enemy when a Spotlight Target is defeated while Highlights is active, refreshing the duration of Spotlight to <dn>20</>s. A Spotlight mark transferred this way cannot be transferred again.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Us Making the Dreams",
				description: "Increases the skill level of Pulling Strings, Intermezzo, and Stringed Waltz Denouement by <dn>1</>.\nRaises the String Stage's DMG cap to <dn>10,000%</> of Ellie's Base ATK.\nExpands the types of DMG that can be recorded to include all types except DMG calculated from previously recorded DMG. The formula stays the same. However, the String Stage's own String DMG is still excluded from recording and continues to use the existing DMG formula.\nUpon entering combat, Ellie gains <dn>300%</> Healing Bonus for <dn>20</>s. Cooldown: <dn>10</> minutes.",
			},
			{
				tier: 6,
				name: "The World As Our Stage",
				description: "「变轨技能：幕间曲」和「极轨终结：提线者之舞」的最后一击造成的伤害提高<dn>100%</>。\n「换幕」效果可由当前处于「高光时刻」的角色触发。\n「高光时刻」存续期间，可随当前主控角色切换无限次传递。",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1044", xp: 1200, exclusive: true },
			{ giftId: "Doll_amusementpark_spc004", xp: 400 },
			{ giftId: "Doll_amusementpark_spc005", xp: 400 },
			{ giftId: "Doll_amusementpark_spc006", xp: 400 },
			{ giftId: "Doll_amusementpark_spc007", xp: 400 },
			{ giftId: "Figure_eri_01_001", xp: 400 },
			{ giftId: "Figure_eri_01_002", xp: 400 },
			{ giftId: "Furniture_Gacha_eri_001", xp: 400 },
			{ giftId: "Flower0002", xp: 200 },
			{ giftId: "Flower0010", xp: 200 },
			{ giftId: "Furniture_Gacha_eri_002", xp: 200 },
			{ giftId: "Food_026", xp: 100 },
			{ giftId: "Food_027", xp: 100 },
			{ giftId: "Food_028", xp: 100 },
			{ giftId: "Food_128", xp: 100 },
			{ giftId: "Furniture_Gacha_eri_003", xp: 100 },
			{ giftId: "Furniture_Gacha_eri_004", xp: 100 },
			{ giftId: "Furniture_Gacha_eri_005", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1044", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1044", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1044", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1044", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1044", count: 1 }, { itemId: "Friendship_4_1044", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1044", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1044", count: 1 }, { itemId: "Fashion_character_1044_nighty", count: 1 }] },
		],
	},
}
