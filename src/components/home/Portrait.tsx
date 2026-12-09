import { portrait } from '../../portrait.config'
import { profile } from '../../content'

/**
 * Profile photo with its background cut out, so it sits directly on the page.
 * A soft glow behind it (tinted by the theme's text colour) adds depth in both
 * themes; an optional status badge sits over the faded bottom edge.
 */
export default function Portrait() {
  const maskStyle = portrait.mask
    ? {
        WebkitMaskImage: `url("${portrait.mask}")`,
        maskImage: `url("${portrait.mask}")`,
        WebkitMaskSize: '100% 100%',
        maskSize: '100% 100%',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
      }
    : undefined

  return (
    <div className="portrait-in relative mx-auto w-full max-w-[320px] md:max-w-none">
      {/* glow: brightest behind the head, fading out before the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[4%] top-[2%] bottom-[18%] rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklab, var(--text) 11%, transparent), color-mix(in oklab, var(--text) 4%, transparent) 60%, transparent)',
        }}
      />
      <img
        src={portrait.src}
        alt={portrait.alt}
        width={portrait.width}
        height={portrait.height}
        decoding="async"
        fetchPriority="high"
        className="relative block h-auto w-full"
        style={maskStyle}
      />
      {profile.status && (
        <p className="absolute bottom-[5%] left-1/2 m-0 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-rule bg-surface/90 px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-sm backdrop-blur-sm">
          <span className="status-dot h-2 w-2 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
          {profile.status}
        </p>
      )}
    </div>
  )
}
