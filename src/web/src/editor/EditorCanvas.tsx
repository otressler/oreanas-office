// The map editor's canvas: the map drawn as the board draws it (board/render.ts), a
// grid over every cell including void so empty cells can be painted, the selection,
// and the shapes tools put in the store's overlay. With the picked background shown, the
// picture lies under a see-through layout; while the "Hintergrund" tool places it, the part
// outside the map shows faintly too. Mouse first (laptops): the primary
// button goes to the active tool; the middle or right button, or Space with the
// primary button, pans; the wheel zooms at the pointer.
import type Konva from 'konva'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Layer, Shape, Stage } from 'react-konva'
import { useStore } from 'zustand'
import { buildScene, type MapScene } from '../board/scene'
import { drawLabels, drawMap, drawTokens, visibleCells } from '../board/render'
import { tokenMarks } from '../board/palette'
import { wheelZoomFactor } from '../board/gestures'
import { useTokenPictures } from '../board/tokenPictures'
import { drawPicture, useBackgroundImage } from '../board/background'
import { BackgroundToggle } from './background/BackgroundLayer'
import { placementFor } from './background/backgrounds'
import { backgroundToolId } from './background/ids'
import { useCreatureIcons } from '../tokenImages/queries'
import { useElementSize } from '../board/useElementSize'
import {
  CELL,
  clampPan,
  fitViewport,
  keepCentre,
  screenToCell,
  screenToWorld,
  worldSize,
  zoomAt,
  zoomLimits,
  type Point,
  type Size,
  type Viewport,
} from '../board/viewport'
import { footprint, type GridPoint } from '../board/geometry'
import { de } from '../text/de'
import { hiddenOfDocument } from '../fog/cells'
import { NO_FADES } from '../fog/fade'
import { labelWithoutNumber } from '../fog/labels'
import { buildFogScene, drawFog } from '../board/fogRender'
import { useTypeNames } from './fog/typeNames'
import type { EditorMap } from './model'
import type { LocalCreatureToken } from '../offline/model'
import { useOptionalEncounter, type EncounterStore } from './encounter/store'
import { gridOf, misplacedIds, toBoardToken } from './encounter/tokens'
import { useEditorStore, type Overlay, type OverlayStyle, type Selection } from './store'
import type { CellPointer, EditorTool } from './tools'

const OVERLAY_COLORS: Record<OverlayStyle, { fill: string; stroke: string }> = {
  paint: { fill: 'rgba(224, 173, 79, 0.28)', stroke: 'rgba(240, 196, 110, 0.95)' },
  erase: { fill: 'rgba(20, 22, 27, 0.55)', stroke: 'rgba(236, 230, 216, 0.7)' },
  select: { fill: 'rgba(224, 173, 79, 0.12)', stroke: 'rgba(240, 196, 110, 1)' },
  invalid: { fill: 'rgba(229, 72, 77, 0.3)', stroke: 'rgba(229, 72, 77, 0.95)' },
}

export interface EditorCanvasProps {
  tool: EditorTool | undefined
  /** Encounter mode: the encounter whose creatures are drawn and that the creature tools change. */
  encounter?: EncounterStore | null
  /** Called with the cell under the pointer (null when it leaves), for the status bar. */
  onHover?: (cell: GridPoint | null) => void
  className?: string
}

const NO_TOKENS: readonly LocalCreatureToken[] = []

export function EditorCanvas({ tool, encounter = null, onHover, className }: EditorCanvasProps) {
  const store = useEditorStore()
  const doc = useStore(store, (s) => s.doc)
  const overlay = useStore(store, (s) => s.overlay)
  const selection = useStore(store, (s) => s.selection)
  const background = useStore(store, (s) => s.background)
  const backgroundVisible = useStore(store, (s) => s.backgroundVisible)
  const picture = useBackgroundImage(backgroundVisible ? background?.url : null)
  const placing = tool?.id === backgroundToolId
  const tokens = useOptionalEncounter(encounter, (s) => s.doc.tokens, NO_TOKENS)
  const selectedTokenId = useOptionalEncounter(encounter, (s) => s.selectedId, null)
  // Fog (knowledge/features/fog-of-war.md): hidden cells hatched, creatures without numbers.
  const fog = useOptionalEncounter(encounter, (s) => s.doc.fog ?? null, null)
  const factions = useOptionalEncounter(encounter, (s) => s.doc.factions ?? null, null)
  const fogScene = useMemo(
    () => (fog ? buildFogScene(hiddenOfDocument(fog), doc.width, doc.height) : null),
    [fog, doc.width, doc.height],
  )
  // Creature icons need a connection; offline, or until they load, tokens show letters.
  const campaignId = useOptionalEncounter(encounter, (s) => s.meta.campaignId, null)
  const typeNames = useTypeNames(campaignId)
  const icons = useCreatureIcons(campaignId)
  const iconUrl = useCallback(
    (token: LocalCreatureToken) => icons.get(token.creatureTypeId)?.url ?? null,
    [icons],
  )
  const images = useTokenPictures(useMemo(() => tokens.map(iconUrl), [tokens, iconUrl]))

  const surfaceRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<Konva.Stage>(null)
  const size = useElementSize(surfaceRef)
  const scene = useMemo(() => buildScene(doc), [doc])

  const view = useRef<Viewport | null>(null)
  const screen = useRef<Size | null>(null)
  const fitted = useRef(true)
  const lastSize = useRef('')

  const applyView = useCallback((next: Viewport) => {
    view.current = next
    const stage = stageRef.current
    if (stage) {
      stage.scale({ x: next.scale, y: next.scale })
      stage.position({ x: next.x, y: next.y })
      stage.batchDraw()
    }
  }, [])

  const fit = useCallback(() => {
    const s = screen.current
    if (!s) return
    fitted.current = true
    applyView(fitViewport(worldSize(doc.width, doc.height), s))
  }, [applyView, doc.width, doc.height])

  // First fit, a resized map, and a resized window: refit while fitted, else keep the centre.
  useLayoutEffect(() => {
    if (!size) return
    const world = worldSize(doc.width, doc.height)
    const key = `${doc.width}x${doc.height}`
    const before = screen.current
    screen.current = size
    const keep = view.current && before && !fitted.current && key === lastSize.current
    lastSize.current = key
    if (keep) applyView(keepCentre(view.current!, before!, size, world))
    else {
      fitted.current = true
      applyView(fitViewport(world, size))
    }
  }, [size, doc.width, doc.height, applyView])

  // Pointer handling reads the latest tool and map through a ref.
  const latest = useRef({ tool, doc, onHover })
  useLayoutEffect(() => {
    latest.current = { tool, doc, onHover }
  })

  useEffect(() => {
    const surface = surfaceRef.current
    if (!surface) return
    const ctx = { store, encounter: encounter ?? undefined }
    let space = false
    let pan: { x: number; y: number } | null = null
    let toolPointer: number | null = null
    let lastCell: GridPoint | null = null

    const local = (e: { clientX: number; clientY: number }): Point => {
      const rect = surface.getBoundingClientRect()
      return { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const pointer = (e: PointerEvent, pressed: boolean): CellPointer | null => {
      const v = view.current
      if (!v) return null
      const at = local(e)
      const cell = screenToCell(v, at)
      const world = screenToWorld(v, at)
      const { doc } = latest.current
      return {
        cell,
        inside: cell.x >= 0 && cell.y >= 0 && cell.x < doc.width && cell.y < doc.height,
        pressed,
        shift: e.shiftKey,
        alt: e.altKey,
        mod: e.ctrlKey || e.metaKey,
        point: { x: world.x / CELL, y: world.y / CELL },
        cellPx: v.scale * CELL,
      }
    }
    const transform = (change: (v: Viewport, world: Size, s: Size) => Viewport) => {
      const v = view.current
      const s = screen.current
      if (!v || !s) return
      const { doc } = latest.current
      const world = worldSize(doc.width, doc.height)
      fitted.current = false
      applyView(clampPan(change(v, world, s), world, s))
    }

    const onPointerDown = (e: PointerEvent) => {
      e.preventDefault()
      surface.focus({ preventScroll: true })
      const panning = e.button === 1 || e.button === 2 || (e.button === 0 && space)
      if (panning) {
        pan = local(e)
        surface.setPointerCapture(e.pointerId)
        surface.style.cursor = 'grabbing'
        return
      }
      if (e.button !== 0 || toolPointer !== null) return
      const p = pointer(e, true)
      if (!p) return
      toolPointer = e.pointerId
      surface.setPointerCapture(e.pointerId)
      lastCell = p.cell
      latest.current.tool?.onPointerDown?.(p, ctx)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (pan) {
        const point = local(e)
        const dx = point.x - pan.x
        const dy = point.y - pan.y
        pan = point
        transform((v) => ({ ...v, x: v.x + dx, y: v.y + dy }))
        return
      }
      const pressed = toolPointer === e.pointerId
      if (toolPointer !== null && !pressed) return
      const p = pointer(e, pressed)
      if (!p) return
      const { tool } = latest.current
      if (tool?.cursorAt && !space)
        surface.style.cursor = tool.cursorAt(p, ctx) ?? tool.cursor ?? 'crosshair'
      const sameCell = lastCell && lastCell.x === p.cell.x && lastCell.y === p.cell.y
      if (sameCell && !tool?.finePointer) return
      if (!sameCell) latest.current.onHover?.(p.inside ? p.cell : null)
      lastCell = p.cell
      tool?.onPointerMove?.(p, ctx)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (pan) {
        pan = null
        surface.style.cursor = ''
        return
      }
      if (toolPointer !== e.pointerId) return
      toolPointer = null
      const p = pointer(e, false)
      if (p) latest.current.tool?.onPointerUp?.(p, ctx)
    }

    const onPointerCancel = (e: PointerEvent) => {
      if (pan) {
        pan = null
        surface.style.cursor = ''
      }
      if (toolPointer !== e.pointerId) return
      toolPointer = null
      store.getState().cancelGesture()
      latest.current.tool?.onPointerLeave?.(ctx)
    }

    const onPointerLeave = () => {
      if (toolPointer !== null) return
      lastCell = null
      latest.current.onHover?.(null)
      latest.current.tool?.onPointerLeave?.(ctx)
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const point = local(e)
      const factor = wheelZoomFactor(e.deltaY, e.deltaMode, e.ctrlKey)
      transform((v, world, s) => zoomAt(v, point, factor, zoomLimits(world, s)))
    }

    const isTyping = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !isTyping(e.target)) {
        space = true
        if (!pan) surface.style.cursor = 'grab'
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        space = false
        if (!pan) surface.style.cursor = ''
      }
    }
    const prevent = (e: Event) => e.preventDefault()

    const listeners: [EventTarget, string, (e: never) => void, AddEventListenerOptions?][] = [
      [surface, 'pointerdown', onPointerDown],
      [surface, 'pointermove', onPointerMove],
      [surface, 'pointerup', onPointerUp],
      [surface, 'pointercancel', onPointerCancel],
      [surface, 'pointerleave', onPointerLeave],
      [surface, 'wheel', onWheel, { passive: false }],
      [surface, 'contextmenu', prevent],
      [window, 'keydown', onKeyDown],
      [window, 'keyup', onKeyUp],
    ]
    for (const [target, type, listener, options] of listeners)
      target.addEventListener(type, listener as EventListener, options)
    return () => {
      for (const [target, type, listener, options] of listeners)
        target.removeEventListener(type, listener as EventListener, options)
    }
  }, [store, encounter, applyView])

  const drawMapShape = useCallback(
    (con: Konva.Context) => {
      const ctx = con._context
      const dpr = con.canvas.getPixelRatio()
      const m = ctx.getTransform()
      const cells = visibleCells(m, ctx.canvas.width, ctx.canvas.height, scene.width, scene.height)
      const placement =
        picture && background ? placementFor(background, doc.backgroundPlacement) : null
      if (picture && placement) {
        if (placing) {
          ctx.save()
          ctx.globalAlpha = OUTSIDE_PICTURE_ALPHA
          drawPicture(ctx, picture, placement, scene.width, scene.height, { clip: false })
          ctx.restore()
        }
        drawPicture(ctx, picture, placement, scene.width, scene.height)
        drawTranslucent(ctx, LAYOUT_OVER_PICTURE_ALPHA, (target) => drawMap(target, scene, cells))
      } else {
        drawMap(ctx, scene, cells)
      }
      drawEditorGrid(ctx, scene, dpr)
      drawLabels(ctx, scene, dpr)
      if (fogScene) drawFog(ctx, fogScene, 'dm', NO_FADES, 0, m.a / dpr)
    },
    [scene, fogScene, picture, background, doc.backgroundPlacement, placing],
  )

  // Creatures, with a red frame where one doesn't stand validly on the map.
  const drawTokenShape = useCallback(
    (con: Konva.Context) => {
      if (tokens.length === 0) return
      const ctx = con._context
      const cssScale = ctx.getTransform().a / con.canvas.getPixelRatio()
      const grid = gridOf(doc)
      const bad = misplacedIds(grid, tokens)
      // Numbers only come at the table, when players first see a creature.
      const drawn = tokens.map((token) => {
        const board = toBoardToken(token, grid, iconUrl(token), factions)
        return fog
          ? {
              ...board,
              label: labelWithoutNumber(token.label, typeNames.get(token.creatureTypeId)),
            }
          : board
      })
      drawTokens(ctx, drawn, {
        selectedTokenId,
        cssScale,
        marks: tokenMarks(drawn, { fog: !!fog }),
        images,
      })
      for (const token of tokens) {
        if (!bad.has(token.id)) continue
        const n = footprint(token.size)
        drawOverlay(
          ctx,
          { kind: 'rect', x: token.x, y: token.y, w: n, h: n, style: 'invalid' },
          cssScale,
        )
      }
    },
    [doc, tokens, selectedTokenId, iconUrl, images, fog, typeNames, factions],
  )

  const drawOverlayShape = useCallback(
    (con: Konva.Context) => {
      const ctx = con._context
      const cssScale = ctx.getTransform().a / con.canvas.getPixelRatio()
      drawSelection(ctx, doc, selection, cssScale)
      for (const shape of overlay) drawOverlay(ctx, shape, cssScale)
    },
    [doc, selection, overlay],
  )
  // The background's frame in the overlay reads the store when drawn, so a new picture or
  // the toggle redraws every layer, not only the map's.
  useEffect(() => {
    stageRef.current?.batchDraw()
  }, [background, backgroundVisible])

  return (
    <div className={className} data-testid="editor-canvas">
      <div
        className="relative h-full w-full overflow-hidden bg-table"
        role="region"
        aria-label={de.editor.canvasLabel(doc.name)}
      >
        <div
          ref={surfaceRef}
          tabIndex={-1}
          className="absolute inset-0 touch-none select-none focus:outline-none"
          style={{ cursor: tool?.cursor ?? 'crosshair' }}
          data-editor-surface=""
        >
          {size && size.width > 0 && size.height > 0 && (
            <Stage ref={stageRef} width={size.width} height={size.height} listening={false}>
              <Layer listening={false}>
                <Shape sceneFunc={drawMapShape} listening={false} />
              </Layer>
              <Layer listening={false}>
                <Shape sceneFunc={drawTokenShape} listening={false} />
              </Layer>
              <Layer listening={false}>
                <Shape sceneFunc={drawOverlayShape} listening={false} />
              </Layer>
            </Stage>
          )}
        </div>
        <div className="absolute right-3 bottom-3 z-10 flex gap-2">
          <BackgroundToggle />
          <button
            type="button"
            onClick={fit}
            className="inline-flex min-h-9 items-center rounded-lg border border-line bg-panel/90 px-3 text-sm text-parchment shadow-lg shadow-black/40 hover:border-candle"
          >
            {de.board.fit}
          </button>
        </div>
      </div>
    </div>
  )
}

/** How much of the layout shows over the picture, so painting stays visible. */
const LAYOUT_OVER_PICTURE_ALPHA = 0.4
/** How much of the picture shows outside the map while it is being placed. */
const OUTSIDE_PICTURE_ALPHA = 0.35

let scratch: HTMLCanvasElement | null = null

/**
 * Draws through a scratch canvas, then lays it over at `alpha` as one sheet, so fills that
 * overlap inside the layout don't add up to darker patches.
 */
function drawTranslucent(
  ctx: CanvasRenderingContext2D,
  alpha: number,
  draw: (target: CanvasRenderingContext2D) => void,
) {
  const { width, height } = ctx.canvas
  scratch ??= document.createElement('canvas')
  if (scratch.width !== width) scratch.width = width
  if (scratch.height !== height) scratch.height = height
  const target = scratch.getContext('2d')
  if (!target) return
  target.setTransform(1, 0, 0, 1, 0, 0)
  target.clearRect(0, 0, width, height)
  target.setTransform(ctx.getTransform())
  draw(target)
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalAlpha = alpha
  ctx.drawImage(scratch, 0, 0)
  ctx.restore()
}

/** A faint line along every cell edge, void included, and a frame around the whole map. */
function drawEditorGrid(ctx: CanvasRenderingContext2D, scene: MapScene, dpr: number) {
  const m = ctx.getTransform()
  const cellPx = m.a * CELL
  const sx = (x: number) => Math.round(m.a * x * CELL + m.e) + 0.5
  const sy = (y: number) => Math.round(m.d * y * CELL + m.f) + 0.5
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  if (cellPx / dpr >= 6) {
    ctx.beginPath()
    for (let x = 1; x < scene.width; x++) {
      ctx.moveTo(sx(x), sy(0))
      ctx.lineTo(sx(x), sy(scene.height))
    }
    for (let y = 1; y < scene.height; y++) {
      ctx.moveTo(sx(0), sy(y))
      ctx.lineTo(sx(scene.width), sy(y))
    }
    ctx.strokeStyle = 'rgba(236, 230, 216, 0.12)'
    ctx.lineWidth = 1
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(236, 230, 216, 0.45)'
  ctx.lineWidth = 1
  ctx.strokeRect(sx(0), sy(0), sx(scene.width) - sx(0), sy(scene.height) - sy(0))
  ctx.restore()
}

function drawOverlay(ctx: CanvasRenderingContext2D, shape: Overlay, cssScale: number) {
  if (shape.kind === 'labels') {
    drawCellLabels(ctx, shape.items, cssScale)
    return
  }
  if (shape.kind === 'custom') {
    shape.draw(ctx, cssScale)
    return
  }
  const colors = OVERLAY_COLORS[shape.style]
  ctx.save()
  ctx.fillStyle = colors.fill
  ctx.strokeStyle = colors.stroke
  ctx.lineWidth = 2 / cssScale
  if (shape.kind === 'rect') {
    ctx.fillRect(shape.x * CELL, shape.y * CELL, shape.w * CELL, shape.h * CELL)
    ctx.strokeRect(shape.x * CELL, shape.y * CELL, shape.w * CELL, shape.h * CELL)
  } else {
    ctx.beginPath()
    for (const cell of shape.cells) ctx.rect(cell.x * CELL, cell.y * CELL, CELL, CELL)
    ctx.fill()
    if (shape.cells.length <= 64) ctx.stroke()
  }
  ctx.restore()
}

/** Texts centred in cells, in a fixed screen size; left out while cells are too small. */
function drawCellLabels(
  ctx: CanvasRenderingContext2D,
  items: readonly { x: number; y: number; text: string }[],
  cssScale: number,
) {
  if (CELL * cssScale < 28) return
  ctx.save()
  ctx.font = `600 ${11 / cssScale}px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'
  ctx.lineWidth = 3 / cssScale
  ctx.strokeStyle = 'rgba(14, 15, 19, 0.85)'
  ctx.fillStyle = '#ece6d8'
  for (const item of items) {
    const cx = (item.x + 0.5) * CELL
    const cy = (item.y + 0.5) * CELL
    ctx.strokeText(item.text, cx, cy)
    ctx.fillText(item.text, cx, cy)
  }
  ctx.restore()
}

function drawSelection(
  ctx: CanvasRenderingContext2D,
  doc: EditorMap,
  selection: Selection | null,
  cssScale: number,
) {
  if (!selection) return
  if (selection.kind === 'feature') {
    const f = doc.layout.features.find((item) => item.id === selection.id)
    if (f)
      drawOverlay(ctx, { kind: 'rect', x: f.x, y: f.y, w: f.w, h: f.h, style: 'select' }, cssScale)
    return
  }
  const entrance = doc.layout.entrances.find((item) => item.id === selection.id)
  if (entrance) {
    const cells = entrance.cells.map(([x = 0, y = 0]) => ({ x, y }))
    drawOverlay(ctx, { kind: 'cells', cells, style: 'select' }, cssScale)
  }
}
