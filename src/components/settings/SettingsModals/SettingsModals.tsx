"use client"

import { Session } from "next-auth"
import { useState } from "react"

import {
	countIncomingPulls,
	getImportSections,
	getZeroedMaterials,
	uniformImportModes,
	type AppliedExternalImportResult,
	type ImportMode,
	type ImportModes,
	type ImportSection,
} from "@/helpers/applyExternalImport"
import { getMaterialName } from "@/helpers/gameLabels"
import { ExternalImportResult } from "@/helpers/importExternal"

import { useInventoryStore } from "@/hooks/useInventoryStore"

import { findMaterial } from "@/data/items"

import {
	AlertContainer,
	ModalContainer,
} from "@/components/layout"
import {
	alertTextBox,
	alertMessage,
} from "@/components/layout/Alert/AlertContainer"

import { useCloudSyncContext, useT } from "@/contexts"

import styles from "./settingsModals.module.css"

export type SettingsImportError =
	| "readFailed"
	| "invalidJson"
	| "unsupportedFormat"
	| "noMaterials"

/* ------------------------------------------------------------------ */
/*  Import error notice                                                */
/* ------------------------------------------------------------------ */

export function ImportErrorModal({
	importError,
	onClose,
}: {
	importError: SettingsImportError | null
	onClose: () => void
}) {
	const t = useT()

	if (!importError) return null

	return (
		<ModalContainer onClickOut={onClose}>
			<AlertContainer
				type="acknowledge"
				confirmLabel={t("settings.modals.importError.confirm")}
				onConfirm={onClose}>
				{t("settings.modals.importError.title")}
				<br />
				<p className={alertMessage}>
					{t(`settings.modals.importError.${importError}`)}
				</p>
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  Cloud erase error notice                                           */
/* ------------------------------------------------------------------ */

export function CloudEraseErrorModal({
	open,
	onClose,
}: {
	open: boolean
	onClose: () => void
}) {
	const t = useT()

	if (!open) return null

	return (
		<ModalContainer onClickOut={onClose}>
			<AlertContainer
				type="acknowledge"
				confirmLabel={t("layout.actions.confirm")}
				onConfirm={onClose}>
				{t("settings.modals.cloudEraseError.title")}
				<br />
				<p className={alertMessage}>
					{t("settings.modals.cloudEraseError.message")}
				</p>
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  Import overwrite / older warning                                   */
/* ------------------------------------------------------------------ */

export function ImportOverwriteModal({
	isImportOlder,
	askOverwrite,
	onConfirm,
	onCancel,
}: {
	isImportOlder: boolean
	askOverwrite: boolean
	onConfirm: () => void
	onCancel: () => void
}) {
	const t = useT()

	if (!isImportOlder && !askOverwrite) return null

	return (
		<ModalContainer>
			<AlertContainer
				type="dangerous-confirm"
				confirmLabel={t("settings.modals.importOverwrite.confirm")}
				onConfirm={onConfirm}
				isConfirmDanger={true}
				cancelLabel={t("layout.actions.cancel")}
				onCancel={onCancel}>
				{isImportOlder
					? t("settings.modals.importOverwrite.older")
					: t("settings.modals.importOverwrite.overwritten")}
				<p className={alertMessage}>
					{t("settings.modals.importOverwrite.question")}
				</p>
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  External import pending (overwrite / merge choice)                 */
/* ------------------------------------------------------------------ */

export function ExternalImportPendingModal({
	externalImportPending,
	setExternalImportPending,
	applyExternalPlannerImport,
}: {
	externalImportPending: ExternalImportResult | null
	setExternalImportPending: (v: null) => void
	applyExternalPlannerImport: (
		report: ExternalImportResult,
		modes: ImportModes,
	) => void
}) {
	if (!externalImportPending) return null

	return (
		<ExternalImportPendingDialog
			report={externalImportPending}
			onClose={() => setExternalImportPending(null)}
			onImport={(modes) => {
				applyExternalPlannerImport(externalImportPending, modes)
				setExternalImportPending(null)
			}}
		/>
	)
}

const IMPORT_MODES: ImportMode[] = ["merge", "overwrite"]

function ExternalImportPendingDialog({
	report,
	onClose,
	onImport,
}: {
	report: ExternalImportResult
	onClose: () => void
	onImport: (modes: ImportModes) => void
}) {
	const t = useT()
	// Planner backups are usually imported to replace what's here, so
	// every section starts on overwrite.
	const [modes, setModes] = useState<ImportModes>(() =>
		uniformImportModes("overwrite"),
	)
	const sections = getImportSections(report)
	const incomingPulls = countIncomingPulls(report)

	const setMode = (section: ImportSection, mode: ImportMode) =>
		setModes((current) => ({ ...current, [section]: mode }))

	return (
		<ModalContainer onClickOut={onClose}>
			<AlertContainer
				type="confirm"
				confirmLabel={t("settings.modals.externalPending.import")}
				cancelLabel={t("layout.actions.cancel")}
				onConfirm={() => onImport(modes)}
				onCancel={onClose}>
				{t("settings.modals.externalPending.title", {
					source: report.source,
				})}
				<div className={`inset-control ${alertTextBox}`}>
					<p>{t("settings.modals.externalPending.chooseInfo")}</p>
					<div className={styles.sectionRows}>
						{sections.map((section) => (
							<div key={section} className={styles.sectionRow}>
								<span
									id={`import-section-${section}`}
									className={styles.sectionName}>
									{t(
										`settings.modals.externalPending.sections.${section}`,
									)}
								</span>
								<div
									role="radiogroup"
									aria-labelledby={`import-section-${section}`}
									className={styles.modeTabs}>
									{IMPORT_MODES.map((mode) => (
										<button
											key={mode}
											type="button"
											role="radio"
											aria-checked={modes[section] === mode}
											data-mode={mode}
											className={styles.modeTab}
											onClick={() => setMode(section, mode)}>
											{t(
												`settings.modals.externalPending.${mode}`,
											)}
										</button>
									))}
								</div>
								<span className={styles.sectionInfo}>
									{t(
										modes[section] === "overwrite"
											? `settings.modals.externalPending.sectionOverwriteInfo.${section}`
											: `settings.modals.externalPending.sectionMergeInfo.${section}`,
									)}
								</span>
							</div>
						))}
					</div>
				</div>
				{incomingPulls > 0 && (
					<p className={alertMessage}>
						{t("settings.modals.externalPending.pullsNote", {
							count: incomingPulls,
						})}
					</p>
				)}
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  Materials an import would set to 0                                 */
/* ------------------------------------------------------------------ */

export function ZeroMaterialsModal({
	report,
	onConfirm,
	onCancel,
}: {
	report: ExternalImportResult | null
	onConfirm: (report: ExternalImportResult) => void
	onCancel: () => void
}) {
	const t = useT()
	const { inventory } = useInventoryStore()

	if (!report) return null

	const zeroed = Object.keys(getZeroedMaterials(report, inventory))

	return (
		<ModalContainer onClickOut={onCancel}>
			<AlertContainer
				type="confirm"
				confirmLabel={t("settings.modals.externalPending.import")}
				cancelLabel={t("layout.actions.cancel")}
				onConfirm={() => onConfirm(report)}
				onCancel={onCancel}>
				{t("settings.modals.externalPending.title", {
					source: report.source,
				})}
				<div className={`inset-control ${alertTextBox}`}>
					<p>
						{t("settings.modals.zeroMaterials.message", {
							count: zeroed.length,
						})}
					</p>
					<ul className={styles.materialList}>
						{zeroed.map((id) => (
							<li key={id}>
								{t("settings.modals.zeroMaterials.row", {
									name: getMaterialName(findMaterial(id), t),
									count: inventory[id],
								})}
							</li>
						))}
					</ul>
				</div>
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  External import summary                                            */
/* ------------------------------------------------------------------ */

export function ExternalImportSummaryModal({
	externalImportSummary,
	setExternalImportSummary,
}: {
	externalImportSummary: AppliedExternalImportResult | null
	setExternalImportSummary: (v: null) => void
}) {
	const t = useT()

	if (!externalImportSummary) return null

	const totalIncomingPulls = countIncomingPulls(externalImportSummary)
	const pullsImported = externalImportSummary.pullsImportedCount ?? 0
	const pullsDuplicate = externalImportSummary.pullsDuplicateCount ?? 0
	const pullsUnreadable = externalImportSummary.skippedPullsCount ?? 0
	const pullsSkippedTotal = pullsDuplicate + pullsUnreadable
	const materialsZeroed = externalImportSummary.zeroedMaterialsCount ?? 0
	const charactersImported = externalImportSummary.characters.length
	const charactersSkipped = externalImportSummary.skippedCharacterIds.length
	const arcsImported = externalImportSummary.arcs.length
	const arcsSkipped = externalImportSummary.skippedArcIds.length

	return (
		<ModalContainer>
			<AlertContainer
				type="acknowledge"
				confirmLabel={t("layout.actions.confirm")}
				onConfirm={() => setExternalImportSummary(null)}>
				{t("settings.modals.externalSummary.title", {
					source: externalImportSummary.source,
				})}
				<div className={`inset-control ${alertTextBox}`}>
					<div>
						{externalImportSummary.unmatchedMaterials.length > 0
							? t("settings.modals.externalSummary.inventorySkipped", {
									imported: Object.keys(
										externalImportSummary.inventory,
									).length,
									skipped:
										externalImportSummary.unmatchedMaterials
											.length,
								})
							: t("settings.modals.externalSummary.inventory", {
									imported: Object.keys(
										externalImportSummary.inventory,
									).length,
								})}
					</div>
					{materialsZeroed > 0 && (
						<div>
							{t("settings.modals.externalSummary.inventoryZeroed", {
								count: materialsZeroed,
							})}
						</div>
					)}
					{externalImportSummary.isScanIncomplete && (
						<div>{t("settings.modals.externalSummary.scanIncomplete")}</div>
					)}
					{charactersImported + charactersSkipped > 0 && (
						<div>
							{charactersSkipped > 0
								? t("settings.modals.externalSummary.charactersSkipped", {
										imported: charactersImported,
										skipped: charactersSkipped,
									})
								: t("settings.modals.externalSummary.characters", {
										imported: charactersImported,
									})}
						</div>
					)}
					{arcsImported + arcsSkipped > 0 && (
						<div>
							{arcsSkipped > 0
								? t("settings.modals.externalSummary.arcsSkipped", {
										imported: arcsImported,
										skipped: arcsSkipped,
									})
								: t("settings.modals.externalSummary.arcs", {
										imported: arcsImported,
									})}
						</div>
					)}
					{(totalIncomingPulls > 0 || pullsUnreadable > 0) && (
						<div>
							{pullsSkippedTotal > 0
								? t("settings.modals.externalSummary.pullsSkipped", {
										imported: pullsImported,
										skipped: pullsSkippedTotal,
									})
								: t("settings.modals.externalSummary.pulls", {
										imported: pullsImported,
									})}
						</div>
					)}
					{externalImportSummary.staminaPatch && (
						<div>{t("settings.modals.externalSummary.staminaUpdated")}</div>
					)}
					{externalImportSummary.source === "NTEWiz" &&
						totalIncomingPulls > 0 && (
							<div>{t("settings.modals.externalSummary.ntewizDiceNote")}</div>
						)}
				</div>
				{(externalImportSummary.hasActivitiesData ||
					externalImportSummary.hasEventsData) && (
					<div className={`inset-control ${alertTextBox}`}>
						<p>{t("settings.modals.externalSummary.activitiesUnsupported")}</p>
					</div>
				)}
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  Sign-out warning                                                   */
/* ------------------------------------------------------------------ */

export function SignoutWarningModal({
	signoutWarning,
	onConfirm,
	setSignoutWarning,
}: {
	signoutWarning: boolean
	onConfirm: () => void
	setSignoutWarning: (v: boolean) => void
}) {
	const t = useT()

	if (!signoutWarning) return null

	return (
		<ModalContainer>
			<AlertContainer
				type="dangerous-confirm"
				onConfirm={onConfirm}
				onCancel={() => setSignoutWarning(false)}
				confirmLabel={t("settings.modals.signout.confirm")}
				cancelLabel={t("settings.modals.signout.cancel")}>
				{t("settings.modals.signout.title")}
				<br />
				<p className={alertMessage}>
					{t("settings.modals.signout.message")}
				</p>
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  Erase data warning                                                 */
/* ------------------------------------------------------------------ */

export function EraseDataWarningModal({
	eraseWarning,
	onConfirm,
	setEraseWarning,
}: {
	eraseWarning: boolean
	onConfirm: () => void
	setEraseWarning: (v: boolean) => void
}) {
	const t = useT()

	if (!eraseWarning) return null

	return (
		<ModalContainer>
			<AlertContainer
				type="dangerous-confirm"
				onConfirm={onConfirm}
				onCancel={() => setEraseWarning(false)}
				confirmLabel={t("settings.modals.eraseAll.confirm")}
				cancelLabel={t("layout.actions.cancel")}>
				{t("settings.modals.eraseAll.title")}
				<br />
				<p className={alertMessage}>
					{t("settings.modals.eraseAll.message")}
				</p>
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  Erase pull history warning                                         */
/* ------------------------------------------------------------------ */

export function ErasePullsWarningModal({
	erasePullsWarning,
	isSignedIn,
	onConfirm,
	setErasePullsWarning,
}: {
	erasePullsWarning: boolean
	isSignedIn: boolean
	onConfirm: () => void
	setErasePullsWarning: (v: boolean) => void
}) {
	const t = useT()

	if (!erasePullsWarning) return null

	return (
		<ModalContainer>
			<AlertContainer
				type="dangerous-confirm"
				onConfirm={onConfirm}
				onCancel={() => setErasePullsWarning(false)}
				confirmLabel={t("settings.modals.erasePulls.confirm")}
				cancelLabel={t("layout.actions.cancel")}>
				{t("settings.modals.erasePulls.title")}
				<br />
				<p className={alertMessage}>
					{isSignedIn
						? t("settings.modals.erasePulls.messageSignedIn")
						: t("settings.modals.erasePulls.message")}
				</p>
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  Erase sync choice (keep / delete cloud backup)                     */
/* ------------------------------------------------------------------ */

export function EraseSyncChoiceModal({
	eraseSyncChoice,
	setEraseSyncChoice,
	eraseLocalData,
	deleteGachaBackup,
	onDeleteGachaError,
	signOut,
}: {
	eraseSyncChoice: boolean
	setEraseSyncChoice: (v: boolean) => void
	eraseLocalData: () => void
	deleteGachaBackup: (args: Record<string, never>) => Promise<unknown>
	onDeleteGachaError: () => void
	signOut: () => void
}) {
	const t = useT()
	const cloudSync = useCloudSyncContext()

	if (!eraseSyncChoice) return null

	return (
		<ModalContainer>
			<AlertContainer
				type="dangerous-choices"
				onConfirm={() => {
					eraseLocalData()
					cloudSync.syncNow()
					// Gacha reconcile only ever merges remote pulls in, so an
					// empty local push can't erase them - the row has to go.
					deleteGachaBackup({}).catch((error) => {
						console.error("Failed to delete gacha cloud backup", error)
						onDeleteGachaError()
					})
					setEraseSyncChoice(false)
				}}
				onCancel={() => {
					eraseLocalData()
					signOut()
					setEraseSyncChoice(false)
				}}
				confirmLabel={t("settings.modals.eraseSyncChoice.confirm")}
				cancelLabel={t("settings.modals.eraseSyncChoice.cancel")}>
				{t("settings.modals.eraseSyncChoice.title")}
				<br />
				<p className={alertMessage}>
					{t("settings.modals.eraseSyncChoice.message")}
				</p>
			</AlertContainer>
		</ModalContainer>
	)
}

/* ------------------------------------------------------------------ */
/*  Unlink account warning                                             */
/* ------------------------------------------------------------------ */

export function UnlinkAccountModal({
	unlinkWarning,
	setUnlinkWarning,
	session,
	markUnlinked,
	deleteCloudBackup,
	deleteGachaBackup,
	unlinkGoogleAccount,
}: {
	unlinkWarning: boolean
	setUnlinkWarning: (v: boolean) => void
	session: Session | null
	markUnlinked: (args: Record<string, never>) => Promise<unknown>
	deleteCloudBackup: (args: Record<string, never>) => Promise<unknown>
	deleteGachaBackup: (args: Record<string, never>) => Promise<unknown>
	unlinkGoogleAccount: (accessToken?: string) => Promise<void>
}) {
	const t = useT()

	if (!unlinkWarning) return null

	return (
		<ModalContainer>
			<AlertContainer
				type="dangerous-confirm"
				onConfirm={async () => {
					try {
						await markUnlinked({})
						await Promise.all([
							deleteCloudBackup({}),
							deleteGachaBackup({}),
						])
					} catch (error) {
						// Don't let a failed delete trap the user into staying linked.
						console.error(
							"Failed to update Convex before unlinking",
							error,
						)
					}
					await unlinkGoogleAccount(session?.accessToken)
				}}
				onCancel={() => setUnlinkWarning(false)}
				confirmLabel={t("settings.modals.unlink.confirm")}
				cancelLabel={t("settings.modals.unlink.cancel")}>
				{t("settings.modals.unlink.title")}
				<br />
				<p className={alertMessage}>
					{t("settings.modals.unlink.message")}
				</p>
			</AlertContainer>
		</ModalContainer>
	)
}
