// An encounter's factions (knowledge/features/factions.md): groups of its creatures, each with
// a name and a ring colour. The list is ordered and its first faction is the default: a
// creature without a faction id belongs to it, new creatures join it, and it can't be
// deleted. An encounter without a list has only the default, "Gegner" in red, which the
// app names itself. The editor changes the list; the board and the spawn bar only read it.
import type { Faction } from '../api/types'
import { CHARACTER_RINGS, CREATURE_RING, parseHexColor } from '../board/palette'
import { de } from '../text/de'

/** The server's limits (FactionRules). */
export const MAX_FACTIONS = 8
export const FACTION_NAME_MAX = 40

/** The default faction's id while an encounter has no list yet; never sent to the server. */
export const IMPLICIT_DEFAULT_ID = 'default'

/** The colours offered for factions: the creatures' red first, then the characters' eight. */
export const FACTION_RINGS: readonly string[] = [CREATURE_RING, ...CHARACTER_RINGS]

/** "Gegner" in red, the faction of an encounter without a list. */
export function implicitDefault(): Faction {
  return { id: IMPLICIT_DEFAULT_ID, name: de.factions.defaultName, color: CREATURE_RING }
}

/** The factions in order, the default first; never empty. */
export function factionsOf(factions: readonly Faction[] | null | undefined): Faction[] {
  return factions && factions.length > 0 ? [...factions] : [implicitDefault()]
}

/** The faction a creature belongs to: its own, or the default when it has none or it's gone. */
export function factionOf(
  factions: readonly Faction[] | null | undefined,
  factionId: string | null | undefined,
): Faction {
  const list = factionsOf(factions)
  return list.find((faction) => faction.id === factionId) ?? list[0]!
}

/** Whether this id is the default faction's: the first one, or the implicit one. */
export function isDefaultFaction(
  factions: readonly Faction[] | null | undefined,
  factionId: string | null | undefined,
): boolean {
  return factionId == null || factionsOf(factions)[0]!.id === factionId
}

/** The id a creature stores for a faction: null for the default, which it has without one. */
export function storedFactionId(
  factions: readonly Faction[] | null | undefined,
  factionId: string | null | undefined,
): string | null {
  return isDefaultFaction(factions, factionId) ? null : (factionId ?? null)
}

export type FactionNameProblem = 'length' | 'taken'

/**
 * A faction's name as stored (trimmed), or why it can't be: 1 to 40 characters, and no other
 * faction of the encounter may have it, ignoring case.
 */
export function checkFactionName(
  name: string,
  factions: readonly Faction[] | null | undefined,
  ownId: string | null,
): { name: string } | { problem: FactionNameProblem } {
  const trimmed = name.trim()
  const length = Array.from(trimmed).length
  if (length < 1 || length > FACTION_NAME_MAX) return { problem: 'length' }
  const key = trimmed.toLocaleLowerCase('de-DE')
  const taken = factionsOf(factions).some(
    (faction) => faction.id !== ownId && faction.name.toLocaleLowerCase('de-DE') === key,
  )
  return taken ? { problem: 'taken' } : { name: trimmed }
}

/** A colour as stored, "#rrggbb" in lower case; null when it isn't one. */
export function cleanFactionColor(color: string): string | null {
  return parseHexColor(color)
}

/** The colour a new faction starts with: the first offered colour no faction has yet. */
export function nextFactionColor(factions: readonly Faction[] | null | undefined): string {
  const used = new Set(factionsOf(factions).map((faction) => faction.color))
  return FACTION_RINGS.find((ring) => !used.has(ring)) ?? FACTION_RINGS[1]!
}

/** The name a new faction starts with: "Fraktion 2", or the next free number. */
export function nextFactionName(factions: readonly Faction[] | null | undefined): string {
  const list = factionsOf(factions)
  for (let n = list.length + 1; ; n++) {
    const name = de.factions.newName(n)
    if ('name' in checkFactionName(name, list, null)) return name
  }
}
