import { describe, expect, it } from 'vitest'
import { CREATURE_RING } from '../board/palette'
import { de } from '../text/de'
import {
  checkFactionName,
  factionOf,
  factionsOf,
  IMPLICIT_DEFAULT_ID,
  isDefaultFaction,
  nextFactionColor,
  nextFactionName,
  storedFactionId,
} from './factions'

const gegner = { id: 'f1', name: 'Gegner', color: '#e5484d' }
const allies = { id: 'f2', name: 'Verbündete', color: '#4cc76a' }

describe('factions', () => {
  it('has only "Gegner" in red while the encounter has no list', () => {
    for (const none of [null, undefined, []]) {
      expect(factionsOf(none)).toEqual([
        { id: IMPLICIT_DEFAULT_ID, name: de.factions.defaultName, color: CREATURE_RING },
      ])
    }
  })

  it('puts creatures without a known faction into the first one', () => {
    expect(factionOf([gegner, allies], 'f2')).toBe(allies)
    expect(factionOf([gegner, allies], null)).toBe(gegner)
    expect(factionOf([gegner, allies], 'deleted')).toBe(gegner)
    expect(factionOf(null, null).color).toBe(CREATURE_RING)
  })

  it('stores the default faction as no id, so device and server compare equal', () => {
    expect(isDefaultFaction([gegner, allies], 'f1')).toBe(true)
    expect(isDefaultFaction([gegner, allies], null)).toBe(true)
    expect(storedFactionId([gegner, allies], 'f1')).toBeNull()
    expect(storedFactionId([gegner, allies], 'f2')).toBe('f2')
    expect(storedFactionId(null, IMPLICIT_DEFAULT_ID)).toBeNull()
  })

  it('checks names: 1 to 40 characters, trimmed, unique ignoring case', () => {
    expect(checkFactionName('  Wölfe ', [gegner, allies], null)).toEqual({ name: 'Wölfe' })
    expect(checkFactionName('   ', [gegner], null)).toEqual({ problem: 'length' })
    expect(checkFactionName('x'.repeat(41), [gegner], null)).toEqual({ problem: 'length' })
    expect(checkFactionName('verbündete', [gegner, allies], null)).toEqual({ problem: 'taken' })
    // Its own name isn't taken.
    expect(checkFactionName('VERBÜNDETE', [gegner, allies], 'f2')).toEqual({ name: 'VERBÜNDETE' })
  })

  it('starts new factions with the next free name and colour', () => {
    expect(nextFactionName([gegner])).toBe(de.factions.newName(2))
    expect(nextFactionName([gegner, { ...allies, name: de.factions.newName(3) }])).toBe(
      de.factions.newName(4),
    )
    expect(nextFactionColor(null)).not.toBe(CREATURE_RING)
    expect(nextFactionColor([gegner])).not.toBe(gegner.color)
  })
})
