"use client"

import { KeyboardEvent, ReactNode, useEffect, useRef } from "react"

import { KeyMouseEventType } from "@/types"

import { stopPropagation } from "@/helpers/stopPropagation"

import { useT } from "@/contexts"

import styles from "./alertContainer.module.css"
export const alertTextBox = styles.alertTextBox
export const alertMessage = styles.alertMessage
export const alertTextColumns = styles.alertTextColumns

export function AlertContainer({
	type,
	onConfirm,
	onCancel,
	confirmLabel,
	cancelLabel,
	children,
}: {
	type:
		| "acknowledge"
		| "confirm"
		| "dangerous-confirm"
		| "choices"
		| "dangerous-choices"
	onConfirm: (e: KeyMouseEventType) => void
	onCancel?: (e: KeyMouseEventType) => void
	confirmLabel?: string
	cancelLabel?: string
	isConfirmDanger?: boolean
	children: ReactNode
}) {
	const t = useT()
	const containerRef = useRef<HTMLDivElement>(null)

	let buttonTypes: ("normal" | "danger")[] = ["normal", "normal"]

	if (type === "dangerous-confirm") {
		buttonTypes = [buttonTypes[0], "danger"]
	}

	if (type === "dangerous-choices") {
		buttonTypes = ["danger", "danger"]
	}

	useEffect(() => {
		const container = containerRef.current
		const target =
			container?.querySelector<HTMLButtonElement>("#cancel") ??
			container?.querySelector<HTMLButtonElement>("#confirm")
		target?.focus()
	}, [])

	useEffect(() => {
		const handleGlobalKeyDown = (e: globalThis.KeyboardEvent) => {
			// Enter is left to the focused button, so it never confirms by surprise.
			if (onCancel) {
				if (e.key === "Escape") {
					onCancel(e as unknown as KeyboardEvent<HTMLElement>)
				}
				return
			}

			const isInside = containerRef.current?.contains(e.target as Node)
			if (e.key === "Escape" || (e.key === "Enter" && !isInside)) {
				onConfirm(e as unknown as KeyboardEvent<HTMLElement>)
			}
		}

		window.addEventListener("keydown", handleGlobalKeyDown)
		return () => window.removeEventListener("keydown", handleGlobalKeyDown)
	}, [onConfirm, onCancel])

	const buttonClasses = `pill-button ${["dangerous-choices", "dangerous-confirm"].includes(type) ? "always-hover" : ""}`

	return (
		<div
			ref={containerRef}
			className={`metallic-panel ${styles.alertBox}`}
			onClick={stopPropagation}>
			<div>{children}</div>
			<div className={styles.alertBoxButtons}>
				{type !== "acknowledge" && (
					<button
						className={buttonClasses}
						id="cancel"
						onClick={onCancel}
						data-variant={buttonTypes[0]}>
						{(cancelLabel ?? t("layout.alert.no")).toUpperCase()}
					</button>
				)}
				<button
					className={buttonClasses}
					id="confirm"
					onClick={onConfirm}
					data-variant={buttonTypes[1]}>
					{(confirmLabel ?? t("layout.alert.yes")).toUpperCase()}
				</button>
			</div>
		</div>
	)
}
