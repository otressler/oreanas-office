---
type: Feature
title: Factions
description: An encounter's creatures form factions, each with a name and a ring colour; the DM drags creatures between them in the encounter builder and picks one when spawning, everyone sees the colour, only the session DM the name.
tags: [feature, dm, fight, tokens, editor]
status: draft
generated: { by: claude-code/claude-opus-5-5, at: 2026-12-01T17:17:26Z }
---

# Goal

Not every creature in a fight is an enemy. Allied guards, a third party that fights both sides, or two monster groups at war with each other should be told apart on the board at a glance. Asked for by the project owner on 2026-12-01: "A faction is just a group of creatures with a ring colour and a name." Like everything at the table it shows and enforces nothing ([overview](/overview.md), "Show, don't enforce"): who moves a creature doesn't change, players still never move creatures ([token](/domain/token.md), "Who can move it").

# Decided (project owner, 2026-12-01)

- **A faction is a name and a ring colour**, holding some of the encounter's creatures. Every creature belongs to exactly one faction. Characters are never in a faction; they keep their own ring colours ([character](/domain/character.md)).
- **The default faction is "Gegner" in red** (the creatures' red until now). New creatures join it.
- **"Gegner" can be renamed and given another colour**, but not deleted.
- **The encounter builder** shows the factions with their creatures, and each creature has a **drag handle** to move it into another faction.
- **Spawning** mid-fight picks the faction the new creatures join ([creature spawn](/features/creature-spawn.md)).
- **Only the session DM sees faction names.** Players, other `dm` members, spectator and shared screens see only the ring colour.

# Rules

- **Per encounter.** Factions belong to one [encounter](/domain/encounter.md), not to the campaign or the [battle map](/domain/battle-map.md). A new encounter starts with only "Gegner".
- **Up to 8 factions**, in an order the DM sees; the first is the default. Names are 1 to 40 characters, unique within the encounter ignoring case. Colours are `#rrggbb`; the builder offers the creatures' red and the characters' eight colours, and any other code.
- **Deleting** a faction other than the first moves its creatures back to the first.
- **Prepared, then fixed.** Factions are set in the builder while the encounter is a draft or ready, and synced with it ([offline prep](/decisions/offline-prep-pwa.md)). A running fight keeps them as they were when it started; spawning only picks one of them. Moving a creature to another side during the fight isn't included (see Not included).
- **Ring colour.** A creature's ring on every board, the token card, the initiative list and the editor is its faction's colour. A faction may share a colour with a character or another faction; the app doesn't check, as for characters.

# In the encounter builder

- **"Fraktionen"** is a tool of its own in encounter mode (key G), next to "Platzieren" and "Auswählen". Its panel lists each faction as a group: a colour button that opens the swatches, the name as a field, the number of creatures, and "✕" to delete it (not on the first). Below the groups, "Fraktion hinzufügen" adds "Fraktion 2" with the next unused colour.
- **Each creature row** has a handle ⠿. Dragging it (mouse, pen or touch) shows the creature under the pointer, outlines the group it is over in that faction's colour, and drops it there. Dropping outside every group changes nothing; Escape cancels.
- **Keyboard:** on a focused handle, the up and down arrows move the creature to the faction above or below, and the focus stays on its handle. A screen reader hears "Goblin 1 gehört jetzt zu Verbündete."
- Tapping a creature on the map with the tool selects it and marks its row; tapping a row selects the creature.
- **"Auswählen"**: once there is more than one faction, the selected creature's panel has a "Fraktion" choice as well.
- A read-only encounter (running or ended) shows its factions without handles or buttons.

# At the table

- Rings in the faction colour on every device.
- **Session DM's token card:** "Fraktion: Verbündete" under a creature's kind, once there is more than one faction.
- **Spawn bar:** with more than one faction, "Fraktion" chooses the faction for the next taps; tokens already placed keep theirs, and the preview shows each in its colour.

# Data

- [Encounter](/domain/encounter.md) `factions`: JSON list of `{ id, name, color }`, the first the default; null while only "Gegner" in red.
- [Token](/domain/token.md) `factionId`: null for the default faction. A creature named to the first faction is stored as null, so the device's and the server's copies compare equal.
- **Sync:** `SyncEncounterData.factions` and `SyncCreatureToken.factionId`. The server trims names, lowers colours and rejects a bad list or a creature in an unknown faction with `FactionsInvalid` (field `factions`, `factions[i]` or `tokens[i]`).
- **Board:** `BoardToken.color` is a creature's faction colour for everyone (null for the implicit red). `BoardToken.factionId` and `BoardStateResponse.factions` are on the session DM's board only; the players' filter removes them ([fog of war](/features/fog-of-war.md), "Keeping secrets on the wire").
- **Spawn:** `SpawnedCreature.factionId`, null for the default; an unknown one is `SpawnInvalid`.

# Not included

- Changing a creature's faction during a fight (a charmed creature switching sides). It would need a table hub message and a broadcast of the new colour; easy to add later.
- Characters in factions, and showing faction names to players.
- Factions in the [map import file](/domain/battle-map.md); imported creatures join "Gegner".

# Gate

- [ ] In the builder, the DM adds "Verbündete" in green, drags two goblins into it by their handles on a tablet, and renames "Gegner" to "Orks".
- [ ] Offline, the same changes sync once the device is online again, and another device of the DM shows them.
- [ ] In the fight, the two goblins have green rings on the DM's tablet, a player's phone and the spectator screen; only the DM's token card says "Fraktion: Verbündete".
- [ ] The DM spawns a wolf into "Verbündete"; it appears with a green ring everywhere.
- [ ] Deleting "Verbündete" in a new encounter puts its creatures back into the first faction; the first faction has no delete button.
