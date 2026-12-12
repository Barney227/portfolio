import { useId, useState } from 'react'
import { cloudLabel } from '../../content'

/** A tiny pixel scene. The laptop opens on the first press and packs away on the next. */
export default function CodingCloud() {
  const [typing, setTyping] = useState(false)
  const dots = useId()
  return (
    <button
      type="button"
      aria-label={cloudLabel}
      aria-pressed={typing}
      title={cloudLabel}
      onClick={() => setTyping((value) => !value)}
      className="coding-cloud shrink-0 cursor-pointer rounded-lg"
    >
      <svg viewBox="0 0 44 28" aria-hidden="true" shapeRendering="crispEdges">
        <defs>
          <pattern id={dots} width="2" height="2" patternUnits="userSpaceOnUse">
            <path fill="#fff" fillOpacity=".48" d="M0 0h1v1H0z" />
          </pattern>
        </defs>

        <g className="cloud-float">
          <g className="cloud-face">
            <path fill="#6496c8" d="M12 14h2v-2h3V9h2V7h3V6h7v2h3v3h4v2h2v2h2v6h-2v2H14v-2h-2z" />
            <path fill="#a5d7fb" d="M12 14h2v-2h3V9h2V7h3V6h7v2h3v3h4v2h2v2h1v4h-2v2H15v-1h-3z" />
            <path fill={`url(#${dots})`} d="M12 17h4v2h5v1h10v-2h5v-4h2v2h2v5h-2v2H14v-2h-2z" />
            <path fill="#e1f4ff" d="M14 12h3v1h-3zM17 9h2v3h-2zM19 7h3v2h-3zM22 6h7v1h-7zM32 11h4v1h-4z" />
            <g className="cloud-gaze">
              <path className="cloud-eyes" fill="#182c45" d="M20 13h2v4h-2zM29 13h2v4h-2z" />
              <path fill="#355778" d="M24 17h3v1h-3z" />
              <path fill="#f5babc" d="M17 17h3v1h-3zM31 17h3v1h-3z" />
            </g>
          </g>
        </g>

        <g className="cloud-stars" fill="currentColor">
          <path d="M9 7h1v2h2v1h-2v2H9v-2H7V9h2zM36 6h1v1h-1z" />
        </g>
        <g className="cloud-computer">
          <path fill="#61768f" d="M7 22h21v2H7z" />
          <path fill="#dfeaf5" d="M7 22h21v1H7z" />
          <g className="cloud-hands" fill="#a5d7fb" stroke="#5483b4" strokeWidth=".65">
            <path d="M14 20h3v-1h3v2h-2v1h-4z" />
            <path d="M21 20h3v-1h3v2h-2v1h-4z" />
          </g>
          <g className="cloud-lid">
            <path fill="#8296b0" d="M2 13h12v2h1v3h1v3h1v2H5v-2H4v-3H3v-3H2z" />
            <path fill="#d6e1eb" d="M2 13h12v2h1v3h1v3h1v1H6v-2H5v-3H4v-2H2z" />
            <path fill="#69819d" d="M9 16h1v1h1v1h-1v1H9v-1H8v-1h1z" />
          </g>
          <g className="cloud-code" fill="currentColor">
            <path d="M5 8h1v1H5zM4 9h1v1H4zM5 10h1v1H5z" />
            <path d="M9 7h1v2H9zM8 9h1v2H8zM7 11h1v1H7z" />
            <path d="M11 8h1v1h-1zM12 9h1v1h-1zM11 10h1v1h-1z" />
          </g>
        </g>
      </svg>
    </button>
  )
}
