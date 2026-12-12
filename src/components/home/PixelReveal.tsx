import { useEffect, useRef } from 'react'
import { bootDone } from '../../boot'

const GRID = 72
const ORBIT_MS = 860
const COLOR_MS = 620
let played = false

export const pixelRevealPending = () =>
  !played && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

async function load(src: string) {
  const img = new Image()
  img.src = src
  await img.decode()
  return img
}

const clamp = (n: number) => Math.min(1, Math.max(0, n))

/** Sample the masked photo just once. One square per cell, sized by brightness
 * like a halftone print. All coordinates below are in grid cells. */
function prepare(photo: HTMLImageElement, cut: HTMLImageElement) {
  const full = document.createElement('canvas')
  full.width = full.height = photo.naturalWidth
  const f = full.getContext('2d')!
  f.drawImage(photo, 0, 0)
  f.globalCompositeOperation = 'destination-in'
  f.drawImage(cut, 0, 0, full.width, full.height)

  const sample = document.createElement('canvas')
  sample.width = sample.height = GRID
  const g = sample.getContext('2d')!
  g.imageSmoothingQuality = 'high'
  g.drawImage(full, 0, 0, GRID, GRID)
  const pixels = g.getImageData(0, 0, GRID, GRID).data
  const dots = []
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 100) continue
    const x = (i / 4) % GRID + 0.5
    const y = Math.floor(i / 4 / GRID) + 0.5
    const luma = (pixels[i] * 0.3 + pixels[i + 1] * 0.6 + pixels[i + 2] * 0.1) / 255
    const radius = Math.hypot(x - GRID / 2, y - GRID / 2)
    dots.push({
      x, y, radius,
      angle: Math.atan2(y - GRID / 2, x - GRID / 2),
      luma,
      delay: 0.26 * radius / GRID + Math.random() * 0.2,
      spin: 1.6 + Math.random() * 2,
    })
  }
  return { full, dots }
}

function animate(canvas: HTMLCanvasElement, portrait: ReturnType<typeof prepare>, done: () => void) {
  const { full, dots } = portrait
  const ctx = canvas.getContext('2d')!
  const scale = canvas.width / GRID
  ctx.scale(scale, scale)
  let theme: string | undefined
  const start = performance.now() + 360
  let raf = 0

  function frame(now: number) {
    const ms = now - start
    if (ms >= ORBIT_MS + COLOR_MS) return done()
    raf = requestAnimationFrame(frame)
    if (ms < 0) return

    if (theme !== document.documentElement.dataset.theme) {
      theme = document.documentElement.dataset.theme
      ctx.fillStyle = getComputedStyle(canvas).color
    }
    ctx.clearRect(0, 0, GRID, GRID)
    // Pull the squares in from the rim. The centre settles before the shoulders.
    const orbit = clamp(ms / ORBIT_MS)
    const color = clamp((ms - ORBIT_MS) / COLOR_MS)
    const front = (color * color * (3 - 2 * color) * 2.15 - 0.05) * GRID
    for (const dot of dots) {
      if (dot.x + dot.y < front) continue
      const t = clamp((orbit - dot.delay) / 0.65)
      if (!t) continue
      const remaining = (1 - t) ** 3
      const r = dot.radius + (GRID / 2 - dot.radius) * remaining
      const a = dot.angle - dot.spin * remaining
      const x = GRID / 2 + Math.cos(a) * r
      const y = GRID / 2 + Math.sin(a) * r
      const ink = theme === 'light' ? 1 - dot.luma : dot.luma
      const size = (0.22 + 0.78 * ink) * Math.min(1, t * 4)
      ctx.fillRect(x - size / 2, y - size / 2, size, size)
    }

    // A stair-stepped diagonal replaces the halftone with the original cut-out.
    if (color > 0) {
      ctx.save()
      ctx.beginPath()
      for (let row = 0; row < GRID; row++) {
        const width = Math.floor(front - row)
        if (width > 0) ctx.rect(0, row, width, 1)
      }
      ctx.clip()
      ctx.drawImage(full, 0, 0, GRID, GRID)
      ctx.restore()
    }
  }
  raf = requestAnimationFrame(frame)
  return () => cancelAnimationFrame(raf)
}

export default function PixelReveal({ src, mask, onDone }: { src: string; mask: string; onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let cancelled = false
    let stop: (() => void) | undefined
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finish = () => {
      if (cancelled) return
      played = true
      onDone()
    }

    async function start() {
      const [photo, cut] = await Promise.all([load(src), load(mask), bootDone])
      if (cancelled || !canvas.current) return
      if (motion.matches) return finish()
      played = true
      stop = animate(canvas.current, prepare(photo, cut), finish)
    }
    motion.addEventListener('change', finish)
    start().catch(finish)
    return () => {
      cancelled = true
      stop?.()
      motion.removeEventListener('change', finish)
    }
  }, [src, mask, onDone])

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      width={GRID * 10}
      height={GRID * 10}
      className="pointer-events-none absolute inset-0 h-full w-full text-ink"
    />
  )
}
