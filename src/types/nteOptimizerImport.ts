// Shapes of the local JSON files written by NTE Optimizer
// (https://github.com/Apen/nte-optimizer), found under
// %LOCALAPPDATA%\NTE Optimizer\workspace\. Only the resource (material)
// fields are typed - characters, modules, cartridges and arcs are ignored.

export type NteOptimizerResource = {
	itemId: string
	quantity: number
	name?: string
}

// workspace\account_snapshot.json
export type NteOptimizerSnapshot = {
	schema_version: number
	inventory: unknown
	state: {
		// Left out by NTE Optimizer when the scan found none.
		resources?: NteOptimizerResource[]
	}
}

// workspace\scan-output\resources.json
export type NteOptimizerResourcesFile = {
	status: string
	source: string
	count: number
	data: NteOptimizerResource[] | null
}
