# Demigods & Derails

A browser character manager and monster manager for the Demigods & Derails tabletop beta.

Open `index.html` for characters or `MGEN.html` for monsters. The apps can run from these files or a static web server. The character manager loads Vue, Tailwind CSS, fonts and PDF support from external CDNs, so a network connection is needed for those dependencies.

## Current character manager

- Elysium is the default layout, with a central portrait, six attributes, divine parentage, pantheon gift, primary and secondary domains, focus and combat values.
- Creation exposes identity, portrait upload/removal, rank, attributes, equipment, abilities and optional legacy selection. The play header appears in Play Mode.
- Play uses multiple desktop columns. Abilities and magic remain expanded in a scrollable panel beside PotD, wounds, fatigue, rank proficiencies and practiced skills. Smaller screens stack these panels.
- Manage Chronicles supports character creation, editing, loading, deletion, JSON import/export, printing, and Alive, Deceased and Retired labels. Previous themes remain selectable.

## Rank and abilities

In Edit/Creator, use the small rank dropdown in the top bar to choose a band; it sets AP to that band's minimum. The existing Ability Points controls show the selected rank and let AP change only within that band's range; choose another rank at the top to change bands. With a rank selected, **Randomize** keeps the existing 6d4-drop-lowest roll for each attribute and does not trim the result or change AP/rank. With **None**, Randomize chooses a band at random and AP within that band; Ascended uses 17 AP. In Play, AP gains stop at the current rank's maximum.

| Rank | Total AP | Total attribute cap | Individual cap | Rank proficiency entries |
|---|---|---|---|---|
| 1 | 0–4 | 85 | 20 | 1 |
| 2 | 5–8 | 90 | 22 | 2 |
| 3 | 9–12 | 95 | 24 | 3 |
| 4 | 13–16 | 100 | 26 | 4 |
| Ascended | 17+ | Table decision | Table decision | 4 |

Focus unlocks at Rank 2. Trained skills and weapons use twice their associated attribute modifier. The paid Weapon Master upgrade adds a third copy for up to two weapons. Rank proficiency entries record a name and associated stat for use at the table. Defence and Divine DC retain their existing background scaling.

For ranked characters, manual stat increases enforce the individual and total attribute caps. Existing characters' saved scores are preserved regardless of rank and high scores are not warned on or blocked during rank changes. There is no separate stats-only roll control.

Tier 1 abilities marked `rankFree` in both catalogs use normal purchase rules at Ranks 1 and 2. At Rank 3, Rank 4 and Ascended, the vault offers matching divine-domain choices under **Free Abilities**. Players choose the abilities to learn.

Already purchased marked abilities become free at qualifying ranks. Original purchase records remain saved, so lowering rank restores their normal costs. Legacy-granted abilities also cost zero AP; if a saved purchase overlaps a legacy grant, it is not double-counted. Free-list choices are suspended below Rank 3 and free abilities retain their listed PotD costs while bypassing spell preparation costs.

Learned Magic tracks AP, MP and preparation separately, with prepared/unprepared lists and replacement controls.

## Quests, retirement and legacy

Designate a personal quest. Completing it offers retirement with honour. Confirmed retirement persists and adds a red stamp. Quest completion grants no new proficiency.

New characters may choose no legacy, a death legacy, or a retirement legacy. Death legacy grants a searchable ability for zero AP and zero PotD, with source eligibility handled at the table. Retirement legacy uses an eligible retired roster character and grants an ability for zero AP, plus an optional text record of a table-agreed boon. Its PotD cost follows the ability.

## Saves and compatibility

Characters use browser local storage under `myth_roster` and `myth_active_char_id`. JSON exports provide portable backups. Switching browser, origin or device can expose a different local-storage roster.

Imports and load migrations preserve saved allowances, scores and purchase records without warning about scores above rank caps. Ascended characters retain allowances above 16 AP. Conflicting imported records are preserved as separate characters.

## Files and maintenance

| File | Purpose |
|---|---|
| `index.html` | Character template, controller and legacy theme styles |
| `character-manager.css` | Elysium and shared character controls |
| `character-data.js` | Character catalogs and reference rules |
| `MGEN.html` | Monster manager |
| `data.js` | Monster/shared catalogs and reference rules |
| `app.js` | Older standalone character controller, currently unreferenced by either HTML entry point |
| `Bestiary - Good/` | Included monster JSON examples |
| `Demigods&Derails (1).xlsx` | Supplied workbook reference |
| `Core Rulebook.pdf` | Local reference file; not included in this repository |
| `CHARACTER_MANAGER_RANK_REFURB_PLAN.md` | Original design requirements and implementation status |
| `AI-README.md` | Workspace maintenance instructions |

## Pending decisions and verification

- Define Rank 4's distinct feature and Ascended attribute caps.
- Decide any automatic numerical effects for rank proficiency entries and the additional retirement boon. Current entries and boon text support table decisions.
- Reconcile the supplied PDF/workbook with the implemented beta rank, proficiency, legacy and marked free-ability changes. This release documents the app behavior. PDF/workbook synchronization has not been verified.
- Consider consolidating the character and monster catalogs after reviewing their differences. Both currently contain the same marked free-ability list.
- Review or remove the unreferenced `app.js` after confirming any external consumers.
- Continue tabletop balance testing and broader browser, accessibility and print-layout review.
