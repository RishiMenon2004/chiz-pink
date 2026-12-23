import { Character } from "@/types/character"

import { EnumRarity } from "@/data/items"
import {
	ascDelusionsSet,
	chargingKnightSparkPlug,
	dressSleevesOfVanity,
	talentTarotSet,
} from "@/data/items/materials"
import { EnumArcType } from "@/data/arcs"
import { EnumCharacterElement } from "./character"

export const daffodill: Character = {
	id: "daffodill",
	imageSrc: "daffodill.webp",
	name: "Daffodill",
	gender: "female",
	description:
		"A ruthless bodyguard of few words, working exclusively for Eibon.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.CHAOS,
	arcType: EnumArcType.Liquid,
	ascensionMaterialSet: ascDelusionsSet,
	ascensionBossMaterial: chargingKnightSparkPlug,
	talentMaterialSet: talentTarotSet,
	talentBossMaterial: dressSleevesOfVanity,
	abilities: {
		basicAttack: {
			name: "Still Waters",
			description: [
				{
					section: "Basic Attack: Still Waters",
					description:
						"Her heart is as calm as still waters, long accustomed to battle. Wields her twin blades to perform up to <dn>5</> consecutive attacks, dealing <el>Chaos DMG</>.",
				},
				{
					section: "Basic Attack: Light Prism",
					description:
						"Light and shadow exist in separate realms. Daffodill's Break Damage contribution is increased by <dn>20%</>.",
				},
				{
					section: "Basic Attack: Mirror on Water",
					description:
						"I am here. Hold Basic Attack to trigger. Dashes forward, performing a whirlwind slash and leaving behind marks, dealing <el>Chaos DMG</>.",
				},
				{
					section: "Basic Attack: Displaced Edge",
					description:
						"Press dodge to trigger the special dodge action Displaced Edge during Still Waters. Grants invincibility during the action and does not interrupt the current combo.",
				},
				{
					section: "Basic Attack: Crosshair Lock",
					description:
						"Wields her weapon while airborne and plunges, dealing <dn>1</> instance of <el>Chaos DMG</> to an area upon impact. Increases DMG based on fall height, up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Close Call",
					description:
						"Triggers when using Still Waters after performing a Critical Dodge. Instantly lifts her foot, pulling the rope to swing her blade toward the target, dealing <dn>1</> instance of <el>Chaos DMG</> and reducing Break.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Resonance",
			description: [
				{
					section: "Redirect Skill: Resonance",
					description:
						"Resonating with the blade. Deals damage to the target. Grants Resonance stacks and increases damage when any team member casts a Support Skill. Increases Resonance's DMG and Break per Support Skill cast, up to <dn>2</> stacks. Enhances Resonance and replaces it with Echoes when stacks reach the maximum.",
				},
				{
					section: "Redirect Skill: Echoes",
					description:
						"Resonance carries sound, echo responds in kind. Swiftly shifts her stance, swinging her blade with the rope to deal <el>Chaos DMG</> to the target.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Finale",
			description: [
				{
					description:
						"Casts Finale, dealing <el>Chaos DMG</> to enemies in an area. Unseals her left eye, increasing damage and inflicting Insight on nearby enemies for the duration. Unlocks the skill Phantom Step, which can be used up to <dn>2</> times. Casting Finale resets Phantom Step charges.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Crossed Blades",
			description: [
				{
					description:
						"Leave the rest to me. Swings her blade in a slashing motion, dealing <dn>1</> instance of <el>Chaos DMG</> to the target.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Blade Draw",
			description: [
				{
					description:
						"<sh>Discord Enhancement:</> Further reduces the target's Break cap by <dn>10%</> for <dn>30</>s while affected by Discord and restores it to normal upon leaving combat. Stacks Discord Enhancement effects up to a maximum reduction of <dn>20%</> of the target's initial Break cap.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Cicada Shell",
			description: [{ description: "Increases Phantom Step DMG by <dn>80%</>." }],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "The Art of Hospitality",
			description: [
				{
					description:
						"<sh>Level 1:</> Daffodill increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 2:</> Daffodill reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> In Owner's Selection, customers are more likely to choose the highest-priced dishes.",
				},
				{
					description:
						"<sh>Level 4:</> Daffodill reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Daffodill increases traffic by <dn>27</>.",
				},
			],
			maxLvl: 5,
		},
	},
	levelStats: {
		hp: [1335, 3364, 4432, 5500, 6568, 7636, 8704, 9772, 10840, 11908, 12976, 14044, 15112, 16180],
		atk: [81, 158, 199, 239, 279, 320, 361, 401, 441, 482, 523, 563, 603, 644],
		def: [72, 181, 239, 297, 354, 412, 470, 527, 584, 642, 700, 757, 815, 873],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "Eye",
				description: "Increases allies' Resonance's DMG by <dn>100%</> and Break by <dn>250%</> per Support Skill cast.",
			},
			{
				tier: 2,
				name: "Mechanical March",
				description: "Deals high damage to the target, generates Break, and fully charges Finale with the final attack if Phantom Step fails to Parry Attack the target.",
			},
			{
				tier: 3,
				name: "Assembly of Creations",
				description: "Prevents Insight from being removed once applied, except when the target is neutralized or leaves combat. Allows repeated applications to stack, up to <dn>2</> stacks.",
			},
			{
				tier: 4,
				name: "In Concealment",
				description: "Increases Break DMG by <dn>15%</> for each stack of Insight when a target enters Break while under the Insight effect.",
			},
			{
				tier: 5,
				name: "Perfect Truth",
				description: "Deals <dn>1</> additional instance of Break Damage per stack of Insight if the target enters Break while affected by Insight.",
			},
			{
				tier: 6,
				name: "Bloom in the Lake",
				description: "Ignores <dn>15%</> of the target's DEF when dealing damage.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Covert Operation",
				description: "Increases the skill level of Still Waters, Resonance, and Witness This Finale by <dn>1</>.",
			},
			{
				tier: 6,
				name: "Sunlight and Sanctuary",
				description: "Reduces a target's Chaos Resistance by <dn>15%</> when they enter Break.",
			},
		],
	},
}
