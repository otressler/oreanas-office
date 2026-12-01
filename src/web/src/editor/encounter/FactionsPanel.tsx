// The "Fraktionen" tool's panel (knowledge/features/factions.md): one group per faction with
// its ring colour and name, and the creatures in it. A creature's handle drags it into another
// group (pointer events, so touch works too); with the keyboard, the arrow keys on the handle
// move it to the group above or below. The first faction can't be deleted.
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Faction } from '../../api/types'
import { Button } from '../../components/ui'
import { inputClass } from '../../components/styles'
import {
  checkFactionName,
  cleanFactionColor,
  FACTION_NAME_MAX,
  FACTION_RINGS,
  factionOf,
  factionsOf,
  MAX_FACTIONS,
} from '../../encounters/factions'
import type { LocalCreatureToken } from '../../offline/model'
import { de } from '../../text/de'
import { TokenPicture } from '../../tokenImages/TokenPicture'
import {
  addFaction,
  moveToAdjacentFaction,
  recolorFaction,
  removeFaction,
  renameFaction,
  setTokenFaction,
} from './factionChanges'
import { useEncounter, useEncounterStore } from './store'

const t = de.factions

/** A creature being dragged by its handle, and the group under the pointer. */
interface Drag {
  tokenId: string
  label: string
  color: string
  x: number
  y: number
  over: string | null
}

/** The faction group under a point, by its drop attribute; null outside every group. */
function factionAt(x: number, y: number): string | null {
  const element = document.elementFromPoint?.(x, y)
  return element?.closest<HTMLElement>('[data-faction-drop]')?.dataset.factionDrop ?? null
}

export function FactionsPanel() {
  const store = useEncounterStore()
  const stored = useEncounter((s) => s.doc.factions)
  const tokens = useEncounter((s) => s.doc.tokens)
  const readOnly = useEncounter((s) => s.meta.readOnly)
  const factions = factionsOf(stored)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [message, setMessage] = useState('')
  // The handle to focus again after a keyboard move put its row into another group.
  const focusId = useRef<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (focusId.current === null) return
    listRef.current?.querySelector<HTMLElement>(`[data-handle-for="${focusId.current}"]`)?.focus()
    focusId.current = null
  }, [tokens, stored])

  // Escape cancels a drag.
  useEffect(() => {
    if (!drag) return
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setDrag(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drag])

  /** Moves the creature and says where it went. */
  function moveTo(token: LocalCreatureToken, factionId: string) {
    const before = store.getState().doc
    store.getState().apply((doc) => setTokenFaction(doc, token.id, factionId))
    const after = store.getState().doc
    if (after === before) return
    const moved = after.tokens.find((item) => item.id === token.id)
    setMessage(t.moved(token.label, factionOf(after.factions, moved?.factionId).name))
  }

  function moveByKey(token: LocalCreatureToken, step: -1 | 1) {
    const before = store.getState().doc
    store.getState().apply((doc) => moveToAdjacentFaction(doc, token.id, step))
    const after = store.getState().doc
    if (after === before) return
    const moved = after.tokens.find((item) => item.id === token.id)
    focusId.current = token.id
    setMessage(t.moved(token.label, factionOf(after.factions, moved?.factionId).name))
  }

  const handlers: HandleHandlers = {
    start(token, event) {
      const faction = factionOf(stored, token.factionId)
      setDrag({
        tokenId: token.id,
        label: token.label,
        color: faction.color,
        x: event.clientX,
        y: event.clientY,
        over: faction.id,
      })
    },
    move(event) {
      setDrag((current) =>
        current
          ? {
              ...current,
              x: event.clientX,
              y: event.clientY,
              over: factionAt(event.clientX, event.clientY),
            }
          : current,
      )
    },
    drop(token, event) {
      if (!drag) return
      const target = factionAt(event.clientX, event.clientY)
      setDrag(null)
      if (target !== null) moveTo(token, target)
    },
    cancel() {
      setDrag(null)
    },
    key(token, event) {
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault()
        moveByKey(token, event.key === 'ArrowUp' ? -1 : 1)
      }
    },
  }

  return (
    <div className="flex flex-col gap-3">
      {!readOnly && <p className="text-sm text-dim">{t.help}</p>}
      <div ref={listRef} className="flex flex-col gap-3">
        {factions.map((faction, index) => (
          <FactionGroup
            // The first keeps its key when "Gegner" gets an id of its own on its first change.
            key={index === 0 ? 'first' : faction.id}
            faction={faction}
            factions={stored ?? null}
            first={index === 0}
            tokens={tokens.filter((token) => factionOf(stored, token.factionId).id === faction.id)}
            readOnly={readOnly}
            dropping={drag !== null && drag.over === faction.id}
            draggingId={drag?.tokenId ?? null}
            handlers={handlers}
            onRemoved={(name) => setMessage(t.removed(name, factions[0]!.name))}
          />
        ))}
      </div>
      {!readOnly && (
        <div className="flex flex-col items-start gap-1">
          <Button
            disabled={factions.length >= MAX_FACTIONS}
            onClick={() => store.getState().apply((doc) => addFaction(doc))}
          >
            {t.add}
          </Button>
          {factions.length >= MAX_FACTIONS && <p className="text-sm text-dim">{t.full}</p>}
        </div>
      )}
      {!readOnly && <p className="text-sm text-dim">{t.defaultHint}</p>}
      <p role="status" aria-live="polite" className="sr-only">
        {message}
      </p>
      {drag && (
        <div
          aria-hidden
          data-testid="faction-drag"
          className="pointer-events-none fixed z-50 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-lg border border-line bg-panel px-2 py-1 text-sm text-parchment shadow-lg shadow-black/50"
          style={{ left: drag.x, top: drag.y }}
        >
          <TokenPicture
            url={null}
            label={drag.label}
            ring={drag.color}
            alt=""
            className="h-6 w-6 text-xs"
          />
          {drag.label}
        </div>
      )}
    </div>
  )
}

interface HandleHandlers {
  start(token: LocalCreatureToken, event: PointerEvent<HTMLButtonElement>): void
  move(event: PointerEvent<HTMLButtonElement>): void
  drop(token: LocalCreatureToken, event: PointerEvent<HTMLButtonElement>): void
  cancel(): void
  key(token: LocalCreatureToken, event: KeyboardEvent<HTMLButtonElement>): void
}

function FactionGroup({
  faction,
  factions,
  first,
  tokens,
  readOnly,
  dropping,
  draggingId,
  handlers,
  onRemoved,
}: {
  faction: Faction
  factions: Faction[] | null
  first: boolean
  tokens: LocalCreatureToken[]
  readOnly: boolean
  /** A dragged creature is over this group. */
  dropping: boolean
  draggingId: string | null
  handlers: HandleHandlers
  onRemoved: (name: string) => void
}) {
  const store = useEncounterStore()
  const selectedId = useEncounter((s) => s.selectedId)
  const [colorsOpen, setColorsOpen] = useState(false)
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      data-faction-drop={faction.id}
      data-testid={`faction-${faction.name}`}
      className={`flex flex-col gap-2 rounded-lg border-2 bg-panel/60 p-2 ${dropping ? '' : 'border-line'}`}
      style={dropping ? { borderColor: faction.color } : undefined}
    >
      <h3 id={headingId} className="sr-only">
        {faction.name}
      </h3>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={t.colorOf(faction.name)}
          aria-expanded={colorsOpen}
          disabled={readOnly}
          className="size-8 shrink-0 rounded-full border-4 bg-table disabled:cursor-default"
          style={{ borderColor: faction.color }}
          onClick={() => setColorsOpen((open) => !open)}
        />
        <FactionNameField faction={faction} factions={factions} disabled={readOnly} />
        <span className="text-sm whitespace-nowrap text-dim">{tokens.length}</span>
        {!first && !readOnly && (
          <button
            type="button"
            aria-label={t.remove(faction.name)}
            title={t.remove(faction.name)}
            className="flex size-8 shrink-0 items-center justify-center rounded text-dim hover:text-parchment"
            onClick={() => {
              store.getState().apply((doc) => removeFaction(doc, faction.id))
              onRemoved(faction.name)
            }}
          >
            ✕
          </button>
        )}
      </div>
      {colorsOpen && !readOnly && (
        <FactionColors
          faction={faction}
          onPick={(color) =>
            store.getState().apply((doc) => recolorFaction(doc, faction.id, color))
          }
        />
      )}
      {tokens.length === 0 ? (
        <p className="px-1 text-sm text-dim">{t.empty}</p>
      ) : (
        <ul className="flex flex-col gap-1">
          {tokens.map((token) => (
            <li
              key={token.id}
              className={`flex items-center gap-2 rounded px-1 py-0.5 ${
                token.id === selectedId ? 'bg-candle/15' : ''
              } ${token.id === draggingId ? 'opacity-40' : ''}`}
            >
              {!readOnly && (
                <button
                  type="button"
                  data-handle-for={token.id}
                  aria-label={t.handle(token.label)}
                  aria-describedby={`${headingId}-handle-hint`}
                  title={t.handleHint}
                  className="flex h-8 w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded text-lg text-dim select-none hover:text-parchment active:cursor-grabbing"
                  onPointerDown={(event) => {
                    if (event.button !== 0) return
                    event.preventDefault()
                    event.currentTarget.setPointerCapture?.(event.pointerId)
                    handlers.start(token, event)
                  }}
                  onPointerMove={handlers.move}
                  onPointerUp={(event) => handlers.drop(token, event)}
                  onPointerCancel={handlers.cancel}
                  onKeyDown={(event) => handlers.key(token, event)}
                >
                  ⠿
                </button>
              )}
              <button
                type="button"
                className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm"
                onClick={() => store.getState().select(token.id)}
              >
                <TokenPicture
                  url={null}
                  label={token.label}
                  ring={faction.color}
                  alt=""
                  className="h-7 w-7 text-xs"
                />
                <span className="truncate">{token.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <span id={`${headingId}-handle-hint`} className="sr-only">
        {t.handleHint}
      </span>
    </section>
  )
}

/** The faction's name: commits on blur or Enter, Escape goes back. */
function FactionNameField({
  faction,
  factions,
  disabled,
}: {
  faction: Faction
  factions: Faction[] | null
  disabled: boolean
}) {
  const store = useEncounterStore()
  const [draft, setDraft] = useState<string | null>(null)
  const checked = draft === null ? null : checkFactionName(draft, factions, faction.id)
  const problem = checked && 'problem' in checked ? checked.problem : null
  const hintId = useId()

  function commit() {
    if (draft !== null) store.getState().apply((doc) => renameFaction(doc, faction.id, draft))
    setDraft(null)
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <input
        aria-label={t.name}
        className={`${inputClass} min-w-0`}
        value={draft ?? faction.name}
        maxLength={FACTION_NAME_MAX}
        disabled={disabled}
        autoComplete="off"
        aria-invalid={problem !== null || undefined}
        aria-describedby={problem ? hintId : undefined}
        onFocus={() => setDraft(faction.name)}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.currentTarget.blur()
          if (event.key === 'Escape') {
            setDraft(null)
            event.currentTarget.blur()
          }
        }}
      />
      {problem && (
        <p id={hintId} className="text-sm text-red-300">
          {problem === 'taken' ? t.nameTaken : t.nameLength}
        </p>
      )}
    </div>
  )
}

/** The offered ring colours, and "+" for a colour code of the DM's own. */
function FactionColors({ faction, onPick }: { faction: Faction; onPick: (color: string) => void }) {
  const offered = FACTION_RINGS.includes(faction.color)
  const [customOpen, setCustomOpen] = useState(!offered)
  const [text, setText] = useState(offered ? '' : faction.color)
  const invalid = text.trim() !== '' && cleanFactionColor(text) === null
  const hintId = useId()

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {FACTION_RINGS.map((ring, index) => (
          <button
            key={ring}
            type="button"
            aria-label={t.pick(t.swatches[index] ?? ring)}
            aria-pressed={faction.color === ring}
            title={ring}
            className="size-8 rounded-full border-2 border-line aria-pressed:border-parchment aria-pressed:ring-2 aria-pressed:ring-candle"
            style={{ backgroundColor: ring }}
            onClick={() => onPick(ring)}
          />
        ))}
        <button
          type="button"
          aria-label={t.addCustom}
          aria-pressed={customOpen}
          title={t.addCustom}
          className="flex size-8 items-center justify-center rounded-full border-2 border-dashed border-line text-lg text-dim aria-pressed:border-parchment aria-pressed:text-parchment"
          onClick={() => setCustomOpen((open) => !open)}
        >
          +
        </button>
      </div>
      {customOpen && (
        <input
          aria-label={t.custom}
          value={text}
          maxLength={7}
          spellCheck={false}
          autoComplete="off"
          placeholder="#4cc76a"
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? hintId : undefined}
          className={`${inputClass} w-36 font-mono`}
          onChange={(event) => {
            setText(event.target.value)
            const clean = cleanFactionColor(event.target.value)
            if (clean !== null) onPick(clean)
          }}
        />
      )}
      {invalid && (
        <p id={hintId} className="text-sm text-red-300">
          {t.colorInvalid}
        </p>
      )}
    </div>
  )
}
