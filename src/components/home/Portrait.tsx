import { useEffect, useState, type CSSProperties } from 'react'
import { portrait } from '../../portrait.config'
import { profile } from '../../content'

/**
 * Draws a dithered (Floyd–Steinberg, few grey levels) copy of the photo into the
 * canvas. Runs once the photo has loaded; leaves the canvas empty if it fails.
 */
function useDither(img: HTMLImageElement | null, canvas: HTMLCanvasElement | null) {
  useEffect(() => {
    if (!img || !canvas) return
    const draw = () => {
      const n = portrait.ditherSize
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx || !img.naturalWidth) return
      canvas.width = n
      canvas.height = n
      ctx.drawImage(img, 0, 0, n, n)
      const data = ctx.getImageData(0, 0, n, n)
      const px = data.data
      const levels = portrait.ditherLevels
      const lum = new Float32Array(n * n)
      for (let i = 0; i < n * n; i++) {
        const l = 0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]
        lum[i] = 255 * Math.pow(l / 255, portrait.ditherGamma)
      }
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const i = y * n + x
          const old = lum[i]
          let best = levels[0]
          for (const l of levels) if (Math.abs(l - old) < Math.abs(best - old)) best = l
          const err = old - best
          if (x + 1 < n) lum[i + 1] += (err * 7) / 16
          if (y + 1 < n) {
            if (x > 0) lum[i + n - 1] += (err * 3) / 16
            lum[i + n] += (err * 5) / 16
            if (x + 1 < n) lum[i + n + 1] += err / 16
          }
          px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = best
          px[i * 4 + 3] = 255
        }
      }
      ctx.putImageData(data, 0, 0)
    }
    if (img.complete) draw()
    else img.addEventListener('load', draw, { once: true })
    return () => img.removeEventListener('load', draw)
  }, [img, canvas])
}

/**
 * Round avatar: colour photo that fades into a dithered version after a few
 * seconds, and back to colour on hover (or tap on touch screens).
 */
export default function Portrait() {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)
  const [colorOnTap, setColorOnTap] = useState(false)
  useDither(img, canvas)

  const mask: CSSProperties = {
    WebkitMaskImage: `url("${portrait.mask}")`,
    maskImage: `url("${portrait.mask}")`,
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
  }

  return (
    <div className="rise relative mx-auto w-fit pb-5" style={{ '--rise': 0 } as CSSProperties}>
      <div
        role="img"
        aria-label={portrait.alt}
        data-color={colorOnTap || undefined}
        onPointerUp={(e) => {
          if (e.pointerType !== 'mouse') setColorOnTap((v) => !v)
        }}
        className="avatar relative aspect-square w-[240px] overflow-hidden rounded-full min-[420px]:w-[280px] md:w-[300px] lg:w-[320px]"
      >
        <div className="absolute inset-0" style={mask}>
          <img
            ref={setImg}
            src={portrait.src}
            alt=""
            width={portrait.size}
            height={portrait.size}
            decoding="async"
            fetchPriority="high"
            className="avatar-color absolute inset-0 h-full w-full"
          />
          <canvas ref={setCanvas} aria-hidden="true" className="avatar-dither absolute inset-0 h-full w-full" />
        </div>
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
