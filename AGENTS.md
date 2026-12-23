# Agent Guidelines

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure
may all differ from your training data. Read the relevant guide in
`node_modules/next/dist/docs/` before writing any code.
Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Commands

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run lint`: run ESLint
- `npm run convex-dev`: start the Convex dev server
- `npm run messages:check`: run after editing message files
- `npm run content:check`: run after editing game data
- `npm run content:import`: compare site data with the game's tables (only
  reports unless given `--write` or `--update`)
- `npm run content:add -- content-intake/<version>`: turn an intake folder
  into site data
- `npm run images:optimize`: check game art in `public/` (`-- --write`
  re-encodes it in place)
- `npm run indexnow`: submit live pages to search engines. Only after a
  deploy, and only when the user asks.
- `npx madge --circular --extensions ts,tsx --ts-config tsconfig.json src convex`:
  run before committing, must report no cycles

There is no test suite. Check changes with `lint`, `build`, and the check
commands above.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/):
`<type>: <short description>`, e.g. `feat: add pull tracker page`.

- Types: `feat`, `fix`, `style` (CSS/UI only, no logic), `refactor`,
  `chore`, `docs`, `perf`, `test`.
- Imperative mood, lowercase after the colon, under 72 characters.
- Subject line only: no body and no trailers.
- One logical change per commit.

## Releases

- The minor version only goes up for a new NTE game patch. Site features and
  fixes, however large, only raise the patch number.
- Add changelog entries to `src/data/changelog.tsx`, and bump the version in
  both `package.json` and `package-lock.json`.
- Only bump `CACHE_VERSION` in `public/sw.js` when the service worker's own
  logic or its precached files change. It wipes every visitor's cache.

## Project Structure

```text
src/
  app/          # Next.js App Router pages
  components/   # UI components, one folder per feature (layout/ is shared)
  contexts/     # All React contexts, in index.ts
  data/         # Static game data (characters, arcs, items, etc.)
  helpers/      # Utility functions and providers
  hooks/        # Custom hooks, including the state stores
  messages/     # UI text per locale (game/ holds game terms)
  types/        # TypeScript types, one file per domain
convex/         # Convex backend (schema, functions)
```

Path aliases: `@/*` → `src/*`, `@convex/*` → `convex/*`.

## State and Storage

- **Real users have data stored** in IndexedDB and cloud backups. Storage,
  import, and sync changes must keep existing data working.
- Client state lives in IndexedDB and is read through
  `useSyncExternalStore`, NOT React context or Redux.
- Every read comes from a synchronous in-memory cache
  (`src/helpers/storage/memoryStorage.ts`), with debounced writes to
  IndexedDB (`idbStorage.ts`).
- Stores are named `use*Store.tsx`. Each exports a hook (reads) and an
  `actions` object (writes).
- Simple stores (settings, checklist, planner order, character bonds) use
  `createRecordStore()` (`src/helpers/storage/recordStore.ts`).
- Large collections (inventory, planner, gacha pulls) have their own
  IndexedDB object store, one row per item, and their own cache. See the
  module comment in `useGachaStore.tsx` for why.
- Cross-tab sync uses a `BroadcastChannel`, not a DOM event.
- If IndexedDB is unavailable, everything falls back to synchronous
  localStorage (`memoryStorage.isFallbackMode()`).
- Parse raw JSON with `safeParse()` from `@/helpers/dataCorruption`.

## Convex

- Minimal: only handles cloud backups, account unlinking, and short-lived
  import drops.
- Never hand-edit `convex/_generated/`; `npm run convex-dev` regenerates it.

## Components and Files

- Default to server components. Add `"use client"` only for hooks, event
  handlers, or browser APIs.
- One component per file, in a PascalCase folder. The file may carry a
  feature prefix (e.g., `CharacterBox/PlannerCharacterBox.tsx`).
- Named exports only, except where Next.js requires a default export.
- PascalCase for components and types, camelCase for functions and variables.
- Prefix enums with `Enum` (e.g., `EnumRarity`).
- Keep code comments short: usually one line saying what or why.
- Contexts go in `src/contexts/index.ts`, each with a custom hook for
  consuming it. Never define one in a component file.
- Data folders follow: enum/type file → list/find file → individual data
  files → barrel export.

## Imports

Group in this order, with a blank line between groups:

1. React/Next
2. External libraries
3. `@/` aliases: types → data → hooks → helpers → contexts → components
4. Relative paths
5. Styles, with the local `*.module.css` last so it can override

**No circular imports:**

- Barrels (`index.ts`) are for importing a folder from *outside* it, e.g.
  `import { Sidebar } from "@/components/layout"`.
- Code inside a folder never imports that folder's own barrel, including
  via `dynamic()` or `import()`. Import siblings by path: `adler.ts` uses
  `"./character"`, not `"@/data/characters"`.
- `src/types/` uses `import type`, and imports enums from the leaf file
  that defines them (`@/data/items/item`, `@/data/arcs/arc`,
  `@/data/characters/character`), never from a data barrel.
- Those leaf files must not import from `src/types/`, or from anything
  that does.
- Shared unions get their own leaf type file (e.g., `GameServer` in
  `src/types/server.ts`).

## Styling

- Read `.design/DESIGN.md` before UI work, if it exists (it's gitignored).
- Global CSS is in `src/app/globals.css`. Everything else uses CSS Modules.
- Name module files and their classes in camelCase
  (e.g., `plannerMaterial.module.css`).
- Use CSS variables for theme values.

## Localization

- Never hardcode UI copy. Use `useT()` from `@/contexts` in client
  components and `getTranslator()` from `@/helpers/messages` on the server.
- Use `LocaleLink` and `useLocalePathname`, not `next/link` or
  `usePathname`, or links lose their language prefix.
- English is the source of truth: `src/messages/en.json` and
  `src/messages/game/*/en.json`. Add or update copy there only.
- **Never write or auto-translate strings in non-English locale files**
  (e.g., any `pt-BR.json`). Human translators handle them on Weblate, and
  missing keys fall back to English at runtime.
- Only touch non-English files to move, rename, deduplicate, or remove
  existing keys, or when the user explicitly asks.
