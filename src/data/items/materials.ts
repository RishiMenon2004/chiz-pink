import type { Material, MaterialSet } from "@/types/item"

import { EnumMaterialType, EnumRarity } from "./item"

/* Rewards */
export const diceLimited: Material = {
	id: "dice_limited",
	name: "Solid Dice",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.Reward,
	imageSrc: "rewards/dice_limited.webp",
	sources: [
		"Fair Exchange",
		"Circle Bounty: Elite",
		"Scarborough Fair: Limited Board",
	],
}

export const diceStandard: Material = {
	id: "dice_standard",
	name: "Fabricated Dice",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.Reward,
	imageSrc: "rewards/dice_standard.webp",
	sources: [
		"Fair Exchange",
		"Circle Bounty: Standard",
		"Scarborough Fair: Permanent Board",
	],
}

export const lostPiece: Material = {
	id: "lost_piece",
	name: "Lost Piece",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Reward,
	imageSrc: "rewards/lost_piece.webp",
	sources: ["Scarborough Fair"],
}

export const warpPiece: Material = {
	id: "warp_piece",
	name: "Warp Piece",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.Reward,
	imageSrc: "rewards/warp_piece.webp",
	sources: ["Scarborough Fair"],
}

/* Cosmetics - Outfits */
export const phoenixKick: Material = {
	id: "phoenix_kick",
	name: "Phoenix Kick",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/phoenix_kick.webp",
	sources: [],
}

export const pricelessOrchid: Material = {
	id: "priceless_orchid",
	name: "Priceless Orchid",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/priceless_orchid.webp",
	sources: [],
}

export const newMoonLullaby: Material = {
	id: "new_moon_lullaby",
	name: "New Moon Lullaby",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/new_moon_lullaby.webp",
	sources: [],
}

export const clearSkies: Material = {
	id: "clear_skies",
	name: "Clear Skies",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/clear_skies.webp",
	sources: [],
}

export const studentOfTerrasea: Material = {
	id: "student_of_terrasea",
	name: "Student of Terrasea",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/student_of_terrasea.webp",
	sources: [],
}

export const archmage: Material = {
	id: "archmage",
	name: "Archmage",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/archmage.webp",
	sources: [],
}

export const autumnVignette: Material = {
	id: "autumn_vignette",
	name: "Autumn Vignette",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/autumn_vignette.webp",
	sources: [],
}

export const surfingAmongStars: Material = {
	id: "surfing_among_stars",
	name: "Surfing Among Stars",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/surfing_among_stars.webp",
	sources: [],
}

export const rougeEtNoir: Material = {
	id: "rouge_et_noir",
	name: "Rouge et Noir",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/rouge_et_noir.webp",
	sources: [],
}

export const shiningIdol: Material = {
	id: "shining_idol",
	name: "Shining Idol",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/shining_idol.webp",
	sources: [],
}

export const driftingPetals: Material = {
	id: "drifting_petals",
	name: "Drifting Petals",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/drifting_petals.webp",
	sources: [],
}

export const blueSnow: Material = {
	id: "blue_snow",
	name: "Blue Snow",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/blue_snow.webp",
	sources: [],
}

export const indigoMoon: Material = {
	id: "indigo_moon",
	name: "Indigo Moon",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/indigo_moon.webp",
	sources: [],
}

export const irisConcerto: Material = {
	id: "iris_concerto",
	name: "Iris Concerto",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/outfits/iris_concerto.webp",
	sources: [],
}

/* Cosmetics - Gliders */
export const underboss: Material = {
	id: "underboss",
	name: "Underboss-of-the-Underboss",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/underboss.webp",
	sources: [],
}

export const orchidBreeze: Material = {
	id: "orchid_breeze",
	name: "Orchid Breeze",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/orchid_breeze.webp",
	sources: [],
}

export const tomatoDuo: Material = {
	id: "tomato_duo",
	name: "Tomato Duo",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/tomato_duo.webp",
	sources: [],
}

export const skyrider: Material = {
	id: "skyrider",
	name: "Skyrider",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/skyrider.webp",
	sources: [],
}

export const overcastCanopy: Material = {
	id: "overcast_canopy",
	name: "Overcast Canopy",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/overcast_canopy.webp",
	sources: [],
}

export const sheepcopter: Material = {
	id: "sheepcopter",
	name: "Sheepcopter",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/sheepcopter.webp",
	sources: [],
}

export const scarletSash: Material = {
	id: "scarlet_sash",
	name: "Scarlet Sash",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/scarlet_sash.webp",
	sources: [],
}

export const superSpecter: Material = {
	id: "super_specter",
	name: "Super Specter",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/super_specter.webp",
	sources: [],
}

export const theHarbinger: Material = {
	id: "the_harbinger",
	name: "The Harbinger",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/the_harbinger.webp",
	sources: [],
}

export const dayAdrift: Material = {
	id: "day_adrift",
	name: "Day Adrift",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/day_adrift.webp",
	sources: [],
}

export const joyBuoy: Material = {
	id: "joy_buoy",
	name: "Joy Buoy",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/joy_buoy.webp",
	sources: [],
}

export const handOfY: Material = {
	id: "hand_of_y",
	name: "Hand of Y",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/hand_of_y.webp",
	sources: [],
}

export const flightsOfFancy: Material = {
	id: "flights_of_fancy",
	name: "Flights of Fancy",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/flights_of_fancy.webp",
	sources: [],
}

export const sugarcloudTrail: Material = {
	id: "sugarcloud_trail",
	name: "Sugarcloud Trail",
	materialType: EnumMaterialType.Reward,
	rarity: EnumRarity.Epic,
	imageSrc: "rewards/cosmetics/gliders/sugarcloud_trail.webp",
	sources: [],
}

/* Currencies */
export const annulith: Material = {
	id: "annulith",
	name: "Annulith",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.Currency,
	imageSrc: "currency_annulith.webp",
	sources: [],
}

export const beetleCoin: Material = {
	id: "beetle_coin",
	name: "Beetle Coin",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Currency,
	imageSrc: "currency_beetle_coin.webp",
	sources: [
		"Houdinii's Magic Stage",
		"Hunter Exchange",
		"Material Selection Box",
	],
}

export const fons: Material = {
	id: "fons",
	name: "Fons",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Currency,
	imageSrc: "currency_fons.webp",
	sources: ["Hethereau Hobbies", "Fair Exchange"],
}

export const characterPixel: Material = {
	id: "characterPixel",
	name: "Character Pixel",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Currency,
	imageSrc: "stamina_pixels.webp",
	sources: [],
}

export const cityStamina: Material = {
	id: "cityStamina",
	name: "City Stamina",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Currency,
	imageSrc: "stamina_city.webp",
	sources: [],
}

/* Weekly Boss Drops - Talent*/
export const goodBoyStamp: Material = {
	id: "good_boy_stamp",
	name: "Good Boy Stamp",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.WeeklyBossDrop,
	imageSrc: "weekly_good_boy_stamp.webp",
	sources: ['Anomaly Pilgrimage: "Morphix"'],
}

export const dressSleevesOfVanity: Material = {
	id: "dress_sleeves_of_vanity",
	name: "Dress Sleeves of Vanity",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.WeeklyBossDrop,
	imageSrc: "weekly_dress_sleeves_of_vanity.webp",
	sources: ['Anomaly Pilgrimage: "The Never-ending Arachne"'],
}

export const eternalMemory: Material = {
	id: "eternal_memory",
	name: "Eternal Memory",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.WeeklyBossDrop,
	imageSrc: "weekly_eternal_memory.webp",
	sources: ['Anomaly Pilgrimage: "Debt Collector"'],
}

export const hollowflowerSeed: Material = {
	id: "hollowflower_seed",
	name: "Hollowflower Seeds",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.WeeklyBossDrop,
	imageSrc: "weekly_hollowflower_seed.webp",
	sources: ['Anomaly Pilgrimage: "Amber Broodmother"'],
}

export const smolderingBranches: Material = {
	id: "smoldering_branches",
	name: "Smoldering Branch",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.WeeklyBossDrop,
	imageSrc: "weekly_smoldering_branches.webp",
	sources: ['Anomaly Pilgrimage: "Inquisitor"'],
}

/* Character Experience */
export const eliteHunterGuide: Material = {
	id: "elite_hunter_guide",
	name: "Elite Hunter Guide",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.CharacterExp,
	imageSrc: "exp_elite_hunter_guide.webp",
	sources: [
		"Houdinii's Magic Stage",
		"Hunter Exchange",
		"Material Selection Box",
	],
	linkedMaterials: ["senior_hunter_guide", "rising_hunter_guide"],
}

export const seniorHunterGuide: Material = {
	id: "senior_hunter_guide",
	name: "Senior Hunter Guide",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.CharacterExp,
	imageSrc: "exp_senior_hunter_guide.webp",
	sources: [
		"Houdinii's Magic Stage",
		"Hunter Exchange",
		"Material Selection Box",
	],
	linkedMaterials: ["elite_hunter_guide", "rising_hunter_guide"],
}

export const risingHunterGuide: Material = {
	id: "rising_hunter_guide",
	name: "Rising Hunter Guide",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.CharacterExp,
	imageSrc: "exp_rising_hunter_guide.webp",
	sources: [
		"Houdinii's Magic Stage",
		"Hunter Exchange",
		"Material Selection Box",
	],
	linkedMaterials: ["elite_hunter_guide", "senior_hunter_guide"],
}

export const expHunterGuideSet: MaterialSet = [
	risingHunterGuide,
	seniorHunterGuide,
	eliteHunterGuide,
]

/* Character Ascension */
export const paradoxicalWhispers: Material = {
	id: "paradoxical_whispers",
	name: "Paradoxical Whispers",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_paradoxical_whispers.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["obscure_whispers", "lost_whispers"],
}

export const obscureWhispers: Material = {
	id: "obscure_whispers",
	name: "Obscure Whispers",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_obscure_whispers.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["paradoxical_whispers", "lost_whispers"],
}

export const lostWhispers: Material = {
	id: "lost_whispers",
	name: "Lost Whispers",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_lost_whispers.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["paradoxical_whispers", "obscure_whispers"],
}

export const ascWhispersSet: MaterialSet = [
	lostWhispers,
	obscureWhispers,
	paradoxicalWhispers,
]

export const chaosSilhouette: Material = {
	id: "chaos_silhouette",
	name: "Chaos Silhouette",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_chaos_silhouette.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["blurred_silhouette", "fading_silhouette"],
}

export const blurredSilhouette: Material = {
	id: "blurred_silhouette",
	name: "Blurred Silhouette",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_blurred_silhouette.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["chaos_silhouette", "fading_silhouette"],
}

export const fadingSilhouette: Material = {
	id: "fading_silhouette",
	name: "Fading Silhouette",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_fading_silhouette.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["chaos_silhouette", "blurred_silhouette"],
}

export const ascSilhouetteSet: MaterialSet = [
	fadingSilhouette,
	blurredSilhouette,
	chaosSilhouette,
]

export const distortedNumeral: Material = {
	id: "distorted_numeral",
	name: "Distorted Numeral",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_distorted_numeral.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["unsolved_numeral", "blurred_numeral"],
}

export const unsolvedNumeral: Material = {
	id: "unsolved_numeral",
	name: "Unsolved Numeral",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_unsolved_numeral.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["distorted_numeral", "blurred_numeral"],
}

export const blurredNumeral: Material = {
	id: "blurred_numeral",
	name: "Blurred Numeral",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_blurred_numeral.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["distorted_numeral", "unsolved_numeral"],
}

export const ascNumeralSet: MaterialSet = [
	blurredNumeral,
	unsolvedNumeral,
	distortedNumeral,
]

export const transcendentDelusions: Material = {
	id: "transcendent_delusions",
	name: "Transcendent Delusions",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_transcendent_delusions.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["yearning_delusions", "suspended_delusions"],
}

export const yearningDelusions: Material = {
	id: "yearning_delusions",
	name: "Yearning Delusions",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_yearning_delusions.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["transcendent_delusions", "suspended_delusions"],
}

export const suspendedDelusions: Material = {
	id: "suspended_delusions",
	name: "Suspended Delusions",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.CharacterAscension,
	imageSrc: "ascension_suspended_delusions.webp",
	sources: ["Anomaly Drop", "Crafting", "Hunter Exchange"],
	linkedMaterials: ["transcendent_delusions", "yearning_delusions"],
}

export const ascDelusionsSet: MaterialSet = [
	suspendedDelusions,
	yearningDelusions,
	transcendentDelusions,
]

/* Boss Drops - Character Ascension */
export const waterMoonPick: Material = {
	id: "water_moon_pick",
	name: "Water Moon Pick",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.BossDrop,
	imageSrc: "boss_water_moon_pick.webp",
	sources: ['Anomaly Hunt: "Beat King"', "Material Selection Box"],
}

export const chargingKnightSparkPlug: Material = {
	id: "charging_knight_spark_plug",
	name: "Charging Knight Spark Plug",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.BossDrop,
	imageSrc: "boss_charging_knight_spark_plug.webp",
	sources: ['Anomaly Hunt: "Headless Rider"', "Material Selection Box"],
}

export const confessionalFLowerSeed: Material = {
	id: "confessional_flower_seed",
	name: "Confessional Flower Seed",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.BossDrop,
	imageSrc: "boss_confessional_flower_seed.webp",
	sources: ['Anomaly Hunt: "Serenetti"', "Material Selection Box"],
}

export const aPageFromDelusionsShore: Material = {
	id: "a_page_from_delusions_shore",
	name: "A Page from Delusion's Shore",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.BossDrop,
	imageSrc: "boss_a_page_from_delusions_shore.webp",
	sources: ['Anomaly Hunt: "Black Tome"', "Material Selection Box"],
}

export const tearOfTheSea: Material = {
	id: "tear_of_the_sea",
	name: "Tear of The Sea",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.BossDrop,
	imageSrc: "boss_tear_of_the_sea.webp",
	sources: ['Anomaly Hunt: "Sea Prisoner"', "Material Selection Box"],
}

export const nestGuardFragment: Material = {
	id: "nest_guard_fragment",
	name: "Nest Guard Fragment",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.BossDrop,
	imageSrc: "boss_nest_guard_fragment.webp",
	sources: ['Anomaly Hunt: "Nestbound Bird"', "Material Selection Box"],
}

export const colorfulTicketStub: Material = {
	id: "colorful_ticket_stub",
	name: "Colorful Ticket Stub",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.BossDrop,
	imageSrc: "boss_colorful_ticket_stub.webp",
	sources: ['Anomaly Hunt: "Swallowtail"', "Material Selection Box"],
}

/* Substitutes */
export const expansionCore: Material = {
	id: "expansion_core",
	name: "Expansion Core",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "convert_expansion_core.webp",
	sources: ["Hunter Exchange"],
}

export const heterogeneousUnit: Material = {
	id: "heterogeneous_unit",
	name: "Heterogeneous Unit",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "convert_heterogeneous_unit.webp",
	sources: ["999 Nights", "Events"],
}

/* Selection boxes */
const each = (amount: number, ...ids: string[]) =>
	ids.map((id) => ({ id, amount }))

export const anomalyPilgrimageSelectionBox: Material = {
	id: "anomaly_pilgrimage_selection_box",
	name: "Anomaly Pilgrimage Material Selection Box",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_anomaly_material.webp",
	showOptionsBadge: true,
	sources: ["Ebisu Auction House", "Events"],
	selectionOptions: each(
		1,
		"good_boy_stamp",
		"dress_sleeves_of_vanity",
		"eternal_memory"
	),
}

export const anomalyPilgrimageSelectionBox2: Material = {
	id: "anomaly_pilgrimage_selection_box_2",
	name: "Anomaly Pilgrimage Material Selection Box II",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_anomaly_material.webp",
	showOptionsBadge: true,
	sources: ["Events"],
	selectionOptions: each(
		1,
		"good_boy_stamp",
		"dress_sleeves_of_vanity",
		"eternal_memory",
		"hollowflower_seed"
	),
}

export const anomalyPilgrimageSelectionBox3: Material = {
	id: "anomaly_pilgrimage_selection_box_3",
	name: "Anomaly Pilgrimage Material Selection Box III",
	rarity: EnumRarity.Epic,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_anomaly_material.webp",
	showOptionsBadge: true,
	sources: ["Events"],
	selectionOptions: each(
		1,
		"good_boy_stamp",
		"dress_sleeves_of_vanity",
		"eternal_memory",
		"hollowflower_seed",
		"smoldering_branches"
	),
}

export const anomalyHuntSelectionBox: Material = {
	id: "anomaly_hunt_selection_box",
	name: "Anomaly Hunt Material Selection Box",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_anomaly_material.webp",
	showOptionsBadge: true,
	sources: ["Hunter Exchange"],
	selectionOptions: each(
		1,
		"confessional_flower_seed",
		"charging_knight_spark_plug",
		"a_page_from_delusions_shore",
		"water_moon_pick",
		"nest_guard_fragment",
		"colorful_ticket_stub",
		"tear_of_the_sea"
	),
}

// The game also offers Manhole Crook ×15, which the site doesn't track.
export const developmentExpSelectionBox: Material = {
	id: "development_exp_selection_box",
	name: "Development EXP Selection Box I",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_development_exp.webp",
	sources: ["Circle Bounty"],
	selectionOptions: [
		...each(15, "senior_hunter_guide", "colorless_dye"),
		...each(35000, "beetle_coin"),
	],
}

// The game also offers Manhole Boss ×15, which the site doesn't track.
export const developmentExpSelectionBox2: Material = {
	id: "development_exp_selection_box_2",
	name: "Development EXP Selection Box II",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_development_exp_2.webp",
	sources: ["Circle Bounty"],
	selectionOptions: [
		...each(15, "elite_hunter_guide", "chaotic_dye"),
		...each(150000, "beetle_coin"),
	],
}

export const anomalyMaterialSelectionBox: Material = {
	id: "anomaly_material_selection_box",
	name: "Anomaly Material Selection Box I",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_anomaly_ascension.webp",
	sources: ["Circle Bounty", "Hunter Exchange"],
	selectionOptions: each(
		1,
		"lost_whispers",
		"fading_silhouette",
		"blurred_numeral",
		"suspended_delusions"
	),
}

export const arcAscensionSelectionBox: Material = {
	id: "arc_ascension_selection_box",
	name: "Arc Ascension Material Selection Box I",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_arc_ascension.webp",
	sources: ["Circle Bounty", "Hunter Exchange"],
	selectionOptions: each(
		1,
		"iron_apple_seed",
		"beaty",
		"liquid_dream_trial_kit",
		"flavorless_cold_dessert",
		"beginner_drama_core"
	),
}

export const esperMaterialSelectionBox: Material = {
	id: "esper_material_selection_box",
	name: "Character Esper Material Selection Box I",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_esper_material.webp",
	sources: ["Circle Bounty", "Hunter Exchange"],
	selectionOptions: each(
		1,
		"nestlings_longing",
		"fng",
		"first_expectations",
		"synchronicity_of_thought",
		"hesitation_of_the_waves"
	),
}

export const esperAbilitySelectionBox: Material = {
	id: "esper_ability_selection_box",
	name: "Character Esper Ability Selection Box I",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_esper_ability.webp",
	sources: ["Circle Bounty"],
	selectionOptions: each(
		8,
		"synchronicity_of_thought",
		"nestlings_longing",
		"fng",
		"first_expectations",
		"hesitation_of_the_waves",
		"iron_apple_seed",
		"beaty",
		"liquid_dream_trial_kit",
		"flavorless_cold_dessert",
		"beginner_drama_core"
	),
}

export const esperAbilitySelectionBox2: Material = {
	id: "esper_ability_selection_box_2",
	name: "Character Esper Ability Selection Box II",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Substitute,
	imageSrc: "box_esper_ability_2.webp",
	sources: ["Circle Bounty"],
	selectionOptions: each(
		10,
		"doves_flutter",
		"co",
		"known_weariness",
		"resonance_of_faith",
		"suspended_whispers",
		"silver_apple_seed",
		"versey",
		"liquid_dream_travel_kit",
		"plain_cold_dessert",
		"master_drama_core"
	),
}

/* Talent */
export const theOliveBranch: Material = {
	id: "the_olive_branch",
	name: "The Olive Branch",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_the_olive_branch.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["doves_flutter", "nestlings_longing"],
}

export const dovesFlutter: Material = {
	id: "doves_flutter",
	name: "Dove's Flutter",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_doves_flutter.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["the_olive_branch", "nestlings_longing"],
}

export const nestlingsLonging: Material = {
	id: "nestlings_longing",
	name: "Nestling's Longing",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_nestlings_longing.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["the_olive_branch", "doves_flutter"],
}

export const talentBirdSet: MaterialSet = [
	nestlingsLonging,
	dovesFlutter,
	theOliveBranch,
]

export const whiteRose: Material = {
	id: "white_rose",
	name: "White Rose",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_white_rose.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["co", "fng"],
}

export const co: Material = {
	id: "co",
	name: "CO",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_co.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["white_rose", "fng"],
}

export const fng: Material = {
	id: "fng",
	name: "FNG",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_fng.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["white_rose", "co"],
}

export const talentRoseSet: MaterialSet = [fng, co, whiteRose]

export const blackHat: Material = {
	id: "black_hat",
	name: "Black Hat",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_black_hat.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["known_weariness", "first_expectations"],
}

export const knownWeariness: Material = {
	id: "known_weariness",
	name: "Known Weariness",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_known_weariness.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["black_hat", "first_expectations"],
}

export const firstExpectations: Material = {
	id: "first_expectations",
	name: "First Expectations",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_first_expectations.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["black_hat", "known_weariness"],
}

export const talentMagicSet: MaterialSet = [
	firstExpectations,
	knownWeariness,
	blackHat,
]

export const heartRacingNight: Material = {
	id: "heart_racing_night",
	name: "Heart-Racing Night",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_heart_racing_night.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["resonance_of_faith", "synchronicity_of_thought"],
}

export const resonanceOfFaith: Material = {
	id: "resonance_of_faith",
	name: "Resonance of Faith",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_resonance_of_faith.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["heart_racing_night", "synchronicity_of_thought"],
}

export const synchronicityOfThought: Material = {
	id: "synchronicity_of_thought",
	name: "Synchronicity of Thought",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_synchronicity_of_thought.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["heart_racing_night", "resonance_of_faith"],
}

export const talentHeartSet: MaterialSet = [
	synchronicityOfThought,
	resonanceOfFaith,
	heartRacingNight,
]

export const theSecondSelf: Material = {
	id: "the_second_self",
	name: "The Second Self",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_the_second_self.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["suspended_whispers", "hesitation_of_the_waves"],
}

export const suspendedWhispers: Material = {
	id: "suspended_whispers",
	name: "Suspended Whispers",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_suspended_whispers.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["the_second_self", "hesitation_of_the_waves"],
}

export const hesitationOfTheWaves: Material = {
	id: "hesitation_of_the_waves",
	name: "Hesitation of the Waves",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.Talent,
	imageSrc: "skill_hesitation_of_the_waves.webp",
	sources: ["Houdinii's Schemes", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["the_second_self", "suspended_whispers"],
}

export const talentTarotSet: MaterialSet = [
	hesitationOfTheWaves,
	suspendedWhispers,
	theSecondSelf,
]

export const dreamlessSeed: Material = {
	id: "dreamless_seed",
	name: "Dreamless Seed",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.Talent,
	imageSrc: "city_dreamless_seed.webp",
	sources: ["Daily Activity", "Fair Exchange", "Hunter Exchange"],
}

/* Weapon Ascension */
export const goldenAppleSeed: Material = {
	id: "golden_apple_seed",
	name: "Golden Apple Seed",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_golden_appleseed.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["silver_apple_seed", "iron_apple_seed"],
}

export const silverAppleSeed: Material = {
	id: "silver_apple_seed",
	name: "Silver Apple Seed",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_silver_appleseed.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["golden_apple_seed", "iron_apple_seed"],
}

export const ironAppleSeed: Material = {
	id: "iron_apple_seed",
	name: "Iron Apple Seed",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_iron_appleseed.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["golden_apple_seed", "silver_apple_seed"],
}

export const ascAppleSeedSet: MaterialSet = [
	ironAppleSeed,
	silverAppleSeed,
	goldenAppleSeed,
]

export const harmony: Material = {
	id: "harmony",
	name: "Harmony",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_harmony.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["versey", "beaty"],
}

export const versey: Material = {
	id: "versey",
	name: "Versey",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_versey.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["harmony", "beaty"],
}

export const beaty: Material = {
	id: "beaty",
	name: "Beaty",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_beaty.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["harmony", "versey"],
}

export const ascMusicSet: MaterialSet = [beaty, versey, harmony]

export const liquidDreamCan: Material = {
	id: "liquid_dream_can",
	name: "Liquid Dream Can",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_liquid_dream_can.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["liquid_dream_travel_kit", "liquid_dream_trial_kit"],
}

export const liquidDreamTravelKit: Material = {
	id: "liquid_dream_travel_kit",
	name: "Liquid Dream Travel Kit",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_liquid_dream_travel_kit.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["liquid_dream_can", "liquid_dream_trial_kit"],
}

export const liquidDreamTrialKit: Material = {
	id: "liquid_dream_trial_kit",
	name: "Liquid Dream Trial Kit",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_liquid_dream_trial_kit.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["liquid_dream_can", "liquid_dream_travel_kit"],
}

export const ascLiquidDreamSet: MaterialSet = [
	liquidDreamTrialKit,
	liquidDreamTravelKit,
	liquidDreamCan,
]

export const specialColdDessert: Material = {
	id: "special_cold_dessert",
	name: "Special Cold Dessert",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_special_cold_dessert.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["plain_cold_dessert", "flavorless_cold_dessert"],
}

export const plainColdDessert: Material = {
	id: "plain_cold_dessert",
	name: "Plain Cold Dessert",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_plain_cold_dessert.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["special_cold_dessert", "flavorless_cold_dessert"],
}

export const flavorlessColdDessert: Material = {
	id: "flavorless_cold_dessert",
	name: "Flavorless Cold Dessert",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_flavorless_cold_dessert.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["special_cold_dessert", "plain_cold_dessert"],
}

export const ascColdDessertSet: MaterialSet = [
	flavorlessColdDessert,
	plainColdDessert,
	specialColdDessert,
]

export const collectorsDramaCore: Material = {
	id: "collectors_drama_core",
	name: "Collector's Drama Core",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_collectors_drama_core.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["master_drama_core", "beginner_drama_core"],
}

export const masterDramaCore: Material = {
	id: "master_drama_core",
	name: "Master Drama Core",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_master_drama_core.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["collectors_drama_core", "beginner_drama_core"],
}

export const beginnerDramaCore: Material = {
	id: "beginner_drama_core",
	name: "Beginner Drama Core",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.WeaponAscension,
	imageSrc: "wpascension_beginner_drama_core.webp",
	sources: ["Bubble Can Factory", "Hunter Exchange", "Material Selection Box"],
	linkedMaterials: ["collectors_drama_core", "master_drama_core"],
}

export const ascDramaCoreSet: MaterialSet = [
	beginnerDramaCore,
	masterDramaCore,
	collectorsDramaCore,
]

/* Weapon Experience */
export const chaoticDye: Material = {
	id: "chaotic_dye",
	name: "Chaotic Dye",
	rarity: EnumRarity.Rare,
	materialType: EnumMaterialType.WeaponExp,
	imageSrc: "wpexp_chaotic_dye.webp",
	sources: [
		"Houdinii's Magic Stage",
		"Hunter Exchange",
		"Material Selection Box",
	],
	linkedMaterials: ["colorless_dye", "light_dye"],
}

export const colorlessDye: Material = {
	id: "colorless_dye",
	name: "Colorless Dye",
	rarity: EnumRarity.Uncommon,
	materialType: EnumMaterialType.WeaponExp,
	imageSrc: "wpexp_colorless_dye.webp",
	sources: [
		"Houdinii's Magic Stage",
		"Hunter Exchange",
		"Material Selection Box",
	],
	linkedMaterials: ["chaotic_dye", "light_dye"],
}

export const lightDye: Material = {
	id: "light_dye",
	name: "Light Dye",
	rarity: EnumRarity.Common,
	materialType: EnumMaterialType.WeaponExp,
	imageSrc: "wpexp_light_dye.webp",
	sources: [
		"Houdinii's Magic Stage",
		"Hunter Exchange",
		"Material Selection Box",
	],
	linkedMaterials: ["chaotic_dye", "colorless_dye"],
}

export const expDyeSet: MaterialSet = [lightDye, colorlessDye, chaoticDye]
