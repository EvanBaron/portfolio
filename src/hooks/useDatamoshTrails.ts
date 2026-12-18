import type { RefObject } from 'react'
import { useEffect } from 'react'
import {
  START_MAX_DELTA,
  START_MIN_DELTA,
  createMoshEngine,
  moshDisabled,
} from '@/lib/moshEngine'

/**
 * Datamosh pixel trails on a scene photo during fast scrolls.
 * The canvas carries the same `.scene-bg` class as the photo, so it inherits
 * its position, filter and parallax; here we only reproduce object-fit: cover.
 * It stays `hidden` (out of rendering entirely) between bursts, so all
 * measuring goes through the photo, which has the same box.
 */
export function useDatamoshTrails(
  imgRef: RefObject<HTMLImageElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const img = imgRef.current
    const canvas = canvasRef.current
    if (!enabled || !img || !canvas || moshDisabled()) return

    // Half resolution reads like low-bitrate video and quarters the work.
    const engine = createMoshEngine(canvas, {
      res: 0.5,
      blockCss: 32,
      opaque: true,
      onStop: () => {
        canvas.hidden = true
      },
    })

    /** object-fit: cover, computed for a canvas of w x h pixels. */
    const coverSource = (w: number, h: number) => {
      const iw = img.naturalWidth
      const ih = img.naturalHeight
      const scale = Math.max(w / iw, h / ih)
      const [px, py] = getComputedStyle(img)
        .objectPosition.split(' ')
        .map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5))
      const offX = (w - iw * scale) * px
      const offY = (h - ih * scale) * py
      // A CSS filter re-applied to a canvas that changes every frame is costly,
      // so a plain brightness() is baked into the drawing instead (a black wash
      // at 1 - brightness gives the same pixels) and the canvas filter is dropped.
      const filter = getComputedStyle(img).filter
      const bright = /^brightness\(([\d.]+)\)$/.exec(filter)
      const dim = bright ? 1 - parseFloat(bright[1]) : 0
      canvas.style.filter = bright ? 'none' : ''
      return (
        ctx: CanvasRenderingContext2D,
        x: number,
        y: number,
        rw: number,
        rh: number,
      ) => {
        ctx.drawImage(
          img,
          (x - offX) / scale,
          (y - offY) / scale,
          rw / scale,
          rh / scale,
          x,
          y,
          rw,
          rh,
        )
        if (dim > 0) {
          ctx.fillStyle = `rgba(0, 0, 0, ${dim})`
          ctx.fillRect(x, y, rw, rh)
        }
      }
    }

    let inView = false
    let lastY = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY
      lastY = y
      if (!inView) return
      if (!engine.active) {
        const size = Math.abs(delta)
        if (size <= START_MIN_DELTA || size > START_MAX_DELTA) return
        if (!img.complete || !img.naturalWidth) return
        const cw = img.clientWidth
        const ch = img.clientHeight
        const source = coverSource(
          Math.round(cw * engine.res),
          Math.round(ch * engine.res),
        )
        if (!engine.start(cw, ch, source)) return
        canvas.hidden = false
      }
      engine.push(delta)
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (!inView) engine.stop()
    })
    observer.observe(img)

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      engine.stop()
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [imgRef, canvasRef, enabled])
}
