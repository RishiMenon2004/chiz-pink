import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascNumeralSet,
	colorfulTicketStub,
	eternalMemory,
	talentTarotSet,
} from "../items/materials"

export const blackbird: Character = {
	id: "blackbird",
	imageSrc: "blackbird.webp",
	name: "Blackbird",
	gender: "female",
	description:
		"The owner of The Witch's House, an elusive and elegant witch.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.PSYCHE,
	arcType: EnumArcType.Gas,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: colorfulTicketStub,
	talentMaterialSet: talentTarotSet,
	talentBossMaterial: eternalMemory,
	abilities: {
		basicAttack: {
			name: "Fleeting Shadow",
			description: [
				{
					section: "Basic Attack: Fleeting Shadow",
					description:
						"Uses Chain Cage to perform up to <dn>5</> consecutive attacks, dealing <el>Psyche DMG</>. Gains Malice after hitting an enemy.",
				},
				{
					section: "Basic Attack: Roostcall",
					description:
						"Hold Basic Attack during the <dn>1st</>, <dn>2nd</>, or <dn>3rd</> hit of Fleeting Shadow to trigger Roostcall, imprisoning the target with Chain Cage, dealing <el>Psyche DMG</>, and greatly reducing their Movement Speed for a set duration. Gains Malice after hitting an enemy.",
				},
				{
					section: "Basic Attack: Lingering Affliction",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Psyche DMG</> to an area upon impact. Increases DMG based on fall height by up to <dn>100%</>. Gains Malice after hitting an enemy.",
				},
				{
					section: "Critical Riposte: Avian Instinct",
					description:
						"Triggers when Blackbird uses Fleeting Shadow after a Critical Dodge, attacking the target to deal <el>Psyche DMG</>. Gains Malice after hitting an enemy.",
				},
				{
					section: "Basic Attack: Pyreflame",
					description:
						"Blackbird is engulfed in flames, and the Witch of Deliverance emerges from the blaze, unleashing up to <dn>5</> consecutive attacks that deal <el>Psyche DMG</>. Consumes Malice after hitting an enemy.",
				},
				{
					section: "Basic Attack: Bestowed Grace",
					description:
						"Hold Basic Attack during the <dn>2nd</> hit of Pyreflame to trigger Bestowed Grace. The Witch of Deliverance rises into the air, briefly charges up, then deals <el>Psyche DMG</> over a large area. Consumes Malice after hitting an enemy.",
				},
				{
					section: "Basic Attack: Tidings Unto All",
					description:
						"Hold Basic Attack during Bestowed Grace or Flames of Deliverance to trigger Tidings Unto All, dealing multiple instances of <el>Psyche DMG</> to the target. Consumes Malice after hitting an enemy.",
				},
				{
					section: "Basic Attack: Searing Scar",
					description:
						"Press Basic Attack while the Witch of Deliverance is airborne to plunge, dealing <dn>1</> instance of <el>Psyche DMG</> to an area upon impact. Increases DMG based on fall height, by up to <dn>100%</>. Consumes Malice after hitting an enemy.",
				},
				{
					section: "Critical Riposte: Born of Calamity",
					description:
						"Triggers when the Witch of Deliverance uses Pyreflame after a Critical Dodge, attacking the target to deal <el>Psyche DMG</>. Consumes Malice after hitting an enemy.",
				},
				{
					section: "Invocation",
					description:
						"Generates varying amounts of Malice upon casting Fleeting Shadow, Roostcall, Lingering Affliction, Avian Instinct, Last Word, or Netherplume Rite.\nGrants Malice immediately upon entering battle.\nPrevents Malice from being gained while in the Witch of Deliverance state. Allows Malice to be consumed after casting Pyreflame, Searing Scar, Bestowed Grace, Tidings Unto All, Born of Calamity, Flames of Deliverance, or Naught but Mercy to deal additional Malice DMG.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Netherplume Rite",
			description: [
				{
					section: "Netherplume Rite",
					description:
						"Uses Chain Cage to deal <el>Psyche DMG</> to the target and inflict a Forsaken Feather mark on targets hit for a set duration. Casts to gain Malice.\nWhile Forsaken Feather is active, triggers Forsaken Bird to perform a coordinated attack when another active ally deals DMG to the marked target. Forsaken Bird deals <el>Psyche DMG</> in an area around the target. Triggers no more than once every <dn>2</>s, up to <dn>5</> times in total.",
				},
				{
					section: "Flames of Deliverance",
					description:
						"Charges toward the target at high speed while Blackbird is in the Witch of Deliverance state, dealing <el>Psyche DMG</>. Consumes Malice after hitting an enemy.\nActivation: Activates after Witch of Deliverance performs the <dn>5th</> hit of Pyreflame or casts No Quarter. This skill is inactive by default.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Requies Animarum",
			description: [
				{
					section: "Requies Animarum",
					description:
						"Transforms into the Witch of Deliverance and launches multiple attacks, dealing massive <el>Psyche DMG</> to the target.\nGains Hitstun Immunity and increases Movement Speed while in the Witch of Deliverance state, which lasts for a set duration. Reverts to Blackbird when the duration ends. The duration does not decrease while she is off-field.\nIncreases the entire team's ATK after casting Requies Animarum.",
				},
				{
					section: "Flammae in Unum",
					description:
						"Exits the Witch of Deliverance state and launches multiple attacks against the target, dealing massive <el>Psyche DMG</>.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Judgment Upon Me",
			description: [
				{
					section: "Judgment Upon Me",
					description:
						"The bird will deliver everything it finds to me. Transforms into Lonesome Bird and deals <el>Psyche DMG</> to the target. Gains Malice after hitting an enemy.",
				},
				{
					section: "Naught but Mercy",
					description:
						"Accept the Witch's blessing. Deals <el>Psyche DMG</> while in the Witch of Deliverance state. Consumes Malice after hitting an enemy.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Thrushsong",
			description: [
				{
					description:
						"<sh>Stain Enhancement:</> Increases Stain's base DMG Bonus to <dn>30%</> and extends its duration to <dn>20</>s.\n\n<sh>Nova Enhancement:</> When Nova ends, deals additional Mental DMG equal to <dn>20%</> of the actual total DMG taken by the target while Nova was active (excluding DMG dealt by the Support Skill that triggered Nova and by Nova itself), up to <dn>1,000×</> Blackbird's Base ATK. This additional DMG is not affected by any other DMG Buffs or Debuffs. Inflicts Nova on the target once afterward.\nPrevents Nova inflicted by this effect from triggering the Nova reapplication effect again.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Ever Onward",
			description: [
				{
					description:
						"Grants <dn>20</> Malice when Blackbird casts Judgment Upon Me.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Lucky Encore",
			description: [
				{
					description:
						"<sh>Level 1:</> Increases daily Bless attempts in The Witch's House Divination by <dn>1</>.\nA new Bless effect replaces the existing one.",
				},
				{
					description:
						"<sh>Level 2:</> Increases daily Lost Tales attempts in The Witch's House Divination by <dn>1</>.",
				},
				{
					description:
						"<sh>Level 3:</> Increases daily Bless attempts in The Witch's House Divination by <dn>1</>.\nA new Bless effect replaces the existing one.",
				},
				{
					description:
						"<sh>Level 4:</> Increases daily Treasure Hunt attempts in The Witch's House Divination by <dn>1</>.",
				},
				{
					description:
						"<sh>Level 5:</> Increases daily Bless attempts in The Witch's House Divination by <dn>1</>.\nA new Bless effect replaces the existing one.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "Now You Don't",
			description: [
				{
					description:
						"<sh>Level 1:</> Costs <dn>1</> additional City Stamina per Shadow-n-Seek match.",
				},
				{
					description:
						"<sh>Level 2:</> Costs <dn>1</> additional City Stamina per Shadow-n-Seek match.",
				},
			],
			maxLvl: 2,
		},
	},
	levelStats: {
		hp: [1280, 3226, 4250, 5274, 6298, 7322, 8346, 9370, 10394, 11418, 12442, 13466, 14490, 15514],
		atk: [84, 164, 206, 248, 290, 332, 374, 416, 458, 500, 542, 584, 626, 668],
		def: [73, 184, 242, 300, 359, 418, 476, 534, 593, 652, 710, 768, 826, 884],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Renegade",
				description: "Consumes all Malice after Witch of Deliverance casts Flammae in Unum.\nIncreases the DMG Ratio of Flames of Deliverance by <dn>150%</>.",
			},
			{
				tier: 2,
				name: "Wayward Chronicle",
				description: "Increases the DMG Ratio of Netherplume Rite by <dn>100%</>.\nIncreases DEF by <dn>20%</> while in the Witch of Deliverance state. Restores HP equal to <dn>400%</> of Base ATK after successfully casting Flames of Deliverance.",
			},
			{
				tier: 3,
				name: "Blind Spot",
				description: "Increases the DMG Ratio of Blackbird's attacks that consume Malice by <dn>50%</>.",
			},
			{
				tier: 4,
				name: "Bad Seed",
				description: "Extends the duration of the ATK Bonus granted to all allies after casting Requies Animarum to <dn>25</>s. Increases all allies' DMG dealt by <dn>12%</> during this time.",
			},
			{
				tier: 5,
				name: "Revenant",
				description: "Reduces the target's Psyche, Lakshana, and Chaos Resistances by <dn>8%</> for <dn>25</>s after Blackbird hits them and deals DMG.",
			},
			{
				tier: 6,
				name: "Mortal Coil",
				description: "Increases the caster's <el>Psyche DMG</> by <dn>25%</> for <dn>25</>s after casting Requies Animarum.\nGrants <dn>4</> Malice after Forsaken Bird performs a coordinated attack while Blackbird is not in the Witch of Deliverance state.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Atonement Unveiled",
				description: "Increases the skill level of Fleeting Shadow, Pyreflame, Netherplume Rite, Flames of Deliverance, Requies Animarum, and Flammae in Unum by <dn>1</>.\nIncreases Requies Animarum's DMG Ratio by <dn>100%</> and Flammae in Unum's DMG Ratio by <dn>50%</>.\nGrants <dn>20</> Malice after casting Requies Animarum.",
			},
			{
				tier: 6,
				name: "When the Stars Mourn",
				description: "Increases the entire team's Crit DMG by <dn>30%</> while Blackbird is on the team.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1042", xp: 1200, exclusive: true },
			{ giftId: "Furniture_Ornament_026", xp: 400 },
			{ giftId: "Furniture_Ornament_047_pinfeng", xp: 400 },
			{ giftId: "Flower0017", xp: 200 },
			{ giftId: "Flower0024", xp: 200 },
			{ giftId: "Furniture_Ornament_020_handicraft", xp: 200 },
			{ giftId: "Furniture_Ornament_021_handicraft", xp: 200 },
			{ giftId: "Food_012", xp: 100 },
			{ giftId: "Food_055", xp: 100 },
			{ giftId: "Food_097", xp: 100 },
			{ giftId: "Food_130", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1042", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1042", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1042", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1042", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1042", count: 1 }, { itemId: "Friendship_4_1042", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1042", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1042", count: 1 }, { itemId: "Fashion_character_1042_nighty", count: 1 }] },
		],
	},
}
