# Character Manager Rank Refurbishment Plan

## Scope

Plan changes to the character manager only. Existing character options and table-facing roleplay remain as they are except where they connect directly to rank, personal-quest completion, death, retirement, or legacy bonuses.

The revised ability list that identifies which abilities become free will be supplied separately. Do not select or reclassify abilities until that list is provided.

## 1. Demigod ranks and AP bands

Add four demigod ranks, determined by the character's AP allowance:

| Rank | AP allowance | Total stat cap | Individual stat cap | Rank unlocks |
|---|---:|---:|---:|---|
| 1 | 0-4 AP | 85 | 20 | Base demigod; no chosen proficiency feature |
| 2 | 5-8 AP | 90 | 22 | Chosen proficiency feature becomes available |
| 3 | 9-12 AP | 95 | 24 | Marked abilities are free |
| 4 | 13-16 AP | 100 | 26 | Marked abilities are free; rank-specific distinction remains to be decided |

Use the character's total AP allowance (the existing starting-AP value), not remaining unspent AP, to determine which band applies. Show the derived rank and its AP range in character creation/editing and on the character sheet. Enforce the rank's AP maximum and both stat caps when editing or assigning stats.

Rank 4's defining feature beyond its AP allowance and the Rank 3+ free-ability rule is intentionally unspecified.

### Existing-save migration

When loading saved characters or importing character JSON:

- Preserve the character's original AP allowance, stats, learned abilities, and other saved data; do not silently clamp or discard values.
- For characters with an AP allowance from 0 to 16, derive the rank from its AP band and validate the stat total and individual scores against that rank's caps.
- If an existing character exceeds its derived rank's stat caps, show the rank and each exceeded cap as a migration warning and let the player edit the current character or choose another character/create a new one. Do not silently lower stats.
- If an existing character has more than 16 AP, retain the data and mark it as needing rank migration because no rank currently covers that allowance. Require an explicit edit/conversion decision before enforcing the new AP limits.
- Apply the same non-destructive migration and warning behavior to the browser-stored roster and imported character files.

!!Append!! i want demigods with higher ap to be possible, but then it should just say like ascended or something, maybe change some shit to gold or glowing  -  K
## 2. Rank-based proficiency entries

- Replace quest-completion proficiency rewards with rank-based proficiency entries.
- Automatically provide one blank entry at Rank 1, two at Rank 2, three at Rank 3, and four at Rank 4.
- Each entry lets the player enter the proficiency name and select its associated stat.
- Make the current chosen-proficiency feature unavailable at Rank 1 and available from Rank 2 onward. Its replacement name is undecided.  !!Append!! Name it, idk, call it focus or career or path or something - K
- The exact roll/check effect of a filled proficiency entry is not specified in this plan and must be settled before its numeric bonus is implemented. !!Append!! Leave it blank so it can be filled in game for now - K

## 3. Ability access

- Keep the existing ability tiers and their AP-purchase behavior.
- Add a separate **Free Abilities** category for the abilities marked in the supplied revised ability list.
- At Ranks 1 and 2, marked abilities remain available as AP purchases.
- At Ranks 3 and 4, marked abilities are available through the Free Abilities category without costing AP.
- Do not infer the marked abilities before the revised list is supplied. if no list is supplied, leave this as is for now and make a note

## 4. Rank filter and character compatibility

Add a rank-filter control at the top of the character manager and in the Manage Chronicles roster view. When enabled in the roster view, show only saved characters whose AP allowance falls within the selected rank's band.

When the active character does not fit the selected rank/AP grouping, explain the mismatch and offer these actions:

1. Edit the current character.
2. Select a saved character that fits the grouping.
3. Create a new character.

Do not silently change a character's AP or stats merely to make it fit the selected filter.

## 5. Personal quest, retirement, and legacy

### Personal quest completion

- Remove the current personal-quest completion reward that adds proficiency.
- When the personal quest is marked complete, show a confirmation asking whether the player wants to retire the demigod with honour.
- Retirement is available only after the personal quest is complete.
- If retirement is confirmed, persist the retired state and display a prominent red, diagonal **RETIRED** stamp/overlay on that character.


### Death and retirement legacy

When creating a new character, provide an interface to select a legacy bonus from a previous character's life. A new character may receive **either** a death legacy **or** a retirement legacy, never both. they can also select no legacy. this should not be a forced tab and should not be randomized, this is only fillable and should be clearly displayed in the creation part of the character manager. only effects to be displayed in play mode

- A death legacy is associated with a character who died. Its exact effect is undecided; a proficiency for a specified roll is one possibility. !!Append!! - I want it to be an ability, so they get an ability for free, it has to let them search in a tab when they select this and they get one of the abilities, which should probably be a tier 2 ability but idk, for nwo leave it any ability. Also this specific ability will cost no PotD -K
- Persist a character's death state so it can qualify as the source of a death legacy. !!Append!! Idk if this is needed, I eman we can keep ddead chars but it shouldn't be a requirement for selecting a legacy, it's mostly rolll play so we'll check it ourselves - K
- A retirement legacy is associated with a character who retired after completing their personal quest. It should be a larger boon than the death legacy, but its exact effect is undecided. !!Append!! At least an ability as well, but maybe something more like an additional proficiency, maybe a bonus to a certain stat, maybe letting them choose from the 2 options - K
- The exact mechanical bonuses are intentionally left for a later design decision; this plan covers their eligibility, exclusivity, and creation-time selection UI.

## 6. Character-manager appearance

Add a new theme for the character manager, without changing the monster manager's theme. Use a dark, black-parchment foundation with a colorful but soft royal-pastel palette and complementary accents, including amethyst, soft rose, teal or mint, and muted gold.

Use the palette consistently to communicate interface state as well as decorate: distinguish rank indicators, warnings, free abilities, and retirement status with clear accent treatments. Keep text and controls legible against the dark surfaces, and pair state colors with labels or icons so meaning does not depend on color alone.

Also for this new rule and mechanic overhaul the system ahs to change to smoothly fit it, for the last while we have just been adding more features to the same interface, it's time we take the needed features, consider ther importance and layout, recreate them with the theme and usage in mind, and remap the whole thing. 
For context most of us play on our pc's but it has to be small screen/mobile friendly and dynamically resize as I drag my tab smaller. This is a character creator and manager(2 things) that work semi-seperately, but the interface itself needs to feel what the game feels like. yes it's a demigod theme in the background, but it's more than that, it's bright and fun and colourful, it should make you feel alive to do the simplest fo things. it has to feel like a breathing, living character and drag you into it's world. there has to be real elements that feel like the hope and posibility of the ancient world pulled in, but still feel modern and smooth to use. It has to use fonts and features that make you feel liek you are in a fantasy movie but has to look and feel like you are in a magical, bright past. You can change everything from folders and files to structure of the overall app, all you have to keep the same is the core mechanics and data, the rest is all up to you. 

Though while you do this also leave a way to port back to the original, whith all new settings and mechanics still usable, so there have to be mutliple's for those who have gotten used to the existing system and do not want it changed. We'll see which is the default after you do all of this


{{## 7. Implementation order

1. Define and display the AP-to-rank mapping and apply each rank's AP and stat limits.
2. Add rank-based blank proficiency entries and gate the existing chosen-proficiency feature at Rank 2.
3. Add the Free Abilities category and rank-dependent purchase/grant behavior after receiving the marked ability list.
4. Add the rank filters and incompatible-character choices in the manager and roster view.
5. Remove proficiency rewards from personal-quest completion; add retirement confirmation and the persistent retired state/stamp.
6. Add mutually exclusive death/retirement legacy selection during new-character creation, enforcing the retirement eligibility rule.
7. Add the new character-manager-only theme.
8. Add non-destructive migration and validation for browser-stored and imported existing characters.

## 8. Decisions explicitly left open

- Rank 4's unique distinction beyond the specified AP, caps, and Rank 3+ free abilities.
- The name of the chosen-proficiency feature.
- How a filled proficiency entry changes a roll or check.
- Which abilities are marked free; the revised list will be supplied separately.
- Whether Rank 3 and 4 characters automatically receive every marked ability or choose from the Free Abilities category.
- The exact effect of a death legacy and of a retirement boon.}}
   -See Above, K.
