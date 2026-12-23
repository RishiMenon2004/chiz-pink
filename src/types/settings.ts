import type { GameServer } from "./server"
import type { CharacterBondsRecord } from "./character"
import type { ChecklistRecord } from "./checklist"
import type { Inventory } from "./inventory"
import type { StoredPlannerItem } from "./planner"
import type { PullsRecord } from "./pulls"

export type SettingsRecord = {
	appearance: {
		"use-cursors": boolean
		"use-hybrid-planner": boolean
	}
	behaviour: {
		"auto-claim": boolean
		"calendar-day-boundary": "server" | "local"
	}
	userdata: {
		nickname: string
		server: GameServer
		"current-stamina": number
		"max-stamina": number
		"last-stamina-reset": number
		"current-pixels": number
		"max-pixels": number
		"pixels-last-edited": number
	}
}

// Decoupled main payload for Convex cloud sync (checklist, inventory, planner, settings, bonds)
export type MainBackupData = {
	checklist: ChecklistRecord
	lastUpdated: number
	inventory: Inventory
	planner: StoredPlannerItem[]
	settings: SettingsRecord
	// Missing from backups made before bond tracking existed.
	characterBonds?: CharacterBondsRecord
}

// Decoupled gacha payload for Convex cloud sync
export type GachaBackupData = {
	gachaLastUpdated: number
	gachaPulls: PullsRecord
}

// Combined export/import format for local JSON file backup/restore
export type BackupData = MainBackupData & {
	gachaPulls: PullsRecord
	gachaLastUpdated?: number
}
