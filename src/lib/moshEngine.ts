/**
 * Datamosh pixel-trail engine shared by scene photos and titles.
 *
 * While active, each tick redraws the previous frame with vertical runs of
 * macroblocks dragged along the scroll velocity at their own pace (some stay
 * stuck), so the picture smears into ragged streaks like a video that lost its
 * keyframes. A trickle of runs refreshes from the true source while moving;
 * once scrolling settles, more and more refresh until the canvas matches the
 * source again and the burst ends.
 *
 * Cost control: ticks run at ~30 fps (choppy suits the look and halves the
 * work), velocity is capped, and a burst whose own work runs long is resolved
 * early. Nothing is ever switched off for good.
 */

/** Minimum time between ticks: about 30 fps. */
const TICK_MS = 32
/** Idle ticks before the source is fully restored and the burst ends. */
const RESOLVE_TICKS = 14
/** Script time per tick (ms) that counts as too slow. */
const SLOW_TICK_MS = 12
/** Slow ticks in one burst before it is resolved early. */
const SLOW_TICKS_PER_BURST = 6
/** Velocity cap, in canvas pixels per tick. */
const MAX_VELOCITY = 40

/** Scroll distance per event that can start a burst: a real flick, not a reading scroll or a jump. */
export const START_MIN_DELTA = 7
export const START_MAX_DELTA = 160

export function moshDisabled() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Draws the true, unsmeared content of a region (canvas pixels) into ctx. */
export type MoshSource = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
) => void

type Run = { x: number; y: number; h: number; speed: number; drift: number }

type EngineOptions = {
  /** Canvas pixels per CSS pixel. */
  res: number
  /** Macroblock width in CSS pixels. */
  blockCss: number
  /** Multiplies the scroll velocity: below 1 smears less. */
  intensity?: number
  /** The source covers every pixel (photos), so the canvas can skip alpha. */
  opaque?: boolean
  onStop?: () => void
}

export function createMoshEngine(
  canvas: HTMLCanvasElement,
  { res, blockCss, intensity = 1, opaque = false, onStop }: EngineOptions,
) {
  const ctx = canvas.getContext('2d', { alpha: !opaque })
  const prev = document.createElement('canvas')
  const prevCtx = prev.getContext('2d', { alpha: !opaque })
  const block = Math.max(4, Math.round(blockCss * res))

  let width = 0
  let height = 0
  let runs: Array<Run> = []
  let source: MoshSource = () => {}
  let active = false
  let raf = 0
  let velocity = 0
  let idle = 0
  let lastTick = 0
  let slowTicks = 0

  const layout = (w: number, h: number) => {
    width = w
    height = h
    canvas.width = prev.width = w
    canvas.height = prev.height = h
    runs = []
    const cols = Math.ceil(w / block)
    const rows = Math.ceil(h / block)
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows;) {
        const len = Math.min(rows - r, 1 + Math.floor(Math.random() * 6))
        runs.push({
          x: c * block,
          y: r * block,
          h: len * block,
          speed: Math.random() < 0.3 ? 0 : 0.4 + Math.random() * 1.4,
          drift: Math.random() < 0.85 ? 0 : (Math.random() - 0.5) * 0.8,
        })
        r += len
      }
    }
  }

  const restore = (x: number, y: number, w: number, h: number) => {
    if (!ctx) return
    if (!opaque) ctx.clearRect(x, y, w, h)
    source(ctx, x, y, w, h)
  }

  const stop = () => {
    cancelAnimationFrame(raf)
    if (!active) return
    active = false
    onStop?.()
  }

  const finish = () => {
    restore(0, 0, width, height)
    stop()
  }

  const tick = (now: number) => {
    if (!ctx || !prevCtx) return
    raf = requestAnimationFrame(tick)
    if (now - lastTick < TICK_MS) return
    lastTick = now
    const t0 = performance.now()

    velocity *= 0.74
    idle = Math.abs(velocity) > 0.6 ? 0 : idle + 1
    if (idle > RESOLVE_TICKS || slowTicks > SLOW_TICKS_PER_BURST) {
      finish()
      return
    }

    if (!opaque) prevCtx.clearRect(0, 0, width, height)
    prevCtx.drawImage(canvas, 0, 0)
    for (const run of runs) {
      const my = -velocity * run.speed
      const mx = velocity * run.drift
      if (Math.abs(my) < 0.5 && Math.abs(mx) < 0.5) continue
      if (!opaque) ctx.clearRect(run.x, run.y, block, run.h)
      ctx.drawImage(
        prev,
        run.x - mx,
        run.y - my,
        block,
        run.h,
        run.x,
        run.y,
        block,
        run.h,
      )
    }

    const refresh = idle === 0 ? 0.02 : Math.min(0.5, 0.07 * idle)
    for (const run of runs) {
      if (Math.random() < refresh) restore(run.x, run.y, block, run.h)
    }

    if (performance.now() - t0 > SLOW_TICK_MS) slowTicks++
  }

  return {
    res,
    get active() {
      return active
    },
    /** Begins a burst over a canvas of the given CSS size. Returns false if it didn't start. */
    start(cssWidth: number, cssHeight: number, src: MoshSource) {
      if (active || moshDisabled() || !ctx) return false
      const w = Math.max(1, Math.round(cssWidth * res))
      const h = Math.max(1, Math.round(cssHeight * res))
      if (w !== width || h !== height) layout(w, h)
      source = src
      restore(0, 0, width, height)
      active = true
      velocity = 0
      idle = 0
      lastTick = 0
      slowTicks = 0
      raf = requestAnimationFrame(tick)
      return true
    },
    /** Feeds a scroll delta in CSS pixels. */
    push(delta: number) {
      const v = velocity * 0.5 + delta * res * intensity * 0.5
      velocity = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, v))
    },
    stop,
  }
}
