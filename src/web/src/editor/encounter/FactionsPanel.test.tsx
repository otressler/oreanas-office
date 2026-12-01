import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { de } from '../../text/de'
import { seedOffline } from '../testing'
import { FactionsPanel } from './FactionsPanel'
import { SelectCreaturePanel } from './panels'
import { emptyEncounter, encounterFixture, renderInEncounter } from './testing'
import type { EncounterDoc } from './tokens'

const t = de.factions

const goblin = (id: string, factionId?: string) => ({
  id,
  creatureTypeId: 'goblin',
  label: `Goblin ${id}`,
  x: Number(id),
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

beforeEach(async () => {
  await seedOffline()
})

afterEach(() => {
  // The tests stub the point lookup jsdom lacks.
  Reflect.deleteProperty(document, 'elementFromPoint')
})

const group = (name: string) => screen.getByTestId(`faction-${name}`)

describe('factions panel', () => {
  it('lists every creature under "Gegner" in an encounter without factions', () => {
    renderInEncounter(
      <FactionsPanel />,
      encounterFixture(emptyEncounter({ tokens: [goblin('1'), goblin('2')] })),
    )
    const gegner = group(t.defaultName)
    expect(within(gegner).getByText('Goblin 1')).toBeInTheDocument()
    expect(within(gegner).getByText('Goblin 2')).toBeInTheDocument()
    // The first faction has no delete button.
    expect(screen.queryByRole('button', { name: t.remove(t.defaultName) })).not.toBeInTheDocument()
  })

  it('adds a faction, renames it and deletes it again', async () => {
    const user = userEvent.setup()
    const f = renderInEncounter(<FactionsPanel />, encounterFixture(emptyEncounter()))
    await user.click(screen.getByRole('button', { name: t.add }))
    const names = screen.getAllByRole('textbox', { name: t.name })
    expect(names.map((input) => (input as HTMLInputElement).value)).toEqual([
      t.defaultName,
      t.newName(2),
    ])

    await user.clear(names[1]!)
    await user.type(names[1]!, 'Verbündete{Enter}')
    expect(f.encounter.getState().doc.factions![1]!.name).toBe('Verbündete')

    await user.clear(names[1]!)
    await user.type(names[1]!, 'gegner')
    expect(screen.getByText(t.nameTaken)).toBeInTheDocument()
    await user.keyboard('{Escape}')

    await user.click(screen.getByRole('button', { name: t.remove('Verbündete') }))
    expect(f.encounter.getState().doc.factions).toHaveLength(1)
  })

  it('recolours a faction from the swatches', async () => {
    const user = userEvent.setup()
    const f = renderInEncounter(<FactionsPanel />, encounterFixture(withAllies()))
    await user.click(screen.getByRole('button', { name: t.colorOf('Verbündete') }))
    await user.click(screen.getByRole('button', { name: t.pick('Lila') }))
    expect(f.encounter.getState().doc.factions![1]!.color).toBe('#b07cf0')
  })

  it('drags a creature by its handle into another faction', async () => {
    const f = renderInEncounter(<FactionsPanel />, encounterFixture(withAllies()))
    const allies = group('Verbündete')
    // jsdom has no layout: the point under the pointer is the allies' group.
    document.elementFromPoint = vi.fn(() => allies)

    const handle = screen.getByRole('button', { name: t.handle('Goblin 1') })
    fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 10, clientY: 10 })
    fireEvent.pointerMove(handle, { pointerId: 1, clientX: 10, clientY: 200 })
    expect(screen.getByTestId('faction-drag')).toHaveTextContent('Goblin 1')
    fireEvent.pointerUp(handle, { pointerId: 1, clientX: 10, clientY: 200 })

    expect(f.encounter.getState().doc.tokens[0]!.factionId).toBe('f2')
    expect(screen.queryByTestId('faction-drag')).not.toBeInTheDocument()
    expect(within(group('Verbündete')).getByText('Goblin 1')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(t.moved('Goblin 1', 'Verbündete'))
  })

  it('leaves the creature where it was when dropped outside every faction', () => {
    const f = renderInEncounter(<FactionsPanel />, encounterFixture(withAllies()))
    document.elementFromPoint = vi.fn(() => document.body)
    const handle = screen.getByRole('button', { name: t.handle('Goblin 1') })
    fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 10, clientY: 10 })
    fireEvent.pointerUp(handle, { pointerId: 1, clientX: 900, clientY: 900 })
    expect(f.encounter.getState().doc.tokens[0]).not.toHaveProperty('factionId')
  })

  it('moves a creature with the arrow keys on its handle and keeps the focus there', async () => {
    const user = userEvent.setup()
    const f = renderInEncounter(<FactionsPanel />, encounterFixture(withAllies()))
    screen.getByRole('button', { name: t.handle('Goblin 1') }).focus()
    await user.keyboard('{ArrowDown}')
    expect(f.encounter.getState().doc.tokens[0]!.factionId).toBe('f2')
    await waitFor(() =>
      expect(screen.getByRole('button', { name: t.handle('Goblin 1') })).toHaveFocus(),
    )
    await user.keyboard('{ArrowUp}')
    expect(f.encounter.getState().doc.tokens[0]).not.toHaveProperty('factionId')
  })

  it('shows a read-only encounter without handles or buttons', () => {
    renderInEncounter(
      <FactionsPanel />,
      encounterFixture(withAllies(), undefined, { readOnly: true }),
    )
    expect(screen.queryByRole('button', { name: t.handle('Goblin 1') })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: t.add })).not.toBeInTheDocument()
    expect(screen.getAllByRole('textbox', { name: t.name })[0]).toBeDisabled()
  })
})

describe('select panel', () => {
  it('picks the selected creature’s faction once there is more than one', async () => {
    const user = userEvent.setup()
    const f = encounterFixture(withAllies())
    f.encounter.getState().select('1')
    renderInEncounter(<SelectCreaturePanel />, f)
    await user.selectOptions(screen.getByLabelText(t.label), 'Verbündete')
    expect(f.encounter.getState().doc.tokens[0]!.factionId).toBe('f2')
  })

  it('has no faction field with only "Gegner"', () => {
    const f = encounterFixture(emptyEncounter({ tokens: [goblin('1')] }))
    f.encounter.getState().select('1')
    renderInEncounter(<SelectCreaturePanel />, f)
    expect(screen.queryByLabelText(t.label)).not.toBeInTheDocument()
  })
})
