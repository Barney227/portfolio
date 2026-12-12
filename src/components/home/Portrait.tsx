import { useCallback, useState, type CSSProperties } from 'react'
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
 * PixelReveal hands off to the original image after its one-time entrance.
 */
export default function Portrait() {
  const [shown, setShown] = useState(() => !pixelRevealPending())
  const showPhoto = useCallback(() => setShown(true), [])
  return (
    <div className={`portrait relative w-fit ${profile.status ? 'pb-5' : ''}`}>
      {!shown && <span className="avatar-ring" aria-hidden="true" />}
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
        {!shown && <PixelReveal src={portrait.src} mask={portrait.mask} onDone={showPhoto} />}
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
