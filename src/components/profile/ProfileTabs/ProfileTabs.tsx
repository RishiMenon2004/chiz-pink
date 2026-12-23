"use client"

import { CSSProperties, KeyboardEvent, ReactNode, useId, useRef, useState } from "react"

import styles from "../profile.module.css"

export type ProfileTabItem = {
	id: string
	label: string
	content: ReactNode
}

export function ProfileTabs({
	tabs,
	ariaLabel,
}: {
	tabs: ProfileTabItem[]
	ariaLabel: string
}) {
	const [activeId, setActiveId] = useState(tabs[0]?.id ?? "")
	const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
	const baseId = useId()

	if (tabs.length === 0) return null
	if (tabs.length === 1) return <>{tabs[0].content}</>

	const activeIndex = Math.max(
		0,
		tabs.findIndex((tab) => tab.id === activeId)
	)
	const activeTab = tabs[activeIndex]

	const selectByIndex = (index: number) => {
		const next = tabs[index]
		if (!next) return
		setActiveId(next.id)
		tabRefs.current[index]?.focus()
	}

	const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
		const last = tabs.length - 1
		const next = {
			ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
			ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
			Home: 0,
			End: last,
		}[e.key]
		if (next === undefined) return
		e.preventDefault()
		selectByIndex(next)
	}

	return (
		<>
			<div
				role="tablist"
				aria-label={ariaLabel}
				className={styles.profileTabs}
				style={
					{
						"--tab-count": tabs.length,
						"--active-index": activeIndex,
					} as CSSProperties
				}>
				<span className={styles.profileTabIndicator} aria-hidden="true" />
				{tabs.map((tab, index) => (
					<button
						key={tab.id}
						ref={(el) => {
							tabRefs.current[index] = el
						}}
						type="button"
						role="tab"
						id={`${baseId}-tab-${tab.id}`}
						aria-selected={index === activeIndex}
						aria-controls={`${baseId}-panel-${tab.id}`}
						tabIndex={index === activeIndex ? 0 : -1}
						className={styles.profileTab}
						onClick={() => setActiveId(tab.id)}
						onKeyDown={onTabKeyDown}>
						{tab.label}
					</button>
				))}
			</div>
			<div
				role="tabpanel"
				id={`${baseId}-panel-${activeTab.id}`}
				aria-labelledby={`${baseId}-tab-${activeTab.id}`}
				className={styles.profileTabPanel}>
				{activeTab.content}
			</div>
		</>
	)
}
