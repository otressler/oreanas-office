// The side panels of encounter mode: the placement tool's creature types, the selected
// token's properties, and the "Begegnung" tool's encounter itself (ready, archive,
// start). Its status and creature count are in the header (EncounterSummary).
import { useEffect, useId, useState } from 'react'
import { useNavigate } from 'react-router'
import { BestiaryList } from '../../bestiary/BestiaryList'
import { useCreatureTypes } from '../../bestiary/creatureTypes'
import { useSessions } from '../../campaigns/queries'
import { Badge, Button } from '../../components/ui'
import { inputClass } from '../../components/styles'
import type { InitiativeRollMode } from '../../api/types'
import {
  formatModifier,
  MODIFIER_MAX,
  MODIFIER_MIN,
  parseWhole,
  ROLL_MODES,
} from '../../initiative/initiative'
import { useLocalUser } from '../../offline/localUser'
import type { LocalCreatureToken, LocalCreatureType } from '../../offline/model'
import { syncThenStart } from '../../sync'
import { de } from '../../text/de'
import { factionOf, factionsOf } from '../../encounters/factions'
import { saveEncounter } from './encounters'
import { setTokenFaction } from './factionChanges'
import { pickType, usePickedState } from './picked'
import { useEncounter, useEncounterStore } from './store'
import { FogChecks } from '../fog/FogPanel'
import { useFogOptions } from '../fog/options'
import { MAX_MAX, MAX_MIN } from '../../hitPoints/hitPoints'
import { useEditor } from '../store'
import {
  cleanLabel,
  gridOf,
  misplacedIds,
  notReadyReason,
  removeToken,
  renameToken,
  setTokenHidden,
  setTokenHitPoints,
  setTokenInitiative,
  setArchived,
  setReady,
  LABEL_MAX,
  type NotReadyReason,
} from './tokens'
import { useOnline } from './useOnline'
import { setupPath } from '../../sessions/paths'

const t = de.encounterEditor

const Help = ({ children }: { children: string }) => <p className="text-sm text-dim">{children}</p>

/** The placement tool's panel: pick a creature type, or make one. */
export function PlacePanel() {
  const { db } = useLocalUser()
  const campaignId = useEncounter((s) => s.meta.campaignId)
  const { type: picked, campaignId: pickedCampaign } = usePickedState()
  const types = useCreatureTypes(db, campaignId)
  const placeHidden = useFogOptions((s) => s.placeHidden)
  const setPlaceHidden = useFogOptions((s) => s.setPlaceHidden)

  // The pick is a copy of the type. Editing or archiving it in the list updates the pick;
  // here it is dropped when it belongs to another campaign or was archived elsewhere.
  useEffect(() => {
    if (!picked) return
    const elsewhere = pickedCampaign !== null && pickedCampaign !== campaignId
    const archived = types?.find((type) => type.id === picked.id)?.archivedAt != null
    if (elsewhere || archived) pickType(null)
  }, [types, picked, pickedCampaign, campaignId])

  return (
    <div className="flex flex-col gap-3">
      <Help>{picked ? t.placeHelp(picked.name) : t.placePickFirst}</Help>
      <label className="flex min-h-9 items-center gap-2 text-sm">
        <input
          type="checkbox"
          role="switch"
          checked={placeHidden}
          onChange={(event) => setPlaceHidden(event.target.checked)}
        />
        {de.fog.editor.placeHidden}
      </label>
      <BestiaryList campaignId={campaignId} pickedId={picked?.id ?? null} onPick={pickType} />
    </div>
  )
}

/** The select tool's panel: the selected token's label, type, size and place. */
export function SelectCreaturePanel() {
  const store = useEncounterStore()
  const token = useEncounter((s) => s.doc.tokens.find((item) => item.id === s.selectedId))
  const readOnly = useEncounter((s) => s.meta.readOnly)
  const campaignId = useEncounter((s) => s.meta.campaignId)
  const { db } = useLocalUser()
  const types = useCreatureTypes(db, campaignId)
  if (!token) return <Help>{t.selectHelp}</Help>
  const type = types?.find((item) => item.id === token.creatureTypeId)

  return (
    <div className="flex flex-col gap-3">
      <LabelField key={token.id} id={token.id} label={token.label} disabled={readOnly} />
      <FactionField token={token} disabled={readOnly} />
      <label className="flex min-h-9 items-center gap-2 text-sm">
        <input
          type="checkbox"
          role="switch"
          checked={token.hidden ?? false}
          disabled={readOnly}
          onChange={(event) =>
            store.getState().apply((doc) => setTokenHidden(doc, token.id, event.target.checked))
          }
        />
        {de.fog.editor.hiddenSwitch}
      </label>
      <Help>{de.fog.editor.hiddenHelp}</Help>
      <InitiativeFields
        key={`initiative-${token.id}`}
        token={token}
        type={type}
        disabled={readOnly}
      />
      <HitPointsField
        key={`hit-points-${token.id}`}
        token={token}
        type={type}
        disabled={readOnly}
      />
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-dim">{t.type}</dt>
        <dd>{type?.name ?? '…'}</dd>
        <dt className="text-dim">{t.size}</dt>
        <dd>{de.sizes[token.size]}</dd>
        <dt className="text-dim">{t.position}</dt>
        <dd>{t.cell(token.x, token.y)}</dd>
      </dl>
      <Help>{t.selectKeys}</Help>
      {!readOnly && (
        <div>
          <Button onClick={() => store.getState().apply((doc) => removeToken(doc, token.id))}>
            {t.remove}
          </Button>
        </div>
      )}
    </div>
  )
}

/**
 * The creature's own initiative modifier and roll mode (knowledge/features/initiative.md):
 * empty and "Wie die Art" take the type's. The modifier is kept while the field is valid.
 */
function InitiativeFields({
  token,
  type,
  disabled,
}: {
  token: LocalCreatureToken
  type: LocalCreatureType | undefined
  disabled: boolean
}) {
  const store = useEncounterStore()
  const modifierId = useId()
  const modeId = useId()
  const own = token.initiativeModifier ?? null
  const [text, setText] = useState(own === null ? '' : String(own))
  const parsed = text.trim() === '' ? null : parseWhole(text, MODIFIER_MIN, MODIFIER_MAX)
  const invalid = text.trim() !== '' && parsed === null
  const typeModifier = type?.initiativeModifier ?? 0
  const typeMode = type?.initiativeRollMode ?? 'normal'
  const mode = token.initiativeRollMode ?? null

  function changeModifier(value: string) {
    setText(value)
    const next = value.trim() === '' ? null : parseWhole(value, MODIFIER_MIN, MODIFIER_MAX)
    if (value.trim() === '' || next !== null)
      store.getState().apply((doc) => setTokenInitiative(doc, token.id, { modifier: next }))
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1">
        <label htmlFor={modifierId} className="text-sm text-dim">
          {t.initiativeModifier}
        </label>
        <input
          id={modifierId}
          className={inputClass}
          type="number"
          inputMode="numeric"
          min={MODIFIER_MIN}
          max={MODIFIER_MAX}
          step={1}
          value={text}
          placeholder={t.initiativeFromType(formatModifier(typeModifier))}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={`${modifierId}-hint`}
          onChange={(event) => changeModifier(event.target.value)}
        />
        <p id={`${modifierId}-hint`} className={`text-sm ${invalid ? 'text-red-300' : 'text-dim'}`}>
          {invalid ? t.initiativeModifierInvalid : t.initiativeModifierHint}
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor={modeId} className="text-sm text-dim">
          {t.initiativeRollMode}
        </label>
        <select
          id={modeId}
          className={inputClass}
          value={mode ?? 'type'}
          disabled={disabled}
          onChange={(event) => {
            const value = event.target.value
            store.getState().apply((doc) =>
              setTokenInitiative(doc, token.id, {
                mode: value === 'type' ? null : (value as InitiativeRollMode),
              }),
            )
          }}
        >
          <option value="type">{t.rollModeFromType(de.dice.mode[typeMode])}</option>
          {ROLL_MODES.map((value) => (
            <option key={value} value={value}>
              {de.dice.mode[value]}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

/**
 * The hit points the creature starts the fight with (knowledge/features/hit-points.md): empty
 * takes the type's. Kept while the field is valid, like the initiative modifier.
 */
function HitPointsField({
  token,
  type,
  disabled,
}: {
  token: LocalCreatureToken
  type: LocalCreatureType | undefined
  disabled: boolean
}) {
  const store = useEncounterStore()
  const fieldId = useId()
  const own = token.maxHitPoints ?? null
  const [text, setText] = useState(own === null ? '' : String(own))
  const invalid = text.trim() !== '' && parseWhole(text, MAX_MIN, MAX_MAX) === null

  function change(value: string) {
    setText(value)
    const next = value.trim() === '' ? null : parseWhole(value, MAX_MIN, MAX_MAX)
    if (value.trim() === '' || next !== null)
      store.getState().apply((doc) => setTokenHitPoints(doc, token.id, next))
  }

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={fieldId} className="text-sm text-dim">
        {t.hitPoints}
      </label>
      <input
        id={fieldId}
        className={inputClass}
        type="number"
        inputMode="numeric"
        min={MAX_MIN}
        max={MAX_MAX}
        step={1}
        value={text}
        placeholder={t.hitPointsFromType(type?.hitPoints ?? null)}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={`${fieldId}-hint`}
        onChange={(event) => change(event.target.value)}
      />
      <p id={`${fieldId}-hint`} className={`text-sm ${invalid ? 'text-red-300' : 'text-dim'}`}>
        {invalid ? t.hitPointsInvalid : t.hitPointsHint}
      </p>
    </div>
  )
}

/**
 * The creature's faction (knowledge/features/factions.md); the "Fraktionen" tool does the
 * same by dragging. Shown only once the encounter has more than one faction.
 */
function FactionField({ token, disabled }: { token: LocalCreatureToken; disabled: boolean }) {
  const store = useEncounterStore()
  const stored = useEncounter((s) => s.doc.factions)
  const fieldId = useId()
  const factions = factionsOf(stored)
  if (factions.length < 2) return null
  const own = factionOf(stored, token.factionId)
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={fieldId} className="text-sm text-dim">
        {de.factions.label}
      </label>
      <div className="flex items-center gap-2">
        <span
          aria-hidden
          className="size-6 shrink-0 rounded-full border-4 bg-table"
          style={{ borderColor: own.color }}
        />
        <select
          id={fieldId}
          className={`${inputClass} min-w-0 flex-1`}
          value={own.id}
          disabled={disabled}
          onChange={(event) => {
            const factionId = event.target.value
            store.getState().apply((doc) => setTokenFaction(doc, token.id, factionId))
          }}
        >
          {factions.map((faction) => (
            <option key={faction.id} value={faction.id}>
              {faction.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

/** The label of a token: the DM can rename it, trimmed, 1 to 40 characters. */
function LabelField({ id, label, disabled }: { id: string; label: string; disabled: boolean }) {
  const store = useEncounterStore()
  const fieldId = useId()
  // What the field shows while it has focus; the token keeps the last valid label.
  const [draft, setDraft] = useState<string | null>(null)
  const invalid = draft !== null && cleanLabel(draft) === null

  function commit() {
    if (draft !== null) store.getState().apply((doc) => renameToken(doc, id, draft))
    setDraft(null)
  }

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={fieldId} className="text-sm text-dim">
        {t.label}
      </label>
      <input
        id={fieldId}
        className={inputClass}
        value={draft ?? label}
        maxLength={LABEL_MAX}
        disabled={disabled}
        autoComplete="off"
        aria-invalid={invalid || undefined}
        onFocus={() => setDraft(label)}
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
      {invalid && <p className="text-sm text-red-300">{t.labelInvalid}</p>}
    </div>
  )
}

/** The encounter's status, archived mark and creature count, for the header. */
export function EncounterSummary() {
  const doc = useEncounter((s) => s.doc)
  return (
    <div className="flex items-center gap-2">
      <Badge tone={doc.status === 'ready' || doc.status === 'active' ? 'candle' : 'dim'}>
        {de.encounterStatus[doc.status]}
      </Badge>
      {doc.archivedAt !== null && <Badge>{t.archivedBadge}</Badge>}
      <span className="text-sm whitespace-nowrap text-dim">
        {de.encounters.creatures(doc.tokens.length)}
      </span>
    </div>
  )
}

/** The "Begegnung" tool's panel: "Bereit", start and archive. */
export function EncounterPanel() {
  const store = useEncounterStore()
  const doc = useEncounter((s) => s.doc)
  const meta = useEncounter((s) => s.meta)
  const map = useEditor((s) => s.doc)
  const grid = gridOf(map)
  const misplaced = misplacedIds(grid, doc.tokens)
  const labels = doc.tokens.filter((token) => misplaced.has(token.id)).map((token) => token.label)
  const reason = notReadyReason(doc, grid)
  const ready = doc.status === 'ready'

  if (meta.readOnly) return <Help>{t.readOnly(de.encounterStatus[doc.status])}</Help>

  return (
    <div className="flex flex-col gap-3">
      <label className="flex min-h-9 items-center gap-2 text-sm">
        <input
          type="checkbox"
          role="switch"
          checked={ready}
          disabled={!ready && reason !== null}
          onChange={(event) =>
            store.getState().apply((current) => setReady(current, grid, event.target.checked))
          }
        />
        {t.ready}
      </label>
      {!ready && reason === 'archived' && <Help>{t.readyArchived}</Help>}
      {!ready && reason === 'misplaced' && <Help>{t.readyMisplaced(labels.join(', '))}</Help>}
      {!ready && reason === null && <Help>{t.readyHint}</Help>}
      {ready && reason === 'misplaced' && (
        <p role="alert" className="text-sm text-red-300">
          {t.readyBroken(labels.join(', '))}
        </p>
      )}

      <FogChecks />

      <StartEncounter ready={ready} reason={reason} />

      <div>
        <Button
          onClick={() =>
            store
              .getState()
              .apply((current) =>
                setArchived(current, current.archivedAt === null ? new Date().toISOString() : null),
              )
          }
        >
          {doc.archivedAt === null ? t.archive : t.restore}
        </Button>
      </div>
    </div>
  )
}

/**
 * "Starten" for a ready, valid, unarchived encounter, when online, its session runs and the
 * signed-in user is that session's DM. The server fixes the rest at the setup page.
 */
function StartEncounter({ ready, reason }: { ready: boolean; reason: NotReadyReason | null }) {
  const online = useOnline()
  if (!ready) return <Help>{t.startNeedsReady}</Help>
  if (!online) return <Help>{t.startOffline}</Help>
  return <StartOnline reason={reason} />
}

function StartOnline({ reason }: { reason: NotReadyReason | null }) {
  const store = useEncounterStore()
  const { campaignId, encounterId, sessionId } = useEncounter((s) => s.meta)
  const { db } = useLocalUser()
  const navigate = useNavigate()
  const sessions = useSessions(campaignId)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  if (sessions.isPending) return null
  if (sessions.isError) return <Help>{t.startOffline}</Help>
  // The fight's own session, while it runs and this user leads it.
  const session = sessions.data.find(
    (s) => s.id === sessionId && s.status === 'active' && s.isSessionDm,
  )
  if (!session) return <Help>{t.startNeedsSession}</Help>
  if (session.activeEncounter) return <Help>{de.encounters.oneAtATime}</Help>

  async function start() {
    setBusy(true)
    setMessage(null)
    try {
      // The last edits may still be waiting for the autosave.
      const { doc, savedDoc } = store.getState()
      if (doc !== savedDoc) {
        await saveEncounter(db, encounterId, doc)
        store.setState({ savedDoc: doc })
      }
      const check = await syncThenStart(db, encounterId)
      if (check.proceed) {
        void navigate(setupPath(campaignId, sessionId, encounterId))
        return
      }
      setMessage(check.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="primary" busy={busy} disabled={reason !== null} onClick={() => void start()}>
        {t.start}
      </Button>
      {reason === 'archived' && <Help>{t.startArchived}</Help>}
      {reason === 'misplaced' && <Help>{t.startMisplaced}</Help>}
      {message && (
        <p role="status" className="text-sm text-parchment">
          {message}
        </p>
      )}
    </div>
  )
}
