import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * "Pokes this month": a shared counter visitors can bump with a 👉 button.
 * Counts are kept by Abacus (abacus.jasoncameron.dev, free, no account), one key per
 * month so the number starts fresh each month. No visitor data is sent, only the bump.
 */
const API = 'https://abacus.jasoncameron.dev'
const NAMESPACE = 'kv-portfolio-7f3a'
const monthKey = () => {
  const d = new Date()
  return `pokes-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export default function Poke({ className = '' }: { className?: string }) {
  const [count, setCount] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)
  const [pops, setPops] = useState<number[]>([])
  const btn = useRef<HTMLButtonElement>(null)
  const busy = useRef(false)

  useEffect(() => {
    let live = true
    // /info answers 200 even before the first poke of the month (value -1)
    fetch(`${API}/info/${NAMESPACE}/${monthKey()}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { value?: number }) => live && setCount(typeof d.value === 'number' ? Math.max(d.value, 0) : 0))
      .catch(() => live && setFailed(true))
    return () => {
      live = false
    }
  }, [])

  const poke = useCallback(() => {
    // the jab animation plays on every click; the count goes up right away
    const el = btn.current
    if (el) {
      el.classList.remove('is-poking')
      void el.offsetWidth
      el.classList.add('is-poking')
    }
    const id = Date.now() + Math.random()
    setPops((p) => [...p, id])
    window.setTimeout(() => setPops((p) => p.filter((x) => x !== id)), 900)
    setCount((c) => (c ?? 0) + 1)
    if (busy.current) return
    busy.current = true
    fetch(`${API}/hit/${NAMESPACE}/${monthKey()}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { value?: number }) => typeof d.value === 'number' && setCount((c) => Math.max(c ?? 0, d.value!)))
      .catch(() => {})
      .finally(() => {
        window.setTimeout(() => (busy.current = false), 400)
      })
  }, [])

  if (failed) return null
  return (
    <div className={`poke flex items-center justify-between gap-3 ${className}`}>
      <div className="min-w-0">
        <p className="m-0 text-[12.5px] leading-snug text-muted">Pokes this month</p>
        <p className="m-0 text-[15px] font-medium tabular-nums text-ink" aria-live="polite">
          {count === null ? '–' : count.toLocaleString('en-US')}
        </p>
      </div>
      <button
        ref={btn}
        type="button"
        onClick={poke}
        onAnimationEnd={(e) => e.currentTarget.classList.remove('is-poking')}
        aria-label="Poke Kurt"
        className="poke-btn glass relative flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-ink"
      >
        <span className="poke-finger" aria-hidden="true">
          👉
        </span>
        Poke
        {pops.map((id) => (
          <span key={id} className="poke-pop" aria-hidden="true">
            +1
          </span>
        ))}
      </button>
    </div>
  )
}
