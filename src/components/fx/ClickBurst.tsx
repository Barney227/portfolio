import { useEffect } from 'react'

/** Number of sparks per click, spread evenly around the pointer. */
const SPARKS = 6

/**
 * Small tactile touch: every mouse click sends a few short sparks and a thin
 * ring out from the pointer. Ink colour only, gone in about 0.45s.
 * Off for touch, pen and reduced motion.
 */
export default function ClickBurst() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || reduced.matches) return
      const burst = document.createElement('div')
      burst.className = 'click-burst'
      burst.setAttribute('aria-hidden', 'true')
      burst.style.left = `${e.clientX}px`
      burst.style.top = `${e.clientY}px`
      const turn = Math.random() * 60 // a little different each click
      for (let i = 0; i < SPARKS; i++) {
        const s = document.createElement('i')
        s.style.setProperty('--a', `${turn + (360 / SPARKS) * i}deg`)
        burst.append(s)
      }
      document.body.append(burst)
      window.setTimeout(() => burst.remove(), 500)
    }
    window.addEventListener('pointerdown', onDown)
    return () => window.removeEventListener('pointerdown', onDown)
  }, [])
  return null
}
