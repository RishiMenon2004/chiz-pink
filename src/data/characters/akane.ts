import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascDelusionsSet,
	chargingKnightSparkPlug,
	goodBoyStamp,
	talentHeartSet,
} from "../items/materials"

export const akane: Character = {
	id: "akane",
	imageSrc: "akane.webp",
	name: "Akane Rin",
	gender: "female",
	description: "You should be saving energy when offstage.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.LAKSHANA,
	arcType: EnumArcType.Liquid,
	ascensionMaterialSet: ascDelusionsSet,
	ascensionBossMaterial: chargingKnightSparkPlug,
	talentMaterialSet: talentHeartSet,
	talentBossMaterial: goodBoyStamp,
	abilities: {
		basicAttack: {
			name: "Stringblade",
			description: [
				{
					section: "Basic Attack: Stringblade",
					description:
						"Performs up to <dn>4</> consecutive attacks using an electric guitar and Feathered Sound Blade, dealing <el>Lakshana DMG</>. Generates String Energy whenever Akane Rin deals DMG to a target. String Energy has a cap of <dn>30</>.",
				},
				{
					section: "Basic Attack: Stage Dive",
					description:
						"Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Lakshana DMG</> in an area upon impact. Increases DMG based on fall height, by up to <dn>100%</>.",
				},
				{
					section: "Critical Riposte: Featherblade Reverb",
					description:
						"Triggers when pressing Basic Attack after a Critical Dodge. Blasts the target with Feathered Sound Blade, dealing <el>Lakshana DMG</>. Preserves Stringblade's combo stage when Stringblade is used within a certain time after casting Featherblade Reverb.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Rhythm Wave",
			description: [
				{
					description:
						"Offers two casting methods for Akane Rin's Rhythm Wave.\nPress: Inflicts Overtone on the target for <dn>25</>s and deals <el>Lakshana DMG</>. Causes Overtone to resonate when Akane Rin launches a Basic Attack, relaying this attack over long range to the affected target and increasing the DMG Ratio of the relayed Stringblade or Featherblade Reverb by a certain amount.\nHold: Deploys a Reverb Field for <dn>25</>s and deals <el>Lakshana DMG</> to enemies within range. Causes Reverb Field to resonate when Akane Rin performs a Basic Attack, relaying this attack through the field to deal <dn>1</> instance of Basic Attack DMG to all enemies within range and increasing the DMG of the relayed Stringblade or Featherblade Reverb by an additional amount.\nAllows only one Overtone or Reverb Field to exist at a time. Replaces the existing form when a new form is successfully established. Shares the same cooldown between both casting methods and allows either form to be selected again once the cooldown ends.\nPress Redirect Skill to cast Synced Resonance when String Energy reaches <dn>30</> and an active Overtone or Reverb Field is present. Triggers different enhanced effects based on the current form:\nOvertone: deals <dn>1</> instance of massive single-target <el>Lakshana DMG</> to the affected target.\nReverb Field: deals <dn>1</> instance of massive <el>Lakshana DMG</> to enemies within range.\nConsumes <dn>30</> String Energy when Synced Resonance hits and consumes none if it misses. Preserves the existing Overtone or Reverb Field without refreshing its remaining duration. Grants Akane Rin invincibility and immunity to hitstun while casting Synced Resonance.\nSynced Resonance has no independent cooldown and does not affect Rhythm Wave's normal cooldown.\nPrevents Synced Resonance from being cast when neither Overtone nor Reverb Field is active, requiring pressing or holding Rhythm Wave to establish a form first.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Sonic Boom",
			description: [
				{
					description:
						"Casts the first instance of Sonic Boom, dealing multiple instances of massive <el>Lakshana DMG</> to enemies within the target area and entering Solo Cadenza for <dn>20</>s. Increases her Resistance to Interruptions while the state is active.\nAllows the second instance to be cast by pressing Sonic Boom again at any time after Solo Cadenza has been active for <dn>4</>s, ending Solo Cadenza early, dealing <dn>1</> instance of massive <el>Lakshana DMG</> to enemies within the target area. Requires the second instance to be cast manually. Does not automatically cast the second instance when Solo Cadenza ends. The second instance becomes unavailable if not cast before Solo Cadenza ends.\nSolo Cadenza functions independently of Overtone and Reverb Field and does not remove or replace either effect.\nGrants Akane Rin <dn>3</> Ultimate Energy per second while she is out of combat.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Altered Chord",
			description: [
				{
					description:
						"Strikes the strings with a powerful strum, dealing <dn>1</> instance of <el>Lakshana DMG</>.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Perfect Pitch",
			description: [
				{
					description:
						"<sh>Remora Enhancement:</> Grants Akane Rin an enhancement that lasts until she leaves combat after the team triggers Remora for the first time. Applies Remora to the target affected by Overtone and to all enemies within Reverb Field every <dn>3</>s.\nDeals <el>Lakshana DMG</> (counts as Redirect Skill DMG) equal to <dn>150%</> of Akane Rin's ATK whenever the team reapplies Remora to an affected target. Increases this DMG by <dn>20%</> for each <dn>1</>s of Remora duration remaining on the target, up to <dn>160%</>.\nCalculates each target's remaining Remora duration independently. Triggers this DMG no more than <dn>once</> per target every <dn>1</>s.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Starlit Anthem",
			description: [
				{
					description:
						"Increases Akane Rin's ATK by <dn>20%</> for <dn>20</>s after casting Sonic Boom. This effect does not stack. Resets the duration when triggered again.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "House Special",
			description: [
				{
					description:
						"<sh>Level 1:</> Akane Rin increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 2:</> Akane Rin reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 3:</> Akane Rin increases traffic by <dn>18</>.",
				},
				{
					description:
						"<sh>Level 4:</> Akane Rin reduces ingredient consumption rate by <dn>1%</>.",
				},
				{
					description:
						"<sh>Level 5:</> Akane Rin increases traffic by <dn>27</>.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "Shining Idol",
			description: [
				{
					description:
						"<sh>Level 1:</> Super Sound costs an extra <dn>1</> City Stamina per run.",
				},
				{
					description:
						"<sh>Level 2:</> Super Sound costs an extra <dn>1</> City Stamina per run.",
				},
			],
			maxLvl: 2,
		},
	},
	levelStats: {
		hp: [1320, 3326, 4382, 5438, 6494, 7550, 8606, 9662, 10718, 11774, 12830, 13886, 14942, 15998],
		atk: [80, 156, 196, 236, 276, 316, 356, 396, 436, 476, 516, 556, 596, 636],
		def: [76, 192, 253, 313, 374, 435, 495, 556, 617, 678, 739, 800, 861, 921],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "After-School Tabs",
				description: "Restores HP equal to <dn>1000%</> of Akane Rin's Base ATK each time Synced Resonance is cast. Increases her DEF by <dn>50%</> and Resistance to Interruptions by <dn>60%</> for <dn>15</>s.",
			},
			{
				tier: 2,
				name: "Capo On",
				description: "Reduces enemies' Lakshana Resistance by <dn>12%</> while affected by Overtone or within Reverb Field.",
			},
			{
				tier: 3,
				name: "Shade Capsules",
				description: "Adds a flat <dn>1000%</> to Rhythm Wave's DMG Ratio when it's pressed to inflict Overtone. Increases Reverb Field's radius by <dn>30%</>. Pulls in enemies within range when Reverb Field is deployed by holding down Rhythm Wave.",
			},
			{
				tier: 4,
				name: "Headphone Static",
				description: "Increases Akane Rin's Crit DMG by <dn>30%</> for <dn>15</>s after casting Synced Resonance.",
			},
			{
				tier: 5,
				name: "Rehearsal Click",
				description: "Increases the DMG Ratio bonus for Basic Attacks relayed by Overtone to <dn>64%</>. Increases the DMG bonus for Basic Attacks relayed by Reverb Field to <dn>90%</>.",
			},
			{
				tier: 6,
				name: "Front-Row Supernova",
				description: "Starlit Anthem additionally grants Akane Rin <dn>16%</> DEF ignore.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "Diatonic",
				description: "Increases the skill level of Akane Rin's Basic Attack, Redirect Skill, and Ultimate by <dn>1</>. Fully restores String Energy upon entering battle. Adds a flat <dn>800%</> to Synced Resonance's DMG Ratio. Adds a flat <dn>1000%</> to Sonic Boom's second-instance DMG Ratio.",
			},
			{
				tier: 6,
				name: "Polyphony",
				description: "Refunds <dn>10</> String Energy after Synced Resonance is cast. Increases Akane Rin's Crit DMG by <dn>64%</> for <dn>25</>s after she casts Synced Resonance.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1057", xp: 1200, exclusive: true },
			{ giftId: "SpecialGift_CD", xp: 400 },
			{ giftId: "Flower0004", xp: 200 },
			{ giftId: "Furniture_draw_002", xp: 200 },
			{ giftId: "Food_010", xp: 100 },
			{ giftId: "Food_028", xp: 100 },
			{ giftId: "Food_041", xp: 100 },
			{ giftId: "Food_142", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1057", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1057", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1057", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1057", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1057", count: 1 }, { itemId: "Friendship_4_1057", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1057", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1057", count: 1 }, { itemId: "Fashion_character_1057_nighty", count: 1 }] },
		],
	},
}
