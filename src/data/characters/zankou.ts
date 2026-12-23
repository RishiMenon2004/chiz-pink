import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascNumeralSet,
	eternalMemory,
	nestGuardFragment,
	talentMagicSet,
} from "../items/materials"

export const zankou: Character = {
	id: "zankou",
	imageSrc: "zankou.webp",
	name: "Zankou",
	gender: "female",
	description:
		'A former member of the secret organization "The Scarlet Letter," code-named "Red Nightshade," now a prisoner on Ghroth Island.',
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.INCANTATION,
	arcType: EnumArcType.Gas,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: nestGuardFragment,
	talentMaterialSet: talentMagicSet,
	talentBossMaterial: eternalMemory,
	abilities: {
		basicAttack: {
			name: "Wildfire",
			description: [
				{
					section: "Basic Attack: Wildfire",
					description:
						"Wields her blade and performs up to <dn>5</> consecutive attacks while in Reality Form, dealing <el>Incantation DMG</>. Pulls in targets within range on the <dn>5th</> instance of Basic Attack. Gains the Hunt buff for the attack's duration.",
				},
				{
					section: "Basic Attack: Nightmare Waltz",
					description:
						"Wields her blade to pull the silk and performs up to <dn>4</> consecutive attacks while in Illusion Form, dealing <el>Incantation DMG</> and inflicting <dn>1</> stack of Heartwrench on hit. Pulls in targets within range on the <dn>3rd</> instance of Basic Attack. Each Nightmare Waltz attack spreads up to <dn>4</> DoT effects from the target to all enemies in the area, including the original target. Gains the Delusion buff for the attack's duration. The DMG dealt by Nightmare Waltz counts as Follow-up Attack DMG.",
				},
				{
					section: "Basic Attack: Flickering Shadow",
					description:
						"Hold Basic Attack during the <dn>1st</> or <dn>2nd</> stage of Wildfire while in Reality Form to trigger Flickering Shadow, dealing <el>Incantation DMG</>.",
				},
				{
					section: "Basic Attack: Moonfall",
					description:
						"Hold Basic Attack during the <dn>1st</> or <dn>2nd</> stage of Nightmare Waltz while in Illusion Form to trigger Moonfall, dealing <el>Incantation DMG</>. Inflicts <dn>1</> stack of Heartwrench on hit. The DMG dealt by Moonfall counts as Follow-up Attack DMG.",
				},
				{
					section: "Basic Attack: Broken Twigs",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Incantation DMG</> in an area upon impact. Increases DMG based on fall height by up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Voidstep",
					description:
						"Press Basic Attack after a Critical Dodge to deal <el>Incantation DMG</> and reduce Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Sanguine Dash / Soulcross",
			description: [
				{
					section: "Redirect Skill: Sanguine Dash",
					description:
						"Switches to Illusion Form after successfully casting Sanguine Dash while in Reality Form. Enables an enhanced Sanguine Dash for a set time after the <dn>4th</> or <dn>5th</> stage of Wildfire, Flickering Shadow, or Voidstep. Inflicts Heartwrench on targets hit and triggers <sh>Disarray</>, reducing massive Break of enemies in a large area. Delays the removal of the Reality Form Hunt effect when switching to Illusion Form with Sanguine Dash. Prevents the form switch if the skill is interrupted before it is complete.",
				},
				{
					section: "Redirect Skill: Soulcross",
					description:
						"Switches to Reality Form after successfully casting Soulcross while in Illusion Form. Enables an enhanced Soulcross shortly before Illusion Form ends. Deals massive DMG to enemies in a large area, inflicts Heartwrench on targets hit, and triggers <sh>Oblivion</>, activating Bloodfeast Reverie.\nGrants Illusion Form for a set duration. Ends Illusion Form and returns Zankou to Reality Form when Soulcross or Bloodfeast Reverie is successfully cast, when its duration expires, or when Zankou leaves the field. Delays the removal of the Illusion Form Delusion effect when switching to Reality Form with Soulcross. Counts all DMG dealt by Soulcross and its enhanced version as Follow-up Attack DMG. Prevents the form switch if the skill is interrupted before it is complete.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Inferno Flamenco",
			description: [
				{
					description:
						"Press to cast the Ultimate when Ultimate Energy is full. Has <dn>2</> Ultimates: Inferno Flamenco and Bloodfeast Reverie.\nCasts Inferno Flamenco if Bloodfeast Reverie is inactive.\nPrioritizes Bloodfeast Reverie if it is active. Counts DMG dealt by Bloodfeast Reverie as Follow-up Attack DMG and inflicts Vile Ash on enemies in a large area. Enables one enhanced Inferno Flamenco to be cast without consuming Ultimate Energy within a limited time after successfully casting Bloodfeast Reverie. Removes this cast opportunity when the time limit expires.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Stoked Flame",
			description: [
				{
					description:
						"Wields her blade to attack, dealing <dn>1</> instance of <el>Incantation DMG</>.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Silent Sunset",
			description: [
				{
					description:
						"<sh>Scorch Enhancement:</> Scorch can be stacked up to <dn>3</> times. For <dn>each</> DoT effect allies inflict on a target afflicted with Scorch, Zankou inflicts <dn>1</> stack of Scorch on them, replacing the DMG, type, and duration of existing Scorch on the target with those of the newly inflicted effect. Scorch inflicted by this effect cannot trigger it again.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Crimson Reverie",
			description: [
				{
					description:
						"Sets Zankou's Cycle Energy to <dn>100</> upon entering battle. Cooldown: <dn>30</>s. Triggers only <dn>once</> per battle. Increases Zankou's Cycle Intensity by <dn>100</> while she is on the team.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Competitive Edge",
			description: [
				{
					description:
						"<sh>Level 1:</> Increases all Volley Star characters' Serve by <dn>10</>.",
				},
				{
					description:
						"<sh>Level 2:</> Increases Tycoon Incentive Fund earnings from Volley Star Weekly Matches by <dn>10%</>. (Up to the Tycoon Incentive Fund limit.)",
				},
				{
					description:
						"<sh>Level 3:</> Increases all Volley Star characters' Spike by <dn>10</>.",
				},
				{
					description:
						"<sh>Level 4:</> Increases Tycoon Incentive Fund earnings from Volley Star Weekly Matches by <dn>10%</>. (Up to the Tycoon Incentive Fund limit.)",
				},
				{
					description:
						"<sh>Level 5:</> Increases all Volley Star characters' Receive by <dn>10</>.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "All In",
			description: [
				{
					description:
						"<sh>Level 1:</> Costs <dn>1</> additional City Stamina per Fight Club match to claim the corresponding rewards.",
				},
				{
					description:
						"<sh>Level 2:</> Costs <dn>1</> additional City Stamina per Fight Club match to claim the corresponding rewards.",
				},
			],
			maxLvl: 2,
		},
	},
	levelStats: {
		hp: [1280, 3226, 4250, 5274, 6298, 7322, 8346, 9370, 10394, 11418, 12442, 13466, 14490, 15514],
		atk: [83, 162, 204, 245, 286, 328, 370, 411, 452, 494, 536, 577, 618, 660],
		def: [75, 189, 249, 309, 369, 429, 489, 549, 609, 669, 729, 789, 849, 909],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Eyes of Abyss",
				description: "Allows Wildfire, Flickering Shadow, Voidstep, enhanced Sanguine Dash, and enhanced Soulcross to spread DoT effects upon Awakening. Grants Zankou Hunt and Delusion at all times. Keeps both buffs active without delayed removal and prevents them from being removed when Zankou leaves the field or switches forms. Removes them only when Zankou is defeated.\nThe DMG bonus granted to Zankou by Hunt increases to <dn>40%</>. The DoT Crit DMG bonus granted to the whole team by Delusion increases to <dn>50%</>.",
			},
			{
				tier: 2,
				name: "Abyssal Kiss",
				description: "Builds up Kindling whenever Zankou participates in a Cycle that triggers Scorch or Hexed, increasing the Final DMG dealt by the next Inferno Flamenco by <dn>150%</>. Allows Kindling to accumulate even before Inferno Flamenco becomes available, up to <dn>1</> stack.",
			},
			{
				tier: 3,
				name: "Kiss in a Nightmare",
				description: "Hunt increases Zankou's Resistance to Interruptions by an additional <dn>50%</>. Delusion restores HP equal to <dn>4%</> of her Max HP per second.",
			},
			{
				tier: 4,
				name: "Nightmare Bloom",
				description: "Activates Bloodfeast Reverie immediately when Inferno Flamenco becomes available.\nApplies the DMG Bonus from Kindling to Bloodfeast Reverie, which shares the same Kindling stacks with Inferno Flamenco.",
			},
			{
				tier: 5,
				name: "Bloom in Blood",
				description: "Guarantees that the first Breakable target hit by enhanced Sanguine Dash enters the Broken state. Triggers only <dn>once</> per target per battle and does not affect bosses in Character Balance Mode.\nIncreases all allies' Break DMG by <dn>300%</> while Zankou is on the team.",
			},
			{
				tier: 6,
				name: "Blood Stained Eyes",
				description: "Increases the DMG dealt by the <dn>final</> hit of <sh>Oblivion</> to a single target by <dn>12%</> for each DoT stack on that target, up to <dn>240%</>. Calculates the DMG Bonus separately for each target when multiple targets are hit, based on the total number of DoT stacks on each target.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Scarlet Feast",
				description: "Increases the skill levels of Wildfire, Nightmare Waltz, Sanguine Dash, Soulcross, Inferno Flamenco, and Bloodfeast Reverie by <dn>1</>. Increases the DMG Ratios of Bloodfeast Reverie and Inferno Flamenco by <dn>20%</>.",
			},
			{
				tier: 6,
				name: "Venom Flame",
				description: "Increases Zankou's ATK by <dn>40%</> for <dn>20</>s after she deals damage. This effect does not stack. Resets the duration when triggered again.\nGrants an enhanced effect for <dn>60</>s when a target afflicted with Scorch is defeated. Maxes out the target's Scorch stacks whenever Zankou inflicts DoTs on them during the enhancement. Refreshes the enhancement's duration whenever another target afflicted with Scorch is defeated.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1036", xp: 1200, exclusive: true },
			{ giftId: "Furniture_Ornament_026", xp: 400 },
			{ giftId: "Flower0001", xp: 200 },
			{ giftId: "Flower0007", xp: 200 },
			{ giftId: "Flower0008", xp: 200 },
			{ giftId: "Food_034", xp: 100 },
			{ giftId: "Food_060", xp: 100 },
			{ giftId: "Food_094", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1036", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1036", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1036", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1036", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1036", count: 1 }, { itemId: "Friendship_4_1036", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1036", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1036", count: 1 }, { itemId: "Fashion_character_1036_nighty", count: 1 }] },
		],
	},
}
