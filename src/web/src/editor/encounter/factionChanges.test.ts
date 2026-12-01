import { describe, expect, it } from 'vitest'
import { CREATURE_RING } from '../../board/palette'
import { IMPLICIT_DEFAULT_ID, MAX_FACTIONS } from '../../encounters/factions'
import { de } from '../../text/de'
import {
  addFaction,
  moveToAdjacentFaction,
  recolorFaction,
  removeFaction,
  renameFaction,
  setTokenFaction,
} from './factionChanges'
import { emptyEncounter } from './testing'
import type { EncounterDoc } from './tokens'

const goblin = (id: string, factionId?: string) => ({
  id,
  creatureTypeId: 'goblin',
  label: `Goblin ${id}`,
  x: 0,
  y: 0,
  size: 'small' as const,
  ...(factionId && { factionId }),
})

const withAllies = (): EncounterDoc =>
  emptyEncounter({
    factions: [
      { id: 'f1', name: 'Gegner', color: '#e5484d' },
      { id: 'f2', name: 'Verbündete', color: '#4cc76a' },
    ],
    tokens: [goblin('1'), goblin('2', 'f2')],
  })

describe('faction changes', () => {
  it('gives "Gegner" an id of its own when the first faction is added', () => {
    const doc = addFaction(emptyEncounter(), 'new')
    expect(doc.factions).toHaveLength(2)
    expect(doc.factions![0]).toMatchObject({ name: de.factions.defaultName, color: CREATURE_RING })
    expect(doc.factions![0]!.id).not.toBe(IMPLICIT_DEFAULT_ID)
    expect(doc.factions![1]).toMatchObject({ id: 'new', name: de.factions.newName(2) })
    expect(doc.factions![1]!.color).not.toBe(CREATURE_RING)
  })

  it('adds no more than eight factions', () => {
    let doc = emptyEncounter()
    for (let i = 0; i < 10; i++) doc = addFaction(doc)
    expect(doc.factions).toHaveLength(MAX_FACTIONS)
  })

  it('renames and recolours "Gegner" too, but keeps bad names and colours out', () => {
    const renamed = renameFaction(emptyEncounter(), IMPLICIT_DEFAULT_ID, '  Orks ')
    expect(renamed.factions).toEqual([expect.objectContaining({ name: 'Orks' })])
    const recolored = recolorFaction(renamed, renamed.factions![0]!.id, '#ABCDEF')
    expect(recolored.factions![0]!.color).toBe('#abcdef')

    const doc = withAllies()
    expect(renameFaction(doc, 'f2', 'gegner')).toBe(doc)
    expect(renameFaction(doc, 'f2', '')).toBe(doc)
    expect(recolorFaction(doc, 'f2', 'grün')).toBe(doc)
    // Nothing changes for the same name: no empty undo step.
    expect(renameFaction(emptyEncounter(), IMPLICIT_DEFAULT_ID, de.factions.defaultName)).toEqual(
      emptyEncounter(),
    )
  })

  it('never deletes the first faction; deleting another sends its creatures to the first', () => {
    const doc = withAllies()
    expect(removeFaction(doc, 'f1')).toBe(doc)
    const after = removeFaction(doc, 'f2')
    expect(after.factions!.map((f) => f.id)).toEqual(['f1'])
    expect(after.tokens.every((token) => token.factionId === undefined)).toBe(true)
  })

  it('moves a creature between factions, storing the first as no id', () => {
    const doc = withAllies()
    const toAllies = setTokenFaction(doc, '1', 'f2')
    expect(toAllies.tokens[0]!.factionId).toBe('f2')
    const back = setTokenFaction(toAllies, '1', 'f1')
    expect(back.tokens[0]).not.toHaveProperty('factionId')
    expect(setTokenFaction(doc, '1', 'unknown')).toBe(doc)
    expect(setTokenFaction(doc, '1', 'f1')).toBe(doc)
  })

  it('moves a creature to the faction above or below with the arrow keys', () => {
    const doc = withAllies()
    expect(moveToAdjacentFaction(doc, '1', 1).tokens[0]!.factionId).toBe('f2')
    expect(moveToAdjacentFaction(doc, '1', -1)).toBe(doc)
    expect(moveToAdjacentFaction(doc, '2', -1).tokens[1]).not.toHaveProperty('factionId')
    expect(moveToAdjacentFaction(doc, '2', 1)).toBe(doc)
  })
})
