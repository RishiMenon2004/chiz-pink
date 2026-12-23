"use client"

import type {
	CharacterBondProgress,
	CharacterBondsRecord,
} from "@/types/character"

import { createRecordStore } from "@/helpers/storage/recordStore"
import { isInitialSyncPending } from "@/helpers/syncGate"

export const SERVER_FALLBACK: CharacterBondsRecord = {}

const store = createRecordStore<CharacterBondsRecord>(
	"characterBonds",
	SERVER_FALLBACK
)

export const characterBondsActions = {
	setProgress(characterId: string, progress: CharacterBondProgress) {
		if (typeof window === "undefined") return
		if (isInitialSyncPending()) return

		const level = Math.max(0, Math.floor(progress.level))
		const xp = Math.max(0, Math.floor(progress.xp))
		store.write({
			...store.read(),
			[characterId]: { level, xp },
		})
	},

	resetProgress(characterId: string) {
		if (typeof window === "undefined") return
		if (isInitialSyncPending()) return

		const current = store.read()
		if (!(characterId in current)) return
		const next = { ...current }
		delete next[characterId]
		store.write(next)
	},
}

export function useCharacterBondsStore() {
	const bonds = store.useValue()
	return {
		bonds,
		actions: characterBondsActions,
	}
}
