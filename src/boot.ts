/**
 * Loading screen (#boot in index.html). It stays up until the fonts are ready and a
 * short minimum time has passed, so the kurt.dev typing and the bar can finish, then
 * breaks into pixels from the top down (pixelWipe). `bootDone` resolves when it starts fading, which is the cue for the
 * page's entrance animations (they are paused while `html.is-booting` is set).
 */
const MIN_MS = 1250
const MAX_MS = 4000

declare global {
  interface Window {
    __bootStart?: number
  }
}

/**
 * Covers the screen with squares in the loading screen's colour and clears them in a
 * wave from top to bottom (each square a little early or late, so the edge looks
 * pixelated rather than straight), revealing the page underneath.
 */
function pixelWipe(color: string) {
  const W = window.innerWidth
  const H = window.innerHeight
  const cell = W < 640 ? 22 : 30
  const cols = Math.ceil(W / cell)
  const rows = Math.ceil(H / cell)
  const DURATION = 900
  const SPREAD = 0.35 // share of the duration a square can be early or late

  const canvas = document.createElement('canvas')
  canvas.width = cols
  canvas.height = rows
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText =
    'position:fixed;top:0;left:0;z-index:100;pointer-events:none;image-rendering:pixelated;' +
    `width:${cols * cell}px;height:${rows * cell}px`
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, cols, rows)

  // when each square disappears, 0..1: mostly by row, plus some randomness
  const at = new Float32Array(cols * rows)
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) at[y * cols + x] = (y / rows) * (1 - SPREAD) + Math.random() * SPREAD
  const gone = new Uint8Array(cols * rows)

  const t0 = performance.now()
  const frame = (t: number) => {
    const p = (t - t0) / DURATION
    for (let i = 0; i < at.length; i++) {
      if (!gone[i] && at[i] <= p) {
        gone[i] = 1
        ctx.clearRect(i % cols, Math.floor(i / cols), 1, 1)
      }
    }
    if (p < 1) requestAnimationFrame(frame)
    else canvas.remove()
  }
  requestAnimationFrame(frame)
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const bootDone: Promise<void> = new Promise((resolve) => {
  const el = document.getElementById('boot')
  if (!el) {
    document.documentElement.classList.remove('is-booting')
    resolve()
    return
  }
  const started = window.__bootStart ?? Date.now()
  const min = reduced() ? 350 : MIN_MS
  let done = false
  const finish = () => {
    if (done) return
    done = true
    if (reduced()) {
      el.classList.add('b-out')
      document.documentElement.classList.remove('is-booting')
      resolve()
      window.setTimeout(() => el.remove(), 600)
      return
    }
    // kurt.dev fades out first, then the screen breaks into pixels from the top down
    el.classList.add('b-leave')
    window.setTimeout(() => {
      pixelWipe(getComputedStyle(el).backgroundColor)
      el.remove()
      document.documentElement.classList.remove('is-booting')
      resolve()
    }, 260)
  }
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()
  fontsReady.then(() => window.setTimeout(finish, Math.max(0, min - (Date.now() - started))))
  window.setTimeout(finish, MAX_MS)
})
