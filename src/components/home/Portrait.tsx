import type { CSSProperties } from 'react'
import { portrait } from '../../portrait.config'
import { profile } from '../../content'

/** Round avatar: the cut-out photo on a soft circle, with the status badge under it. */
export default function Portrait() {
  const mask: CSSProperties = {
    WebkitMaskImage: `url("${portrait.mask}")`,
    maskImage: `url("${portrait.mask}")`,
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
  }

  return (
    <div className="rise relative w-fit pb-5" style={{ '--rise': 0 } as CSSProperties}>
      <div className="avatar relative aspect-square w-[220px] overflow-hidden rounded-full min-[420px]:w-[250px] md:w-[290px] lg:w-[300px] xl:w-[340px]">
        <img
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.size}
          height={portrait.size}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full"
          style={mask}
        />
      </div>
      {profile.status && (
        <p className="absolute bottom-0 left-1/2 m-0 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-rule bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-sm">
          <span className="status-dot h-2 w-2 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
          {profile.status}
        </p>
      )}
    </div>
  )
}
