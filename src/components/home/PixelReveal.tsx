import { useEffect, useRef, useState } from 'react'
import { bootDone } from '../../boot'

/**
 * Pixel fade-in for the portrait. Draws the cut-out photo on a canvas as big square
 * pixels that pop in one by one in random order, then the pixels get smaller step by
 * step until the photo is sharp, and the real <img> takes over.
 *
 * Runs once per page load, after the loading screen. Skipped with reduced motion.
 */
const START = 14 // pixels across in the first, coarsest stage
const STEPS = [20, 30, 44, 64, 96, 140] // finer stages after the dissolve
const DISSOLVE_MS = 520
const STEP_MS = 75

let played = false // only on the first visit to Home in this page load

/** True when the reveal is still going to play, so the real photo should start hidden. */
export const pixelRevealPending = () =>
  !played && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })

export default function PixelReveal({ src, mask, onDone }: { src: string; mask: string; onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [state, setState] = useState<'run' | 'fade' | 'gone'>(() => (played ? 'gone' : 'run'))

  useEffect(() => {
    if (state !== 'run') {
      onDone()
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      played = true
      setState('gone')
      return
    }
    let cancelled = false
    let raf = 0
    const timers: number[] = []

    ;(async () => {
      try {
        const [photo, cut] = await Promise.all([load(src), load(mask)])
        await bootDone
        if (cancelled || !canvas.current) return
        played = true

        // full-size cut-out: the photo kept only where the mask is opaque
        const size = Math.min(photo.naturalWidth, photo.naturalHeight)
        const full = document.createElement('canvas')
        full.width = full.height = size
        const f = full.getContext('2d')!
        f.drawImage(photo, 0, 0, size, size)
        f.globalCompositeOperation = 'destination-in'
        f.drawImage(cut, 0, 0, size, size)

        // the cut-out shrunk to n×n: one canvas pixel per big on-screen pixel
        const shrink = (n: number) => {
          const c = document.createElement('canvas')
          c.width = c.height = n
          const g = c.getContext('2d')!
          g.imageSmoothingQuality = 'high'
          g.drawImage(full, 0, 0, n, n)
          return c
        }

        const out = canvas.current
        const ctx = out.getContext('2d')!
        ctx.imageSmoothingEnabled = false

        // 1) dissolve: coarse pixels appear in random order
        out.width = out.height = START
        const coarse = shrink(START)
        const cells = Array.from({ length: START * START }, (_, i) => i).sort(() => Math.random() - 0.5)
        const t0 = performance.now()
        let shown = 0
        await new Promise<void>((resolve) => {
          const frame = (t: number) => {
            if (cancelled) return resolve()
            const want = Math.min(cells.length, Math.ceil(((t - t0) / DISSOLVE_MS) * cells.length))
            for (; shown < want; shown++) {
              const x = cells[shown] % START
              const y = Math.floor(cells[shown] / START)
              ctx.drawImage(coarse, x, y, 1, 1, x, y, 1, 1)
            }
            if (shown < cells.length) raf = requestAnimationFrame(frame)
            else resolve()
          }
          raf = requestAnimationFrame(frame)
        })

        // 2) sharpen: smaller and smaller pixels
        for (const n of STEPS) {
          await new Promise((r) => timers.push(window.setTimeout(r, STEP_MS)))
          if (cancelled) return
          out.width = out.height = n
          ctx.imageSmoothingEnabled = false
          ctx.drawImage(shrink(n), 0, 0)
        }
        await new Promise((r) => timers.push(window.setTimeout(r, STEP_MS)))
        if (cancelled) return

        // 3) hand over to the real image
        onDone()
        setState('fade')
        timers.push(window.setTimeout(() => !cancelled && setState('gone'), 260))
      } catch {
        if (!cancelled) {
          played = true
          setState('gone')
        }
      }
    })()

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (state === 'gone') return null
  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      width={1}
      height={1}
      className={`pixel-reveal absolute inset-0 h-full w-full ${state === 'fade' ? 'opacity-0' : ''}`}
    />
  )
}
