import type { MoshSource } from '@/lib/moshEngine'
import {
  START_MAX_DELTA,
  START_MIN_DELTA,
  createMoshEngine,
  moshDisabled,
} from '@/lib/moshEngine'
import { useEffect } from 'react'

const PAD = 56

type Item = {
  canvas: HTMLCanvasElement
  engine: ReturnType<typeof createMoshEngine>
}

/**
 * Datamosh trails for titles marked `data-mosh-text`.
 *
 * Live text can't be smeared, so when a burst starts the title is redrawn
 * word by word into a canvas laid exactly over it (same font, colour and
 * position, measured from the real layout). The real text is hidden while the
 * canvas smears, then shown again once the canvas has resolved back to it.
 * The DOM text never changes, so reading, selection and screen readers are
 * unaffected.
 */
export default function TextMosh() {
  useEffect(() => {
    if (moshDisabled()) return

    const items = new Map<HTMLElement, Item>()
    let lastY = window.scrollY

    /** Rasterises the element's text into a canvas the size of `box` (CSS px). */
    const rasterise = (el: HTMLElement, box: DOMRect, res: number) => {
      const raster = document.createElement('canvas')
      raster.width = Math.round(box.width * res)
      raster.height = Math.round(box.height * res)
      const ctx = raster.getContext('2d')
      if (!ctx) return raster
      ctx.scale(res, res)
      ctx.translate(-box.left, -box.top)
      ctx.textBaseline = 'alphabetic'

      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      const range = document.createRange()
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement
        if (!parent) continue
        const style = getComputedStyle(parent)
        ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
        ctx.letterSpacing =
          style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
        ctx.fillStyle = style.color
        const upper = style.textTransform === 'uppercase'
        const text = node.textContent ?? ''
        for (const match of text.matchAll(/\S+/g)) {
          range.setStart(node, match.index)
          range.setEnd(node, match.index + match[0].length)
          const rect = range.getClientRects()[0]
          if (!rect) continue
          const word = upper ? match[0].toUpperCase() : match[0]
          const m = ctx.measureText(word)
          const asc = m.fontBoundingBoxAscent
          const desc = m.fontBoundingBoxDescent
          // Center the font's box in the measured glyph box, then sit on its baseline.
          const y = rect.top + (rect.height - (asc + desc)) / 2 + asc
          ctx.fillText(word, rect.left, y)
        }
      }
      return raster
    }

    const begin = (el: HTMLElement, item: Item) => {
      const r = el.getBoundingClientRect()
      const box = new DOMRect(
        r.left - PAD,
        r.top - PAD,
        r.width + PAD * 2,
        r.height + PAD * 2,
      )
      const res = item.engine.res
      const raster = rasterise(el, box, res)
      const source: MoshSource = (ctx, x, y, w, h) => {
        ctx.drawImage(raster, x, y, w, h, x, y, w, h)
      }

      const { canvas } = item
      canvas.style.left = `${box.left + window.scrollX}px`
      canvas.style.top = `${box.top + window.scrollY}px`
      canvas.style.width = `${box.width}px`
      canvas.style.height = `${box.height}px`
      if (!item.engine.start(box.width, box.height, source)) return false
      canvas.hidden = false
      el.style.color = 'transparent'
      return true
    }

    const itemFor = (el: HTMLElement) => {
      let item = items.get(el)
      if (item) return item
      const canvas = document.createElement('canvas')
      canvas.className = 'text-mosh'
      canvas.setAttribute('aria-hidden', 'true')
      canvas.hidden = true
      document.body.appendChild(canvas)
      const engine = createMoshEngine(canvas, {
        // Full device resolution so the swap with the real text is seamless.
        res: Math.min(2, window.devicePixelRatio || 1),
        blockCss: 16,
        // Titles smear less than photos so they stay recognisable mid-scroll.
        intensity: 0.45,
        onStop: () => {
          canvas.hidden = true
          el.style.color = ''
        },
      })
      item = { canvas, engine }
      items.set(el, item)
      return item
    }

    // Track which titles are on screen without measuring them on every scroll event.
    const visible = new Set<HTMLElement>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement
        if (entry.isIntersecting) {
          visible.add(el)
        } else {
          visible.delete(el)
          items.get(el)?.engine.stop()
        }
      })
    })
    document
      .querySelectorAll<HTMLElement>('[data-mosh-text]')
      .forEach((el) => observer.observe(el))

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY
      lastY = y
      const size = Math.abs(delta)
      visible.forEach((el) => {
        const item = items.get(el)
        if (item?.engine.active) {
          item.engine.push(delta)
        } else if (size > START_MIN_DELTA && size <= START_MAX_DELTA) {
          const next = itemFor(el)
          if (begin(el, next)) next.engine.push(delta)
        }
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      items.forEach(({ canvas, engine }, el) => {
        engine.stop()
        canvas.remove()
        el.style.color = ''
      })
    }
  }, [])

  return null
}
