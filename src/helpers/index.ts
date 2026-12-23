export { calculateWeaponCosts, weaponExpAmount } from "./calculateWeaponCosts"
export {
	calculateCharacterCosts,
	characterExpAmount,
} from "./calculateCharacterCosts"

export { getLinkedMaterials } from "./getLinkedMaterials"
export { getCraftRatio } from "./crafting"
export { getPhases } from "./getPhases"
export { getRarityName } from "./getRarityName"
export {
	getActivityDescription,
	getActivityName,
	getArcName,
	getArcTypeLabel,
	getElementLabel,
	getItemDisplayName,
	getMaterialName,
	getMaterialSourceLabel,
	getMaterialTypeLabel,
	getRankLabel,
} from "./gameLabels"
export { getCostAmount } from "./getCostAmountWithRarity"
export { getOptimizedImageUrl } from "./getOptimizedImageUrl"

export { parseDescription } from "./parseDescription"

export { generateNewCharacter } from "./generateNewCharacter"

export { signInWithGooglePopup } from "./signInWithGooglePopup"

export { isInitialSyncPending, setInitialSyncPending } from "./syncGate"

export {
	formatMinutesSeconds,
	formatTimeRemaining,
	getPixelsRefillTime,
	getNextPixelRecoveryTime,
} from "./staminaReset"

export {
	getDailyResetBoundaries,
	getWeeklyResetBoundaries,
	getMonthlyResetBoundaries,
	getBiWeeklyMondayResetBoundaries,
	getBiWeeklyWednesdayResetBoundaries,
	getSeasonalResetBoundaries,
	getCustomTaskResetBoundaries,
	getUpcomingResetDates,
} from "./resetBoundaries"

export {
	backupExport,
	backupImport,
	backupSetImport,
	eraseLocalData,
	erasePullHistory,
} from "@/helpers/backupData"

export {
	isNtePlannerBackup,
	parseNtePlannerImport,
} from "@/helpers/importNtePlanner"
export { isNteWizBackup, parseNteWizImport } from "@/helpers/importNteWiz"
export {
	isNteOptimizerExport,
	parseNteOptimizerImport,
} from "@/helpers/importNteOptimizer"
export {
	isNteExporterInventory,
	parseNteExporterInventory,
} from "@/helpers/importNteExporterInventory"
export type { ExternalImportResult } from "@/helpers/importExternal"
export {
	applyExternalImport,
	countIncomingPulls,
	getImportSections,
	hasExistingPlannerData,
	hasIncomingPlannerData,
	uniformImportModes,
	type AppliedExternalImportResult,
	type ImportMode,
	type ImportModes,
	type ImportSection,
} from "@/helpers/applyExternalImport"

export {
	isScarboroughPull,
	isArcRateUp,
	isRateUp,
	findPoolBanner,
	findRateUpBanner,
	isPullInBannerWindow,
	staticArcBanners,
	getResolvedGachaBanners,
	permanentRateupSet,
	calculateArcBannerPity,
	calculateCharacterBannerPity,
	calculatePityMap,
	calculatePullNumberMap,
	countUnloggedPulls,
} from "./calculatePity"

export { getBannerThemeColor } from "./getBannerThemeColor"
export {
	findPullBanner,
	findPullPoolBanner,
	poolIdForBanner,
	type PullBanner,
} from "./pullBanner"
export { findPullItem } from "./findPullItem"
export { stopPropagation } from "./stopPropagation"
export { randomId } from "./randomId"
