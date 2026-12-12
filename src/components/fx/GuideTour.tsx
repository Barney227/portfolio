import { useEffect, useRef, useState } from 'react'
import { RotateCcw, X } from 'lucide-react'
import { href, type Route } from '../../routes'

/**
 * Guided tour on the home page: a "Kurt" cursor, like a teammate's cursor in a shared
 * design file, glides in from the right, points at parts of the site and types a short
 * note beside each one, then leaves. Purely decorative (aria-hidden, no pointer events);
 * the page stays fully usable while it runs.
 *
 * Desktop only (wide screen, mouse, motion allowed). Starts on request.
 */

type At = 'above' | 'below' | 'right'
type Step = {
  /** Elements to point at; with several, the cursor sweeps across them. */
  find?: () => Element[]
  at?: At
  text: string
  /** Scroll the first target into view first. */
  reveal?: boolean
}

const all = (sel: string) => () => Array.from(document.querySelectorAll(sel))
const nav = (route: Route) => all(`aside.sidebar a[href="${href(route)}"]`)

const STEPS: Step[] = [
  { find: all('#profile-name'), at: 'above', text: 'Hi! I’m Kurt, welcome to my portfolio! 👋' },
  { find: all('main a[download][href$=".pdf"]'), at: 'below', text: 'Grab my résumé here (PDF).' },
  { find: all('main .ai-tool'), at: 'below', text: 'The AI tools I build with.' },
  { find: all('section[aria-label="Highlights"] li'), at: 'below', reveal: true, text: 'A few quick facts about me.' },
  { find: nav('tech-stack'), text: 'The tools and languages I use.' },
  { find: nav('projects'), text: 'Systems and apps I built on my own.' },
  { find: nav('experience'), text: 'School, freelance work and my UNTV volunteer work.' },
  { find: nav('certifications'), text: 'Certificates I’ve earned.' },
  { find: all('aside.sidebar .poke-btn'), text: 'Poke me! It counts every poke this month. 👉' },
  { find: all('aside.sidebar .theme-toggle'), text: 'Light or dark, your call.' },
  { find: nav('collab'), text: 'Have a project in mind? Let’s collab here. 🤝' },
  { text: 'That’s the tour. Enjoy looking around! ✌️' },
]

const SEEN = 'tour-seen' // sessionStorage
const PROMPT = 'tour-prompt' // localStorage: 'off' once the replay pill is dismissed

const desktopQuery = '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const store = (s: Storage, k: string, v?: string) => {
  try {
    if (v === undefined) return s.getItem(k)
    s.setItem(k, v)
  } catch {
    /* storage unavailable */
  }
  return null
}

const rand = (a: number, b: number) => a + Math.random() * (b - a)
type Point = { x: number; y: number }

function onScreen(el: Element) {
  const r = el.getBoundingClientRect()
  if (!r.width || !r.height || el.closest('[inert]')) return false
  return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth
}

/** Where the cursor tip rests for an element. */
function anchor(el: Element, at: At = 'right') {
  return (): Point => {
    const r = el.getBoundingClientRect()
    if (at === 'above') return { x: r.left + 10, y: r.top - 20 }
    if (at === 'below') return { x: r.left + r.width / 2, y: r.bottom + 2 }
    return { x: r.right + 6, y: r.top + r.height / 2 }
  }
}

/** Runs the tour on the given elements. Returns a function that stops it. */
function runTour(root: HTMLDivElement, onEnd: () => void) {
  const bubble = root.querySelector<HTMLDivElement>('.gt-bubble')!
  const textEl = root.querySelector<HTMLSpanElement>('.gt-text')!
  let stopped = false
  let raf = 0
  let last = performance.now()

  // The visible cursor follows `goal` on a soft spring, so it never snaps.
  const goal: Point = { x: innerWidth + 60, y: innerHeight * 0.3 }
  const pos = { x: goal.x, y: goal.y, vx: 0, vy: 0 }
  let follow: (() => Point) | null = null // keeps the cursor on a target while the page scrolls
  let glide: { from: Point; to: () => Point; t0: number; dur: number; bow: number; done: () => void } | null = null

  const frame = (now: number) => {
    if (stopped) return
    const dt = Math.min(now - last, 50) / 1000
    last = now
    if (glide) {
      const p = Math.min((now - glide.t0) / glide.dur, 1)
      const e = p * p * p * (p * (p * 6 - 15) + 10) // smooth start and stop, like a hand
      const to = glide.to()
      const dx = to.x - glide.from.x
      const dy = to.y - glide.from.y
      const len = Math.hypot(dx, dy) || 1
      const side = Math.sin(Math.PI * e) * glide.bow // a gentle curve, not a straight line
      goal.x = glide.from.x + dx * e + (-dy / len) * side
      goal.y = glide.from.y + dy * e + (dx / len) * side
      if (p === 1) {
        follow = glide.to
        const done = glide.done
        glide = null
        done()
      }
    } else if (follow) {
      const to = follow()
      goal.x = to.x
      goal.y = to.y
    }
    for (let i = 0; i < 3; i++) {
      const h = dt / 3
      pos.vx += (170 * (goal.x - pos.x) - 22 * pos.vx) * h
      pos.vy += (170 * (goal.y - pos.y) - 22 * pos.vy) * h
      pos.x += pos.vx * h
      pos.y += pos.vy * h
    }
    root.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
    root.classList.toggle('is-left', pos.x + 300 > innerWidth)
    root.classList.toggle('is-up', pos.y + 110 > innerHeight)
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)

  const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
  const moveTo = (to: () => Point, dur?: number) =>
    new Promise<void>((done) => {
      const t = to()
      const dist = Math.hypot(t.x - goal.x, t.y - goal.y)
      follow = null
      glide = {
        from: { ...goal },
        to,
        t0: performance.now(),
        dur: dur ?? Math.min(1100, 380 + dist * 0.55),
        bow: rand(-0.12, 0.12) * Math.min(dist, 500),
        done,
      }
    })

  const hush = () => {
    bubble.classList.remove('is-on')
    textEl.replaceChildren()
  }

  async function type(text: string) {
    const chars = Array.from(text).map((c) => {
      const s = document.createElement('span')
      s.textContent = c
      return s
    })
    textEl.replaceChildren(...chars) // laid out in full first, so words don't jump lines
    bubble.classList.add('is-on', 'is-typing')
    const pace = rand(0.85, 1.2)
    for (const s of chars) {
      if (stopped) return
      s.className = 'on'
      const c = s.textContent ?? ''
      let wait = rand(14, 32) * pace
      if (/[.!?]/.test(c)) wait = rand(90, 160)
      else if (/[,:]/.test(c)) wait = rand(50, 90)
      else if (c === ' ' && Math.random() < 0.1) wait += rand(60, 140)
      await sleep(wait)
    }
    bubble.classList.remove('is-typing')
  }

  let hovered: Element | null = null
  const hover = (el: Element | null) => {
    hovered?.classList.remove('gt-hover')
    hovered = el
    el?.classList.add('gt-hover')
  }

  async function say(step: Step) {
    if (step.reveal && step.find) {
      const first = step.find()[0]
      if (first && !onScreen(first)) {
        first.scrollIntoView({ behavior: 'smooth', block: 'center' })
        await sleep(750)
      }
    }
    const els = step.find ? step.find().filter(onScreen) : []
    if (step.find && !els.length) return // its target isn't on screen (e.g. sidebar hidden)
    const sidebar = document.querySelector('aside.sidebar')?.getBoundingClientRect().right ?? 0
    const open: Point = { x: sidebar + (innerWidth - sidebar) * rand(0.42, 0.55), y: innerHeight * rand(0.38, 0.48) }
    const points = els.length ? els.map((el) => anchor(el, step.at)) : [() => open]

    hush()
    hover(els[0] ?? null)
    await moveTo(points[0])
    if (stopped) return
    await sleep(rand(60, 140))
    await type(step.text)
    if (points.length > 1) {
      await sleep(rand(500, 700))
      for (let i = 1; i < points.length && !stopped; i++) {
        await sleep(rand(80, 160))
        hover(els[i])
        await moveTo(points[i], rand(240, 340))
      }
      await sleep(rand(500, 700))
    } else {
      await sleep((900 + step.text.length * 22) * rand(0.95, 1.1))
    }
    hover(null)
  }

  ;(async () => {
    root.classList.add('is-here')
    for (const step of STEPS) {
      if (stopped) return
      await say(step)
    }
    hush()
    await sleep(rand(300, 500))
    const exit = { x: innerWidth + 90, y: innerHeight * rand(0.2, 0.4) }
    await moveTo(() => exit)
    root.classList.remove('is-here')
    await sleep(400)
    if (!stopped) {
      stopped = true
      cancelAnimationFrame(raf)
      onEnd()
    }
  })()

  return () => {
    stopped = true
    cancelAnimationFrame(raf)
    hover(null)
    hush()
    root.classList.remove('is-here')
  }
}

export default function GuideTour() {
  const root = useRef<HTMLDivElement>(null)
  const [desktop, setDesktop] = useState(() => window.matchMedia(desktopQuery).matches)
  const [running, setRunning] = useState(false)
  const [prompt, setPrompt] = useState(false)
  const stop = useRef<(() => void) | null>(null)

  useEffect(() => {
    const mq = window.matchMedia(desktopQuery)
    const on = () => setDesktop(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const start = () => {
    if (!root.current || stop.current) return
    setPrompt(false)
    setRunning(true)
    store(sessionStorage, SEEN, '1')
    stop.current = runTour(root.current, () => {
      stop.current = null
      setRunning(false)
      setPrompt(store(localStorage, PROMPT) !== 'off')
    })
  }

  function skip() {
    stop.current?.()
    stop.current = null
    setRunning(false)
    setPrompt(true)
  }

  useEffect(() => {
    if (!running) {
      setPrompt(store(localStorage, PROMPT) !== 'off')
      return
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') skip() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [desktop, running])

  // Leaving Home (or the screen getting small) ends the tour.
  useEffect(
    () => () => {
      stop.current?.()
      stop.current = null
    },
    [],
  )
  useEffect(() => {
    if (!desktop && stop.current) {
      stop.current()
      stop.current = null
      setRunning(false)
    }
  }, [desktop])

  if (!desktop) return null
  return (
    <>
      <div ref={root} className="guide-cursor" aria-hidden="true">
        <svg className="gt-arrow" viewBox="0 0 24 24" width="22" height="22">
          <path d="M4.5 3.5 19 9.6l-6.2 2.1-2.4 6.6z" />
        </svg>
        <div className="gt-bubble">
          <span className="gt-name">Kurt</span>
          <span className="gt-text" />
        </div>
      </div>
      {(running || prompt) && (
        <div className="guide-prompt glass">
          <button type="button" onClick={running ? skip : start} className="gp-replay">
            {running ? <X size={14} aria-hidden="true" /> : <RotateCcw size={14} aria-hidden="true" />}
            {running ? 'Skip tour' : store(sessionStorage, SEEN) ? 'Take the tour again' : 'Take the tour'}
          </button>
          <button
            type="button"
            hidden={running}
            aria-label="Dismiss"
            className="gp-close"
            onClick={() => {
              setPrompt(false)
              store(localStorage, PROMPT, 'off')
            }}
          >
            <X size={14} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  )
}
