import { useEffect, type RefObject } from 'react'
import { portrait } from '../portrait.config'

/**
 * Moves each pupil toward the mouse pointer, clamped to its eye opening.
 * Disabled for touch/pen input and when reduced motion is requested.
 * Listeners and the animation frame are cleaned up on unmount.
 */
export function usePupilTracking(root: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const svg = root.current
    if (!svg) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pupils = Array.from(svg.querySelectorAll<SVGElement>('[data-pupil]'))
    let frame = 0
    let pending: { x: number; y: number } | null = null

    const apply = (target: { x: number; y: number } | null) => {
      const box = svg.getBoundingClientRect()
      const scale = box.width / portrait.viewBox.width
      pupils.forEach((p, i) => {
        const eye = portrait.eyes[i]
        let dx = 0
        let dy = 0
        if (target && scale > 0) {
          const vx = (target.x - (box.left + eye.cx * scale)) / scale
          const vy = (target.y - (box.top + eye.cy * scale)) / scale
          const dist = Math.hypot(vx, vy) || 1
          const ease = Math.min(1, dist / 160) // gentle: full travel only at a distance
          const maxX = Math.max(0, eye.rx - portrait.pupilRadius) * portrait.travel
          const maxY = Math.max(0, eye.ry - portrait.pupilRadius) * portrait.travel
          dx = (vx / dist) * maxX * ease
          dy = (vy / dist) * maxY * ease
        }
        p.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`
      })
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pending = { x: e.clientX, y: e.clientY }
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          apply(pending)
        })
      }
    }
    const rest = () => {
      pending = null
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      apply(null)
    }
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) rest()
    }

    const attach = () => {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('mouseleave', onLeave)
      window.addEventListener('blur', rest)
    }
    const detach = () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', rest)
      rest()
    }
    const sync = () => (reduce.matches ? detach() : attach())
    sync()
    reduce.addEventListener('change', sync)
    return () => {
      reduce.removeEventListener('change', sync)
      detach()
    }
  }, [root])
}
