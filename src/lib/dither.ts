/**
 * Fine "dither" transition shared by the opening reveal and the theme switch.
 * The screen is split into tiny square dots; each dot gets a moment (0..1) at which
 * it flips, mostly by its row (so the change sweeps from top to bottom) plus some
 * randomness (so the edge is grainy rather than a straight line).
 */
export const DITHER_PX = 3
export const DITHER_MS = 1000
const BY_ROW = 0.72 // the rest is random

/** Ease in and out: slow start, quick middle, slow finish. */
export const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

/** When each dot flips, row by row, for a grid of cols × rows. */
export function thresholds(cols: number, rows: number) {
  const out = new Float32Array(cols * rows)
  for (let i = 0; i < out.length; i++) out[i] = (Math.floor(i / cols) / rows) * BY_ROW + Math.random() * (1 - BY_ROW)
  return out
}

/** Viewport size in dots. */
export const grid = () => ({ cols: Math.ceil(innerWidth / DITHER_PX), rows: Math.ceil(innerHeight / DITHER_PX) })

/**
 * Opening reveal: covers the screen with `color`, then clears it dot by dot from the
 * top down, showing the page underneath. Resolves when done.
 */
export function ditherReveal(color: string): Promise<void> {
  return new Promise((resolve) => {
    const { cols, rows } = grid()
    const canvas = document.createElement('canvas')
    canvas.width = cols
    canvas.height = rows
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.cssText =
      'position:fixed;top:0;left:0;z-index:100;pointer-events:none;image-rendering:pixelated;' +
      `width:${cols * DITHER_PX}px;height:${rows * DITHER_PX}px`
    document.body.appendChild(canvas)

    const ctx = canvas.getContext('2d')!
    const img = ctx.createImageData(cols, rows)
    const px = img.data
    const [r, g, b] = (color.match(/\d+/g) ?? ['17', '17', '17']).map(Number)
    for (let i = 0; i < cols * rows; i++) {
      px[4 * i] = r
      px[4 * i + 1] = g
      px[4 * i + 2] = b
      px[4 * i + 3] = 255
    }
    ctx.putImageData(img, 0, 0)

    const at = thresholds(cols, rows)
    const t0 = performance.now()
    const frame = (t: number) => {
      const p = Math.min(1, (t - t0) / DITHER_MS)
      const cut = ease(p) * 1.02
      for (let i = 0; i < at.length; i++) px[4 * i + 3] = at[i] < cut ? 0 : 255
      ctx.putImageData(img, 0, 0)
      if (p < 1) requestAnimationFrame(frame)
      else {
        canvas.remove()
        resolve()
      }
    }
    requestAnimationFrame(frame)
  })
}

/**
 * Theme switch: keyframes of mask images for ::view-transition-new(root), so the new
 * theme appears dot by dot from the top down over the old one.
 *
 * Making the frames takes a few hundred ms on a big screen, so they are made ahead of
 * time, one frame per idle moment (warmDitherFrames), and cached per viewport size.
 */
const STEPS = 24
type Cache = { key: string; frames: Keyframe[]; maker: (s: number) => Keyframe }
let cache: Cache | null = null

function maker() {
  const { cols, rows } = grid()
  const key = `${cols}x${rows}`
  if (cache?.key === key) return cache
  const canvas = document.createElement('canvas')
  canvas.width = cols
  canvas.height = rows
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(cols, rows)
  const px = img.data
  const at = thresholds(cols, rows)
  const size = `${cols * DITHER_PX}px ${rows * DITHER_PX}px`
  const make = (s: number): Keyframe => {
    const cut = ease(s / STEPS) * 1.02
    for (let i = 0; i < at.length; i++) px[4 * i + 3] = at[i] < cut ? 255 : 0
    ctx.putImageData(img, 0, 0)
    const url = `url(${canvas.toDataURL()})`
    return { maskImage: url, WebkitMaskImage: url, maskSize: size, WebkitMaskSize: size, maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' } as Keyframe
  }
  cache = { key, frames: [], maker: make }
  return cache
}

/** All frames for the current viewport, making any that are missing now. */
export function ditherMaskFrames(): Keyframe[] {
  const c = maker()
  while (c.frames.length <= STEPS) c.frames.push(c.maker(c.frames.length))
  return c.frames
}

/** Makes the frames in the background, one per idle moment. Call again after a resize. */
export function warmDitherFrames() {
  const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 50))
  const step = () => {
    const c = maker()
    if (c.frames.length > STEPS) return
    c.frames.push(c.maker(c.frames.length))
    idle(step)
  }
  idle(step)
}
