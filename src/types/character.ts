import { Item, Material, MaterialSet } from "./item"

import type { EnumRarity } from "@/data/items/item"
import type { EnumArcType } from "@/data/arcs/arc"
import type { EnumCharacterElement } from "@/data/characters/character"

export type AbilityDescription = {
	section?: string
	description: string
}

export type Ability = {
	name: string
	description: AbilityDescription[]
	maxLvl: number
}

export type CharacterAbilitySet = {
	basicAttack: Ability
	skill: Ability
	ultimate: Ability
	support: Ability
	passive1: Ability
	passive2: Ability
	passive3?: Ability
	lifeSkill1: Ability
	lifeSkill2?: Ability
}

// Base stats, one entry per planner level step (1, 20, 20+, ... 80), in
// EnumItemLvls order.
export type CharacterLevelStats = {
	hp: number[]
	atk: number[]
	def: number[]
}

export type CharacterAwakeningTier = {
	tier: number
	name: string
	description: string
	iconSrc?: string
}

export type CharacterAwakeningResonance = {
	tier: 3 | 6
	name: string
	description: string
}

export type CharacterAwakeningData = {
	tiers: CharacterAwakeningTier[]
	resonances: CharacterAwakeningResonance[]
}

export type BondGiftItem = {
	id: string
	name: string
	rarity: EnumRarity
	iconSrc?: string
	defaultXp: number
	fonsCost?: number
	isUniversal?: boolean
}

export type CharacterBondGift = {
	giftId: string
	xp: number
	exclusive?: boolean
}

export type BondRewardItem = {
	id: string
	name: string
	rarity: EnumRarity
	iconSrc?: string
}

export type CharacterBondRewardEntry = {
	itemId: string
	count: number
}

export type CharacterBondMilestoneReward = {
	level: number
	rewards: CharacterBondRewardEntry[]
}

export type CharacterBondData = {
	// XP to go from each level to the next, starting at level 0.
	levelThresholds?: readonly number[]
	gifts: CharacterBondGift[]
	milestoneRewards?: CharacterBondMilestoneReward[]
}

export type CharacterBondProgress = {
	level: number
	xp: number
}

export type CharacterBondsRecord = Record<string, CharacterBondProgress>

export type CharacterGender = "male" | "female"

export interface Character extends Item {
	// Picks gendered translations ("do"/"da" {name} in Portuguese). null when
	// the player chooses (Esper Zero), which gets the neutral text.
	gender?: CharacterGender | null
	// Announced but kit unknown: abilities are stand-ins (or only partly
	// typed in), and the profile shows a TBD notice above them.
	isPlaceholder?: boolean
	// The arc type is a stand-in; the profile shows TBD.
	hasPlaceholderArcType?: boolean
	// Materials are stand-ins too, so the profile hides them and the planner
	// leaves the character out. Placeholders without it can be pre-farmed.
	hasPlaceholderMaterials?: boolean
	description: string
	rarity: EnumRarity.Rare | EnumRarity.Epic
	element: EnumCharacterElement
	arcType: EnumArcType
	abilities: CharacterAbilitySet
	levelStats?: CharacterLevelStats
	awakening?: CharacterAwakeningData
	bond?: CharacterBondData
	ascensionMaterialSet: MaterialSet
	ascensionBossMaterial: Material
	talentMaterialSet: MaterialSet
	talentBossMaterial: Material
}
