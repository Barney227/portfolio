import { useState, type CSSProperties } from 'react'
import { portrait } from '../../portrait.config'
import { profile } from '../../content'
import PixelReveal, { pixelRevealPending } from './PixelReveal'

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
 * Opening animation: the circle fades in and a thin ring draws around it (see
 * "Avatar entrance" in index.css), then the photo builds up from big pixels that
 * sharpen into the real image (PixelReveal). On hover the photo lifts a little.
 */
export default function Portrait() {
  const [shown, setShown] = useState(() => !pixelRevealPending())
  return (
    <div className={`portrait relative w-fit ${profile.status ? 'pb-5' : ''}`}>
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
          className={`avatar-photo absolute inset-0 h-full w-full ${shown ? '' : 'opacity-0'}`}
          style={mask}
        />
        <PixelReveal src={portrait.src} mask={portrait.mask} onDone={() => setShown(true)} />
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
