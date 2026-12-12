import { useEffect, useState, type CSSProperties } from 'react'
import { portrait } from '../../portrait.config'
import { profile } from '../../content'

const mask: CSSProperties & { '--portrait-src': string } = {
  '--portrait-src': `url("${portrait.src}")`,
  WebkitMaskImage: `url(${portrait.mask})`,
  maskImage: `url(${portrait.mask})`,
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
}

// Returning from another page should show the finished portrait immediately.
let visited = false

export default function Portrait() {
  const [enter] = useState(() => !visited)
  useEffect(() => {
    visited = true
  }, [])

  return (
    <div className={`portrait relative w-fit ${profile.status ? 'pb-5' : ''}`} data-enter={enter || undefined}>
      <div className="avatar relative aspect-square w-[220px] overflow-hidden rounded-full min-[420px]:w-[250px] md:w-[290px] lg:w-[300px] xl:w-[340px]">
        <div className="avatar-photo absolute inset-0" style={mask}>
          <img
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.size}
            height={portrait.size}
            decoding="async"
            fetchPriority="high"
            className="h-full w-full"
          />
        </div>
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
