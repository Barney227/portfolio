import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { DITHER_MS, ditherMaskFrames, warmDitherFrames } from '../lib/dither'

/** What the visitor picked. 'system' follows the device setting. */
export type ThemePref = 'system' | 'light' | 'dark'
/** What is actually shown. */
export type Theme = 'light' | 'dark'

/** Fallback crossfade when view transitions are unsupported. */
const FADE_MS = 500
const KEY = 'theme'

const root = document.documentElement
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const shown = (): Theme => (root.dataset.theme === 'light' ? 'light' : 'dark')
const resolve = (p: ThemePref): Theme => (p === 'system' ? (darkQuery.matches ? 'dark' : 'light') : p)

function readPref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'light' || v === 'dark' || v === 'system') return v
  } catch {
    /* storage unavailable */
  }
  return 'system'
}

type ClickLike = { clientX: number; clientY: number; currentTarget: EventTarget | null }

/** Switches the page to `next`, animating when the colours actually change. */
function paint(next: Theme, commit: () => void) {
  const apply = () => {
    root.dataset.theme = next
    flushSync(commit)
  }
  if (next === shown() || reducedMotion()) return apply()

  // Fallback: smooth colour crossfade.
  if (!document.startViewTransition) {
    root.classList.add('theme-fade')
    apply()
    window.setTimeout(() => root.classList.remove('theme-fade'), FADE_MS + 20)
    return
  }

  // Dither: the new theme appears dot by dot from the top down (see lib/dither.ts).
  const frames = ditherMaskFrames()
  root.classList.add('theme-switching')
  const vt = document.startViewTransition(apply)
  vt.ready
    .then(() => {
      root.animate(frames, { duration: DITHER_MS, pseudoElement: '::view-transition-new(root)' })
    })
    .catch(() => {})
  vt.finished.finally(() => root.classList.remove('theme-switching'))
}

export function useTheme() {
  const [pref, setPrefState] = useState<ThemePref>(readPref)

  // Keep the theme-switch frames ready for the current screen size.
  useEffect(() => {
    let t = 0
    const onResize = () => {
      clearTimeout(t)
      t = window.setTimeout(warmDitherFrames, 400)
    }
    window.addEventListener('resize', onResize)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Persist the choice.
  useEffect(() => {
    try {
      localStorage.setItem(KEY, pref)
    } catch {
      /* storage unavailable */
    }
    root.dataset.theme = resolve(pref)
  }, [pref])

  // While on "system", follow device changes live.
  useEffect(() => {
    if (pref !== 'system') return
    const onChange = () => paint(resolve('system'), () => {})
    darkQuery.addEventListener('change', onChange)
    return () => darkQuery.removeEventListener('change', onChange)
  }, [pref])

  const setPref = useCallback((p: ThemePref, _ev?: ClickLike) => {
    paint(resolve(p), () => setPrefState(p))
  }, [])

  return { pref, setPref }
}
