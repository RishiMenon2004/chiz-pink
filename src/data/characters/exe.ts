import { Character } from "@/types/character"
import { EnumRarity } from "../items"
import { EnumCharacterElement } from "./character"
import { EnumArcType } from "../arcs"
import {
	ascNumeralSet,
	confessionalFLowerSeed,
	hollowflowerSeed,
	talentTarotSet,
} from "../items/materials"

export const exe: Character = {
	id: "exe",
	imageSrc: "exe.webp",
	name: "Exe",
	gender: "male",
	description:
		"The Bureau's mysterious workhorse, as efficient as a machine.",
	rarity: EnumRarity.Epic,
	element: EnumCharacterElement.CHAOS,
	arcType: EnumArcType.Plasma,
	ascensionMaterialSet: ascNumeralSet,
	ascensionBossMaterial: confessionalFLowerSeed,
	talentMaterialSet: talentTarotSet,
	talentBossMaterial: hollowflowerSeed,
	abilities: {
		basicAttack: {
			name: "Brute-Force Hacking",
			description: [
				{
					section: "Basic Attack: Brute-Force Hacking",
					description:
						"Restore. A direct approach is more efficient. Commands the Hand of Y to perform up to <dn>5</> consecutive attacks, dealing <el>Chaos DMG</>. The final instance can consume Frames to generate <dn>1</> Digital Echo.",
				},
				{
					section: "Basic Attack: Vertical Breach",
					description:
						"Root access granted. Vertical breach initiated. Press Basic Attack while airborne to plunge, dealing <dn>1</> instance of <el>Chaos DMG</> upon impact. Increases DMG based on fall height, by up to <dn>100%</>.",
				},
				{
					section: "Basic Attack: Network Penetration",
					description:
						"Attack. Multiple layers of defense detected. Speedrun. Triggers Network Penetration in battle by holding Basic Attack during Brute-Force Hacking, dealing <el>Chaos DMG</>. During Shader Compile, Network Penetration locks onto the non-Boss enemy with the lowest HP. If the target's HP is below <dn>15%</>, they enter a special marked state and can be executed instantly, extending Shader Compile by <dn>2</>s.",
				},
				{
					section: "Critical Riposte: Zero-Latency Response",
					description:
						"Invincibility frames. Timing windows aligned. Flawless execution. Score recorded. Triggers when using Brute-Force Hacking after a Critical Dodge. Commands the Hand of Y to deal <dn>2</> instances of <el>Chaos DMG</> and reduce the target's Break by an additional amount. Gains Frames and can spend Frames to generate <dn>1</> Digital Echo.\nAllows up to <dn>3</> Digital Echoes to be deployed during Shader Compile.",
				},
				{
					section: "Basic Attack: Fast Track",
					description:
						"Path optimization: The shortest distance between two points is a straight line. Hack.\nPress the Aim button to enter aiming mode. Press Basic Attack to transform into a data stream and hack the selected electronic screen. Select another screen and activate the ability again to travel rapidly between the two screens.",
				},
				{
					section: "Basic Attack: Signal Jam",
					description:
						"Full signal blackout. Range: local network. Cleanup commencing.\nHold Basic Attack while out of combat to activate. Exe disrupts signals in the surrounding area, hacks electronic screens, and blocks external interference to focus on eliminating the target.",
				},
			],
			maxLvl: 10,
		},
		skill: {
			name: "Data Exfiltration",
			description: [
				{
					description:
						"localhost session established. Firewall breached. Scanning for target…\nTarget terminated. Redirecting…\nCommands the Hand of Y to deal multiple instances of <el>Chaos DMG</> and generate up to <dn>5</> Digital Echoes by consuming Exe's current Frames.\nAllows up to <dn>10</> Digital Echoes to be deployed during Shader Compile.",
				},
			],
			maxLvl: 10,
		},
		ultimate: {
			name: "Mesh Collision",
			description: [
				{
					description:
						"Error: Target address is null.\n// Exit the secret base and return to reality.\nreturn NULL;\nReconstructs reality digitally and enters Shader Compile state, commanding the Hand of Y to unleash multiple attacks that deal massive <el>Chaos DMG</> to targets in range. Generates up to <dn>10</> Digital Echoes consuming his current Frames.\nShader Compile lasts <dn>15</>s. While this state is active, Exe's resistance to Interruptions is enhanced, and his Basic Attacks, Redirect Skills, Support Skills, and Ultimate can consume Frames to generate Digital Echoes.",
				},
			],
			maxLvl: 10,
		},
		support: {
			name: "Remote Control",
			description: [
				{
					description:
						"Exe activates Remote Control, directing streams of data to bind the target. Triggers a data surge upon entering the field, dealing <dn>1</> instance of <el>Chaos DMG</>. Allows him to spend Frames to generate <dn>1</> Digital Echo.\nAllows up to <dn>3</> Digital Echoes to be deployed during Shader Compile.",
				},
			],
			maxLvl: 10,
		},
		passive1: {
			name: "Extra Score",
			description: [
				{
					description:
						"<sh>Nova Enhancement:</> Immediately raises Exe's Rating to SS if it is below SS when any team member triggers Nova.",
				},
			],
			maxLvl: 1,
		},
		passive2: {
			name: "Burst Overclock",
			description: [
				{
					description:
						"Reduces Exe's Redirect Skill cooldown by <dn>1</>s whenever a Digital Echo's attack deals DMG. Does not trigger if the remaining cooldown is below <dn>2</>s.\nGrants Exe a stack of <dn>2.5%</> DMG Bonus whenever an allied summon deals DMG. Each summon can grant up to <dn>2</> stacks, with a total cap of <dn>4</> stacks. The buff lasts until the end of battle.",
				},
			],
			maxLvl: 1,
		},
		lifeSkill1: {
			name: "Streamlined Operations",
			description: [
				{
					description:
						"<sh>Level 1:</> Reduces drivers' rest time by <dn>25%</> while Exe is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 2:</> Reduces the time drivers need to deliver orders by <dn>5%</> while Exe is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 3:</> Reduces drivers' rest time by <dn>25%</> while Exe is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 4:</> Reduces the time drivers need to deliver orders by <dn>5%</> while Exe is assigned as a Logistics Assistant at the Logistics Hub.",
				},
				{
					description:
						"<sh>Level 5:</> Increases the number of drivers you can dispatch at once by <dn>1</> while Exe is assigned as a Logistics Assistant at the Logistics Hub.",
				},
			],
			maxLvl: 5,
		},
		lifeSkill2: {
			name: "Energy Audit",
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
		hp: [1260, 3175, 4183, 5191, 6199, 7207, 8215, 9223, 10231, 11239, 12247, 13255, 14263, 15271],
		atk: [85, 166, 209, 251, 293, 336, 379, 421, 463, 506, 549, 591, 633, 676],
		def: [73, 184, 242, 300, 359, 418, 476, 534, 593, 652, 710, 768, 826, 884],
	},
	awakening: {
		tiers: [
			{
				tier: 1,
				name: "print Hello, My World!",
				description: "Increases Exe's <el>Chaos DMG</> by <dn>20%</> while his Rating is SS or higher.",
			},
			{
				tier: 2,
				name: "define X/Y",
				description: "Increases Exe's ATK by <dn>10%</>/<dn>12%</>/<dn>15%</>/<dn>20%</>/<dn>30%</> at Rating B/A/S/SS/SSS, respectively.",
			},
			{
				tier: 3,
				name: "for Playing Together Forever",
				description: "Causes Data Exfiltration to pull in enemies within range and reduce their Chaos Resistance by <dn>15%</> for <dn>12</>s.",
			},
			{
				tier: 4,
				name: "kill Process",
				description: "Increases DMG dealt by summons on the field by <dn>10%</>. Digital Echoes gain an additional <dn>30%</> DMG Bonus.",
			},
			{
				tier: 5,
				name: "null Pointer",
				description: "Causes Digital Echoes to release a shockwave when they vanish while Shader Compile from Exe's Ultimate is active. Each shockwave deals additional DMG equal to <dn>25.8%</> of ATK to targets in range. The DMG Ratio of Digital Echoes scales with the Basic Attack skill level.",
			},
			{
				tier: 6,
				name: "log Bone-Animating Code",
				description: "Restores HP equal to <dn>2%</> of ATK for each Frame gained when gaining Frames.\nIncreases Rating based on the number of Frames consumed each time Frames are spent.",
			},
		],
		resonances: [
			{
				tier: 3,
				name: "save A Future We Never Imagined",
				description: "Increases the skill levels of Basic Attack, Redirect Skill, and Ultimate by <dn>1</>. Increases Charge Efficiency by <dn>25%</>.\nPrevents Rating from decreasing for the rest of the battle.",
			},
			{
				tier: 6,
				name: "load The Unprovable Treasure",
				description: "Increases Rating buildup rate and Resistance to Interruptions by <dn>50%</>.\nUnlocks \"Ω Rating\". While at Ω Rating level, Exe accumulates Frames faster, and Awaken: define X/Y is modified to grant him an additional <dn>50%</> ATK.\nAllows Network Penetration to also execute Boss targets with less than <dn>5%</> HP while Shader Compile from Exe's Ultimate is active.",
			},
		],
	},
	bond: {
		gifts: [
			{ giftId: "SpecialGift_1074", xp: 1200, exclusive: true },
			{ giftId: "Furniture_Light_005", xp: 400 },
			{ giftId: "Furniture_Ornament_020", xp: 400 },
			{ giftId: "Furniture_Ornament_021", xp: 400 },
			{ giftId: "Food_003", xp: 100 },
			{ giftId: "Food_055", xp: 100 },
			{ giftId: "Food_058", xp: 100 },
			{ giftId: "Food_094", xp: 100 },
			{ giftId: "Food_098", xp: 100 },
		],
		milestoneRewards: [
			{ level: 1, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv2", count: 3 }] },
			{ level: 2, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "WeaponUpMaterial_lv3", count: 2 }, { itemId: "Friendship_1_1074", count: 1 }] },
			{ level: 3, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 2 }] },
			{ level: 4, rewards: [{ itemId: "Annulith", count: 10 }, { itemId: "CharacterUpMaterial_lv3", count: 3 }, { itemId: "Friendship_2_1074", count: 1 }] },
			{ level: 5, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "CityAbility_UpMaterial", count: 5 }] },
			{ level: 6, rewards: [{ itemId: "Annulith", count: 20 }, { itemId: "Friendship_3_1074", count: 1 }, { itemId: "Gold", count: 20000 }] },
			{ level: 7, rewards: [{ itemId: "Gold", count: 20000 }, { itemId: "Universal_stickers_1074", count: 1 }] },
			{ level: 8, rewards: [{ itemId: "Gold", count: 30000 }, { itemId: "Universal_avatar1_1074", count: 1 }, { itemId: "Friendship_4_1074", count: 1 }] },
			{ level: 9, rewards: [{ itemId: "Gold", count: 40000 }, { itemId: "Universal_frame_1074", count: 1 }] },
			{ level: 10, rewards: [{ itemId: "Gold", count: 50000 }, { itemId: "Universal_BusinessCard_1074", count: 1 }, { itemId: "Fashion_character_1074_nighty", count: 1 }] },
		],
	},
}
