import { useState } from 'react'
import type { AboutPhoto } from '../../content'

/** How many cards stay visible on each side of the front card. */
const MAX_LEVEL = 3

/**
 * Photos fanned out like a hand of cards. Clicking the stack sends the front
 * photo to the back; the dots jump straight to a photo.
 */
export default function PhotoStack({ photos }: { photos: AboutPhoto[] }) {
  // order[0] is the photo in front
  const [order, setOrder] = useState(() => photos.map((_, i) => i))
  const n = photos.length
  if (n === 0) return null

  const front = order[0]
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  const bringToFront = (i: number) =>
    setOrder((o) => {
      const at = o.indexOf(i)
      return [...o.slice(at), ...o.slice(0, at)]
    })

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={next}
        aria-label={`Photo ${front + 1} of ${n}: ${photos[front].alt}. Show next photo`}
        className="relative block w-full cursor-pointer rounded-3xl py-4 [--card-w:200px] [--fan:22px] [overflow-x:clip] min-[480px]:[--fan:30px] md:[--card-w:220px] md:[--fan:36px]"
        style={{ height: 'calc(var(--card-w) * 1.25 + 48px)' }}
      >
        {photos.map((photo, i) => {
          const k = order.indexOf(i) // 0 = front, then alternating left/right
          const level = Math.ceil(k / 2)
          const side = k === 0 ? 0 : k % 2 === 1 ? -1 : 1
          const hidden = level > MAX_LEVEL
          return (
            <span
              key={photo.src}
              aria-hidden="true"
              className="absolute left-1/2 top-4 block overflow-hidden rounded-[20px] border-4 border-chip bg-chip shadow-[0_1px_2px_rgb(0_0_0/0.06),0_12px_32px_-8px_rgb(0_0_0/0.35)]"
              style={{
                width: 'var(--card-w)',
                aspectRatio: '4 / 5',
                zIndex: 20 - k,
                opacity: hidden ? 0 : 1,
                transform: `translateX(-50%) translateX(calc(var(--fan) * ${side * level})) translateY(${level * 6}px) rotate(${side * level * 5}deg) scale(${Math.pow(0.93, level)})`,
                transition: 'transform 750ms cubic-bezier(.22,1,.36,1), opacity 450ms',
              }}
            >
              <img
                src={photo.src}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block h-full w-full object-cover"
              />
            </span>
          )
        })}
      </button>

      {n > 1 && (
        <div className="mt-1 flex items-center gap-1.5" role="group" aria-label="Choose a photo">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => bringToFront(i)}
              aria-label={`Show photo ${i + 1} of ${n}`}
              aria-current={i === front || undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === front ? 'w-5 bg-ink' : 'w-1.5 bg-rule hover:bg-muted'
              }`}
            />
          ))}
        </div>
      )}
      <p className="meta mb-0 mt-3">Click the stack to shuffle</p>
    </div>
  )
}
