import { useEffect, useState } from 'react'
import { profile } from '../../content'

const format = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: profile.timeZone, hour: 'numeric', minute: '2-digit' }).format(d)

/** "Philippines · 3:42 PM": where Kurt is and his time right now, updated every minute. */
export default function LocalTime({ className = '' }: { className?: string }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    // Tick on the minute boundary, then every minute.
    let id = 0
    const t = window.setTimeout(() => {
      setNow(new Date())
      id = window.setInterval(() => setNow(new Date()), 60_000)
    }, 60_000 - (Date.now() % 60_000))
    return () => {
      window.clearTimeout(t)
      window.clearInterval(id)
    }
  }, [])
  if (!profile.location) return null
  return (
    <p className={`m-0 text-[12.5px] leading-snug text-muted ${className}`}>
      {profile.location}
      {profile.timeZone && (
        <>
          {' · '}
          <time className="tabular-nums" dateTime={now.toISOString()}>{format(now)}</time>
        </>
      )}
    </p>
  )
}
