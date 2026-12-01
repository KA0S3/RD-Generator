# AI Workspace Rules

This folder contains the Demigods & Derails rulebook, spreadsheets, CSV data, and RD-Gen5 webapps.

- Treat existing files and data as read-only unless the owner explicitly requests a change.
- Read the relevant rules and data before editing.
- Do not invent, remove, rename, or reinterpret content unless explicitly instructed.
- When a change is requested, update every matching source so the rulebook, XLSX, CSV, and apps stay synchronized.
- Preserve existing formatting and behavior unless the request requires otherwise.
- After editing, check for duplicate or missing data, validate syntax, and report exactly what changed.
- Never silently resolve a conflict. Flag it and ask before choosing between sources.

The supplied workbook is the reference for shared ability content. The owner-approved beta changes in `CHARACTER_MANAGER_RANK_REFURB_PLAN.md`, including K's appends and later user instructions, take precedence for this refurbishment. PDF/workbook reconciliation with these beta changes remains pending.

## Current workspace

- `index.html` is the active character app. It loads `character-data.js` and `character-manager.css`. Its controller remains inline.
- `MGEN.html` is the monster app and loads `data.js`.
- `app.js` is an older standalone controller, currently unreferenced by either HTML entry point. Inspect actual entry points before editing.
- Both ability catalogs mark the supplied free Tier 1 abilities with `rankFree`. Keep shared ability records and these flags synchronized when changing shared content.
- Saved purchases and `rankAbilityChoices` are separate. Rank changes recalculate costs and availability while preserving purchase history.
- `README.md` describes current behavior, file responsibilities and pending decisions. Update it and the plan's implementation status when completing relevant work.
- Treat catalog consolidation and PDF/workbook synchronization as explicit follow-up work. Review differences before merging sources.
