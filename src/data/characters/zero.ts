import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascWhispersSet,
	chargingKnightSparkPlug,
	goodBoyStamp,
	talentBirdSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const zero: Character = {
	id: "zero",
	imageSrc: "zero_f.webp",
	name: "Esper Zero",
	gender: null,
	description:
		"The only esper in history without a detectable Wertheimer Index.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.COSMOS,
	arcType: EnumArcType.Solid,
	ascensionMaterialSet: ascWhispersSet,
	ascensionBossMaterial: chargingKnightSparkPlug,
	talentMaterialSet: talentBirdSet,
	talentBossMaterial: goodBoyStamp,
	abilities: {
		basicAttack: {
			name: "Appraisal",
			description: [
				{
					section: "Basic Attack: Appraisal - Severance",
					description:
						"Channels energy through the weapon, performing up to <dn>5</> consecutive attacks that deal <el>Cosmos DMG</>.",
				},
				{
					section: "Basic Attack: Appraisal - Break",
					description:
						"Wields the weapon mid-air and plunges, dealing <dn>1</> instance of <el>Cosmos DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Flash of Inspiration",
					description:
						"Triggers when using Appraisal - Severance after a Critical Dodge. Seizes the opening from the enemy's missed attack and swings the weapon to counter, dealing <dn>1</> instance of <el>Cosmos DMG</> to an area and reducing Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Appraise and Engrave",
			description: [
				{
					description:
						"Opening, exposed! Performs <dn>3</> consecutive weapon strikes. Leaps into the air to charge. Fires an Esper Cannon that deals <dn>1</> instance of <el>Cosmos DMG</> to an area. Deals an additional <dn>1</> instance of <el>Cosmos DMG</> to the first enemy hit whose level is below Zero's own level.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Divide by Zero",
			description: [
				{
					description:
						"Sweeps away the unseen lines that connect the Nexus in a dance of blades. Deals multiple instances of <el>Cosmos DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Rift Blossom",
			description: [
				{
					description:
						"Slashes through space and detonates a rift, dealing <dn>2</> instances of <el>Cosmos DMG</> to an area.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Appraiser",
			description: [
				{
					description:
						"<sh>Charge Enhancement:</> Restores HP equal to <dn>50%</> of Zero's Base ATK when the active character gains Ultimate Energy.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Anomaly Perception",
			description: [
				{
					description:
						"Ultimate: Divide by Zero damage increases by <dn>25%</>.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Five-Star Paragon",
			description: [
				{
					description:
						"<sh>Level 1:</> Increases Affection gained from Gifts by <dn>5%</> when Bond Level is <dn>4</> or below.",
				},
				{
					description:
						"<sh>Level 2:</> Increases Affection gained from Gifts by <dn>5%</> when Bond Level is <dn>5</> or below.",
				},
				{
					description:
						"<sh>Level 3:</> Increases Affection gained from Gifts by <dn>5%</> when Bond Level is <dn>6</> or below.",
				},
				{
					description:
						"<sh>Level 4:</> Increases Affection gained from Gifts by <dn>5%</> when Bond Level is <dn>7</> or below.",
				},
				{
					description:
						"<sh>Level 5:</> Increases Affection gained from Gifts by <dn>5%</> when Bond Level is <dn>8</> or below.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1250, 3150, 4150, 5150, 6150, 7150, 8150, 9150, 10150, 11150, 12150, 13150, 14150, 15150],
		atk: [85, 166, 209, 251, 293, 336, 379, 421, 463, 506, 549, 591, 633, 676],
		def: [75, 189, 249, 309, 369, 429, 489, 549, 609, 669, 729, 789, 849, 909],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Blooming Gaze",
				description: "Deals <dn>1</> additional hit of <dn>200%</> ATK to enemies of lower level on first hit. This damage ignores <dn>75%</> of the target's DEF.",
			},
			{
				tier: 2,
				name: "Finding the Calling",
				description: "Grants an additional <dn>8</> Ultimate Energy after successfully casting Appraise and Engrave.",
			},
			{
				tier: 3,
				name: "Anomalies Record",
				description: "Increases Divide by Zero's Crit Chance by <dn>50%</>.",
			},
			{
				tier: 4,
				name: "Undecided Factors",
				description: "Every <dn>1</> point of Zero's Base ATK increases Ultimate: Divide by Zero damage by <dn>0.1%</>, up to a maximum of <dn>25%</>.",
			},
			{
				tier: 5,
				name: "Theopneustos",
				description: "Increases Zero's ATK by <dn>10%</> for <dn>20</>s when triggering Support Skill.",
			},
			{
				tier: 6,
				name: "Deceptive Liberation",
				description: "Increases Extra DMG Ratio of Appraise and Engrave to <dn>300%</> of ATK.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Discern",
				description: "Increases the skill level of Appraisal, Appraise and Engrave, and Divide by Zero by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Zero Display",
				description: "Grants the team <dn>12%</> ATK for <dn>20</>s when Zero triggers any Cosmos Esper Cycle.",
			},
		],
	},
}
