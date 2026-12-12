import { ditherReveal, warmDitherFrames } from './lib/dither'

/**
 * Loading screen (#boot in index.html). It stays up until the fonts are ready and a
 * short minimum time has passed, so the kurt.dev typing and the bar can finish, then
 * dissolves into fine dots from the top down (ditherReveal). `bootDone` resolves when it starts fading, which is the cue for the
 * page's entrance animations (they are paused while `html.is-booting` is set).
 */
const MIN_MS = 1250
const MAX_MS = 4000

declare global {
  interface Window {
    __bootStart?: number
  }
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
  let returning = false
  try {
    returning = localStorage.getItem('portfolio-visited') === '1'
    localStorage.setItem('portfolio-visited', '1')
  } catch { /* Storage is optional. */ }
  const min = returning || reduced() ? 0 : MIN_MS
  let done = false
  const finish = () => {
    if (done) return
    done = true
    if (reduced() || returning) {
      el.classList.add('b-out')
      document.documentElement.classList.remove('is-booting')
      resolve()
      if (returning && !reduced()) warmDitherFrames()
      window.setTimeout(() => el.remove(), 600)
      return
    }
    // kurt.dev fades out first, then the screen dissolves into fine dots from the top down
    el.classList.add('b-leave')
    window.setTimeout(() => {
      ditherReveal(getComputedStyle(el).backgroundColor).then(warmDitherFrames)
      el.remove()
      document.documentElement.classList.remove('is-booting')
      resolve()
    }, 260)
  }
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()
  fontsReady.then(() => window.setTimeout(finish, Math.max(0, min - (Date.now() - started))))
  window.setTimeout(finish, MAX_MS)
})
