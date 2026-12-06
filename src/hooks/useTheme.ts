import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

/** What the visitor picked. 'system' follows the device setting. */
export type ThemePref = 'system' | 'light' | 'dark'
/** What is actually shown. */
export type Theme = 'light' | 'dark'

/** Theme-switch animation settings (circular reveal from the clicked control). */
const REVEAL_MS = 540
const REVEAL_EASING = 'cubic-bezier(.32,.08,.24,1)'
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

/** Where the reveal circle starts: the pointer, or the control's centre for keyboard use. */
function origin(ev?: ClickLike) {
  if (ev && (ev.clientX || ev.clientY)) return { x: ev.clientX, y: ev.clientY }
  const el = ev?.currentTarget instanceof Element ? ev.currentTarget : null
  if (el) {
    const r = el.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
  }
  return { x: innerWidth, y: 0 }
}

/** Switches the page to `next`, animating when the colours actually change. */
function paint(next: Theme, commit: () => void, ev?: ClickLike) {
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

  // Circular wipe from the click point, covering the farthest corner.
  const { x, y } = origin(ev)
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  root.classList.add('theme-switching')
  const vt = document.startViewTransition(apply)
  vt.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: REVEAL_MS, easing: REVEAL_EASING, pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {})
  vt.finished.finally(() => root.classList.remove('theme-switching'))
}

export function useTheme() {
  const [pref, setPrefState] = useState<ThemePref>(readPref)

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

  const setPref = useCallback((p: ThemePref, ev?: ClickLike) => {
    paint(resolve(p), () => setPrefState(p), ev)
  }, [])

  return { pref, setPref }
}
