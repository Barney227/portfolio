import { useRef } from 'react'
import { portrait } from '../../portrait.config'
import { usePupilTracking } from '../../hooks/usePupilTracking'

/**
 * Halftone artwork (CSS mask, tinted by the theme text color) with eye layers
 * drawn in the same coordinate system. Eye layers are hidden from assistive tech.
 */
export default function Portrait() {
  const svgRef = useRef<SVGSVGElement>(null)
  usePupilTracking(svgRef)
  const { width, height } = portrait.viewBox

  return (
    <div
      role={portrait.decorative ? undefined : 'img'}
      aria-label={portrait.decorative ? undefined : portrait.alt}
      aria-hidden={portrait.decorative || undefined}
      className="relative mx-auto w-full max-w-[320px] md:max-w-none"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: 'var(--text)',
          WebkitMaskImage: `url("${portrait.src}")`,
          maskImage: `url("${portrait.src}")`,
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
      />
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        {portrait.eyes.map((e, i) => (
          <g key={i}>
            <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} fill="var(--canvas)" stroke="var(--text)" strokeWidth="2" />
            <circle
              data-pupil
              cx={e.cx}
              cy={e.cy}
              r={portrait.pupilRadius}
              fill="var(--text)"
              style={{ transition: 'transform 150ms ease-out' }}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
