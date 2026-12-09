import { HTMLAttributes, ReactNode } from "react"

import styles from "./SectionPanel.module.css"

type SectionPanelProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
	title: ReactNode
	/** Small italic toggle (e.g. a ConfigCheckbox) beside the title. */
	config?: ReactNode
	/** Rest of the title row; a lone .pill-button gets pushed to the end. */
	action?: ReactNode
	as?: "div" | "section"
}

export function SectionPanel({
	title,
	config,
	action,
	as: Tag = "div",
	className,
	children,
	...rest
}: SectionPanelProps) {
	return (
		<Tag
			className={`metallic-panel ${styles.panel} ${className ?? ""}`}
			{...rest}>
			<div className={styles.titleRow}>
				<h2 className={styles.title}>{title}</h2>
				{config && (
					<label className={styles.config}>{config}</label>
				)}
				{action && <div className={styles.action}>{action}</div>}
			</div>
			{children}
		</Tag>
	)
}
