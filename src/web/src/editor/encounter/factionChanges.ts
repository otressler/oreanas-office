// The encounter editor's faction changes (knowledge/features/factions.md), each a function
// from one EncounterDoc to the next like the token changes in tokens.ts. An encounter without
// a list gets one, with a real id for "Gegner", on its first faction change.
import type { Faction } from '../../api/types'
import {
  checkFactionName,
  cleanFactionColor,
  factionsOf,
  IMPLICIT_DEFAULT_ID,
  MAX_FACTIONS,
  nextFactionColor,
  nextFactionName,
  storedFactionId,
} from '../../encounters/factions'
import type { EncounterDoc } from './tokens'

/** The list to change: the stored one, or the implicit default with an id of its own. */
function listOf(doc: EncounterDoc, newId: () => string): Faction[] {
  return factionsOf(doc.factions).map((faction) =>
    faction.id === IMPLICIT_DEFAULT_ID ? { ...faction, id: newId() } : faction,
  )
}

/** Ids of the implicit default refer to the list's first faction once it exists. */
function resolve(doc: EncounterDoc, list: readonly Faction[], id: string): string {
  return id === IMPLICIT_DEFAULT_ID && !doc.factions?.length ? list[0]!.id : id
}

function newId(): string {
  return crypto.randomUUID()
}

/** Adds a faction at the end with the next free name and colour; nothing past eight. */
export function addFaction(doc: EncounterDoc, id: string = newId()): EncounterDoc {
  const list = listOf(doc, newId)
  if (list.length >= MAX_FACTIONS) return doc
  const faction = { id, name: nextFactionName(list), color: nextFactionColor(list) }
  return { ...doc, factions: [...list, faction] }
}

/** Renames a faction; an empty, too long or taken name changes nothing. */
export function renameFaction(doc: EncounterDoc, id: string, name: string): EncounterDoc {
  const list = listOf(doc, newId)
  const target = resolve(doc, list, id)
  const faction = list.find((item) => item.id === target)
  const checked = checkFactionName(name, list, target)
  if (!faction || !('name' in checked) || checked.name === faction.name) return doc
  return {
    ...doc,
    factions: list.map((item) => (item.id === target ? { ...item, name: checked.name } : item)),
  }
}

/** Gives a faction another ring colour; anything but "#rrggbb" changes nothing. */
export function recolorFaction(doc: EncounterDoc, id: string, color: string): EncounterDoc {
  const clean = cleanFactionColor(color)
  const list = listOf(doc, newId)
  const target = resolve(doc, list, id)
  const faction = list.find((item) => item.id === target)
  if (!faction || clean === null || clean === faction.color) return doc
  return {
    ...doc,
    factions: list.map((item) => (item.id === target ? { ...item, color: clean } : item)),
  }
}

/** Deletes a faction other than the first; its creatures go back to the first. */
export function removeFaction(doc: EncounterDoc, id: string): EncounterDoc {
  const list = factionsOf(doc.factions)
  const index = list.findIndex((item) => item.id === id)
  if (index <= 0) return doc
  return {
    ...doc,
    factions: list.filter((item) => item.id !== id),
    tokens: doc.tokens.map((token) => {
      if (token.factionId !== id) return token
      const { factionId: _gone, ...rest } = token
      return rest
    }),
  }
}

/**
 * Puts a creature into a faction. The default is stored as no id at all, so the server's
 * copy and the device's compare equal.
 */
export function setTokenFaction(
  doc: EncounterDoc,
  tokenId: string,
  factionId: string,
): EncounterDoc {
  const token = doc.tokens.find((item) => item.id === tokenId)
  const list = factionsOf(doc.factions)
  if (!token || !list.some((faction) => faction.id === factionId)) return doc
  const stored = storedFactionId(list, factionId)
  if (stored === (token.factionId ?? null)) return doc
  return {
    ...doc,
    tokens: doc.tokens.map((item) => {
      if (item.id !== tokenId) return item
      const { factionId: _old, ...rest } = item
      return stored === null ? rest : { ...rest, factionId: stored }
    }),
  }
}

/** Moves a creature to the faction above (-1) or below (1) its own; the keyboard's drag. */
export function moveToAdjacentFaction(
  doc: EncounterDoc,
  tokenId: string,
  step: -1 | 1,
): EncounterDoc {
  const token = doc.tokens.find((item) => item.id === tokenId)
  if (!token) return doc
  const list = factionsOf(doc.factions)
  const index = Math.max(
    0,
    list.findIndex((faction) => faction.id === token.factionId),
  )
  const next = list[index + step]
  return next ? setTokenFaction(doc, tokenId, next.id) : doc
}
