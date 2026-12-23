"use client"

import { useEffect, useRef, useState } from "react"
import { ConvexHttpClient } from "convex/browser"

import { api } from "@convex/_generated/api"

import { ImportedPullsResult, ImportMessage } from "@/types/pulls"

import {
	applyExternalImport,
	getZeroedMaterials,
	hasIncomingPlannerData,
} from "@/helpers/applyExternalImport"
import { getMaterialName } from "@/helpers/gameLabels"
import { decryptDrop, parseDropFragment } from "@/helpers/importDrop"
import { ExternalImportResult } from "@/helpers/importExternal"
import {
	isNteExporterInventory,
	parseNteExporterInventory,
} from "@/helpers/importNteExporterInventory"
import {
	importParsedPulls,
	isNteExporterData,
	parseNteExporterImport,
} from "@/helpers/importNteExporterPulls"
import { useInitialSyncPending } from "@/helpers/syncGate"

import { useInventoryStore } from "@/hooks/useInventoryStore"

import { findMaterial } from "@/data/items"

import { useT } from "@/contexts"

import { LocaleLink } from "@/components/layout/LocaleLink"
import { SectionPanel } from "@/components/layout/SectionPanel"

import styles from "./externalImport.module.css"

type Status = "loading" | "ready" | "imported" | "failed"

export function ExternalImport() {
	const t = useT()
	const syncPending = useInitialSyncPending()
	const [status, setStatus] = useState<Status>("loading")
	const [results, setResults] = useState<ImportedPullsResult[]>([])
	const [inventoryReport, setInventoryReport] =
		useState<ExternalImportResult | null>(null)
	const { inventory } = useInventoryStore()
	const [messages, setMessages] = useState<ImportMessage[]>([])
	// Effects run twice in dev, and a second claim would find the drop gone.
	const started = useRef(false)

	useEffect(() => {
		if (started.current) return
		started.current = true

		const fragment = parseDropFragment(window.location.hash)
		// Takes the key out of the address bar and browser history.
		window.history.replaceState(null, "", window.location.pathname)

		const load = async () => {
			try {
				if (!fragment) throw new Error("No drop in the link")
				const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL
				if (!convexUrl) throw new Error("Convex URL is not configured")

				// One-shot HTTP mutation so signed-out visitors don't need a WebSocket.
				const client = new ConvexHttpClient(convexUrl)
				const drop = await client.mutation(api.importDrops.claim, {
					dropId: fragment.dropId,
				})
				if (!drop) throw new Error("Drop not found")

				const exports = await decryptDrop(drop, fragment.key)
				const parsed = exports
					.filter(isNteExporterData)
					.map(parseNteExporterImport)
				const inventoryExport = exports.find(isNteExporterInventory)
				if (parsed.length === 0 && !inventoryExport) {
					throw new Error("No exports in the drop")
				}

				const initialMessages = parsed.flatMap((row) => row.messages)
				if (inventoryExport) {
					const report = parseNteExporterInventory(inventoryExport)
					if (hasIncomingPlannerData(report)) {
						setInventoryReport(report)
						if (report.isScanIncomplete) {
							initialMessages.push({
								message: "pulls.external.scanIncomplete",
								status: "warn",
							})
						}
					} else {
						initialMessages.push({
							message: "pulls.external.noMaterials",
							status: "warn",
						})
					}
				}

				setResults(parsed)
				setMessages(initialMessages)
				setStatus("ready")
			} catch (error) {
				// Usually just an expired or reused link, which the page explains.
				console.warn(error)
				setStatus("failed")
			}
		}
		load()
	}, [])

	const materialCount = Object.keys(inventoryReport?.inventory ?? {}).length
	const zeroed = inventoryReport
		? Object.keys(getZeroedMaterials(inventoryReport, inventory))
		: []

	const importAll = () => {
		if (syncPending) return
		const outcomes = results.map((row) => importParsedPulls(row))
		if (outcomes.some((outcome) => outcome.status === "pending")) return

		const inventoryMessages: ImportMessage[] = []
		if (inventoryReport) {
			applyExternalImport(inventoryReport, "merge")
			inventoryMessages.push({
				message: "pulls.external.inventoryImported",
				params: { count: materialCount },
				status: "info",
			})
		}

		setMessages([
			...messages,
			...outcomes.flatMap((outcome) => outcome.messages),
			...inventoryMessages,
		])
		setStatus("imported")
	}

	const pullCount = results.reduce((sum, row) => sum + row.pulls.length, 0)
	const hasErrors = messages.some((message) => message.status === "error")

	return (
		<SectionPanel
			className={styles.externalImport}
			title={t("pulls.external.title")}
			action={<div>{t("pulls.external.source")}</div>}>
			<div className={`inset-control ${styles.content}`}>
				{status === "loading" && <p>{t("pulls.external.loading")}</p>}

				{status === "failed" && (
					<p>
						{t.rich("pulls.external.failed", {
							link: (text) => (
								<LocaleLink className="btn-anchor" href="/pulls">
									{text}
								</LocaleLink>
							),
						})}
					</p>
				)}

				{status === "ready" && (
					<ul className={styles.bannerList}>
						{results.map((row, index) => (
							<li key={index}>
								{t("pulls.external.bannerRow", {
									bannerName: row.bannerName,
									count: row.pulls.length,
									server: row.server,
								})}
							</li>
						))}
						{inventoryReport && (
							<li>
								{t("pulls.external.inventoryRow", {
									count: materialCount,
								})}
							</li>
						)}
					</ul>
				)}

				{status === "ready" && zeroed.length > 0 && (
					<div>
						<p>
							{t("pulls.external.zeroMessage", { count: zeroed.length })}
						</p>
						<ul className={styles.bannerList}>
							{zeroed.map((id) => (
								<li key={id}>
									{t("pulls.external.zeroRow", {
										name: getMaterialName(findMaterial(id), t),
										count: inventory[id],
									})}
								</li>
							))}
						</ul>
					</div>
				)}

				{status !== "failed" && messages.length > 0 && (
					<div className={styles.messageBox}>
						{messages.map((row, index) => (
							<p
								key={index}
								data-type={row.status}
								className={styles.message}>
								{t(row.message, row.params)}
							</p>
						))}
					</div>
				)}
			</div>

			{status === "ready" && (
				<button
					className={`pill-button ${styles.action}`}
					disabled={
						hasErrors ||
						(pullCount === 0 && !inventoryReport) ||
						syncPending
					}
					onClick={importAll}>
					{syncPending
						? t("settings.shared.syncStatus.syncing")
						: inventoryReport
							? t("pulls.external.importAll")
							: t("pulls.import.importButton", { count: pullCount })}
				</button>
			)}

			{status === "imported" && inventoryReport && (
				<LocaleLink
					className={`pill-button ${styles.action}`}
					href="/inventory">
					{t("pulls.external.viewInventory")}
				</LocaleLink>
			)}

			{status === "imported" && results.length > 0 && (
				<LocaleLink className={`pill-button ${styles.action}`} href="/pulls">
					{t("pulls.external.viewPulls")}
				</LocaleLink>
			)}
		</SectionPanel>
	)
}
