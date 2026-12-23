// Inventory file written by NTE History Exporter 0.6.1+. Characters, arcs and
// equipment are in the saved file too, but only items are imported.

export type NteExporterInventoryItem = {
	id: string
	quantity: number
}

export type NteExporterInventory = {
	format: "nte-inventory-export"
	format_version: number
	scan?: {
		// Not empty when part of the inventory was missed.
		warnings?: { code: string; reason: string }[]
	}
	items: NteExporterInventoryItem[]
}
