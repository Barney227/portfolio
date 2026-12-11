/**
 * Loading screen (#boot in index.html). It stays up until the fonts are ready and a
 * short minimum time has passed, so the kurt.dev typing and the bar can finish, then
 * fades out. `bootDone` resolves when it starts fading, which is the cue for the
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
  const min = reduced() ? 350 : MIN_MS
  let done = false
  const finish = () => {
    if (done) return
    done = true
    el.classList.add('b-out')
    document.documentElement.classList.remove('is-booting')
    resolve()
    window.setTimeout(() => el.remove(), 600)
  }
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()
  fontsReady.then(() => window.setTimeout(finish, Math.max(0, min - (Date.now() - started))))
  window.setTimeout(finish, MAX_MS)
})
