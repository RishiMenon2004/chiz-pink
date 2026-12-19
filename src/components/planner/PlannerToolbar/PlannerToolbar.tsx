"use client"

import {
	AddNewArcContext,
	AddNewCharContext,
	useLocale,
	usePlannerSectionContext,
	useT,
} from "@/contexts"

import { ModalContainer, PullOutToolbar } from "@/components/layout"

import { styles as toolbarStyles } from "@/components/layout/PullOutToolbar"
import styles from "@/components/planner/RenderPlanner/renderPlanner.module.css"
import { ConfigCheckbox } from "@/components/settings"
import { useState } from "react"
import { createPortal } from "react-dom"
import { usePlannerStore, useSettingsStore } from "@/hooks"
import { usePlannerItems } from "@/hooks/usePlannerItems"
import { KeyMouseEventType } from "@/types"
import { generateNewCharacter } from "@/helpers"
import { PlannerAddArcBox } from "../AddArcBox"
import { PlannerAddCharacterBox } from "../AddCharacterBox"
import { EnumItemLvls } from "@/data/items"
import { getAllArcsList } from "@/data/arcs"
import { WeaponRecord } from "@/types/planner"
import { useRouter, useSelectedLayoutSegment } from "next/navigation"
import { DragDropProvider } from "@dnd-kit/react"
import { Feedback } from "@dnd-kit/dom"
import { PlannerReorderBox } from "@/components/layout/ReorderBox/PlannerReorderBox"
import { getItemStatus } from "@/helpers/bannerStatus"
import { localizePath } from "@/helpers/locale"
import { isInitialSyncPending } from "@/helpers/syncGate"

export function PlannerToolbar() {
	const t = useT()
	const locale = useLocale()
	const router = useRouter()
	const { isLoaded, actions } = usePlannerStore()
	const { settings, actions: settingsActions } = useSettingsStore()

	const combinedEnabled = settings.appearance?.["use-hybrid-planner"] ?? false

	const segment = useSelectedLayoutSegment()
	const { section } = usePlannerSectionContext()
	const plannerType = segment ? section : "both"

	const { items, itemsList, handleDragEnd } = usePlannerItems(plannerType)

	const [showAddChar, setShowAddChar] = useState(false)
	const handleStartAddingChar = () => setShowAddChar(true)
	const addCharacter = (e: KeyMouseEventType, charID: string) => {
		e.stopPropagation()
		actions.addCharacter(generateNewCharacter(charID))
		setShowAddChar(false)
	}
	const cancelAddChar = (e: KeyMouseEventType) => {
		e.stopPropagation()
		setShowAddChar(false)
	}

	const [newArcRecord, setNewArcRecord] = useState<Omit<
		WeaponRecord,
		"uid" | "requiredMaterials" | "isDisabled"
	> | null>(null)
	const handleStartAddingArc = () =>
		setNewArcRecord({
			id:
				getAllArcsList().find(
					(arc) =>
						!arc.isPlaceholder &&
						getItemStatus(arc, Date.now()) === "featured"
				)?.id || "us",
			currentLvl: EnumItemLvls.Lvl1,
			targetLvl: EnumItemLvls.Lvl80,
		})
	const addArc = (e: KeyMouseEventType) => {
		e.stopPropagation()
		if (newArcRecord) actions.addWeapon(newArcRecord)
		setNewArcRecord(null)
	}
	const cancelAddArc = (e: KeyMouseEventType) => {
		e.stopPropagation()
		setNewArcRecord(null)
	}

	const [showReorder, setShowReorder] = useState(false)
	const closeReorder = (e: KeyMouseEventType) => {
		e.stopPropagation()
		setShowReorder(false)
	}

	return (
		<PullOutToolbar>
			{(plannerType === "characters" || plannerType === "both") && (
				<button
					className={`pill-button ${toolbarStyles.toolbarButton} ${toolbarStyles.add}`}
					onClick={handleStartAddingChar}>
					{t("planner.toolbar.addCharacter")}
				</button>
			)}
			<AddNewCharContext.Provider value={{ addCharacter }}>
				{showAddChar &&
					createPortal(
						<ModalContainer onClickOut={cancelAddChar}>
							<PlannerAddCharacterBox onCancel={cancelAddChar} />
						</ModalContainer>,
						document.body
					)}
			</AddNewCharContext.Provider>

			{(plannerType === "arcs" || plannerType === "both") && (
				<button
					className={`pill-button ${toolbarStyles.toolbarButton} ${toolbarStyles.add}`}
					onClick={handleStartAddingArc}>
					{t("planner.toolbar.addArc")}
				</button>
			)}
			<AddNewArcContext.Provider value={{ newArcRecord, setNewArcRecord }}>
				{newArcRecord &&
					createPortal(
						<ModalContainer onClickOut={cancelAddArc}>
							<PlannerAddArcBox
								onConfirm={addArc}
								onCancel={cancelAddArc}
							/>
						</ModalContainer>,
						document.body
					)}
			</AddNewArcContext.Provider>

			<button
				disabled={isLoaded && (itemsList.length ?? 0) <= 1}
				suppressHydrationWarning
				className={`pill-button ${toolbarStyles.toolbarButton} ${styles.hideOnDesktop}`}
				onClick={() => {
					if (!isLoaded || (itemsList.length ?? 0) <= 1) return
					setShowReorder(true)
				}}>
				{t("planner.toolbar.adjustPriority")}
			</button>
			{showReorder &&
				createPortal(
					<ModalContainer onClickOut={closeReorder}>
						<DragDropProvider
							plugins={(defaults) => [
								...defaults,
								Feedback.configure({
									dropAnimation: null,
								}),
							]}
							onDragEnd={handleDragEnd}>
							<PlannerReorderBox items={items} />
						</DragDropProvider>
					</ModalContainer>,
					document.body
				)}

			<label className={`pill-button ${styles.pageConfig}`}>
				<ConfigCheckbox
					name={t("planner.toolbar.hybridPlanner")}
					checked={combinedEnabled}
					onChange={() => {
						if (isInitialSyncPending()) return
						const nextCombined = !combinedEnabled
						settingsActions.setConfig("appearance", {
							"use-hybrid-planner": nextCombined,
						})
						router.replace(
							localizePath(
								nextCombined ? "/planner" : "/planner/characters",
								locale
							)
						)
					}}
				/>
			</label>
		</PullOutToolbar>
	)
}
