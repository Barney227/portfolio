import { useEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { portrait } from '../../portrait.config'
import { profile } from '../../content'

const mask: CSSProperties = {
  WebkitMaskImage: `url(${portrait.mask})`,
  maskImage: `url(${portrait.mask})`,
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
}

/**
 * Round avatar: the cut-out photo on a soft circle that follows the theme
 * (light grey in light mode, dark grey in dark mode).
 *
 * Opening animation (see "Avatar entrance" in index.css): the circle pops in,
 * a thin ring draws around it, the photo rises up into the circle, then the
 * status badge slides in. On hover the photo grows a little.
 *
 * Head follow: on devices with a mouse, the photo turns and leans toward the
 * cursor (useHeadFollow), so your head "looks" where the visitor points.
 */
export default function Portrait() {
  const ref = useRef<HTMLDivElement>(null)
  useHeadFollow(ref)
  return (
    <div ref={ref} className="portrait relative w-fit pb-5">
      <svg className="avatar-ring pointer-events-none absolute -inset-[7px] bottom-[13px] h-[calc(100%-6px)] w-[calc(100%+14px)] text-rule" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="49.5" fill="none" stroke="currentColor" strokeWidth="0.6" pathLength={1} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="avatar relative aspect-square w-[220px] overflow-hidden rounded-full min-[420px]:w-[250px] md:w-[290px] lg:w-[300px] xl:w-[340px]">
        <img
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.size}
          height={portrait.size}
          decoding="async"
          fetchPriority="high"
          className="avatar-photo absolute inset-0 h-full w-full"
          style={mask}
        />
      </div>
      {profile.status && (
        <p className="avatar-badge absolute bottom-0 left-1/2 m-0 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-rule bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-sm">
          <span className="status-dot h-2 w-2 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
          {profile.status}
        </p>
      )}
    </div>
  )
}

/** How far from the avatar's centre (in avatar widths) the cursor must be for the full turn. */
const REACH = 1.6
/** Smoothing per frame (0..1): lower is lazier. */
const EASE = 0.09

/** Sets --hx / --hy (-1..1) on the element, following the cursor with easing. */
function useHeadFollow(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current
    const circle = el?.querySelector('.avatar')
    if (!el || !circle) return
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const clamp = (v: number) => Math.max(-1, Math.min(1, v))
    const tick = () => {
      x += (tx - x) * EASE
      y += (ty - y) * EASE
      el.style.setProperty('--hx', x.toFixed(4))
      el.style.setProperty('--hy', y.toFixed(4))
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0
    }
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      const r = circle.getBoundingClientRect()
      const reach = r.width * REACH
      tx = clamp((e.clientX - (r.left + r.width / 2)) / reach)
      ty = clamp((e.clientY - (r.top + r.height / 2)) / reach)
      start()
    }
    // Cursor left the window: ease back to looking straight ahead.
    const onLeave = () => {
      tx = 0
      ty = 0
      start()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [ref])
}
