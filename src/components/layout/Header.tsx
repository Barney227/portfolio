import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { certifications, experience, navLinks, profile, projects } from '../../content'
import LocalTime from '../fx/LocalTime'
import Poke from '../fx/Poke'
import { useHeaderHeight } from '../../hooks/useHeaderHeight'
import { href, type Route } from '../../router'
import type { ThemePref } from '../../hooks/useTheme'
import ThemeSwitch from './ThemeSwitch'

interface Props {
  pref: ThemePref
  onThemeChange: (p: ThemePref, ev: React.MouseEvent<HTMLButtonElement>) => void
  route: Route
}

type Axis = 'x' | 'y'

/** Item counts shown beside these links in the sidebar, zero-padded ("07"). */
const counts: Partial<Record<Route, number>> = {
  projects: projects.length,
  experience: experience.length,
  certifications: certifications.length,
}

/**
 * Nav links with a glass highlight that slides to the current page.
 * `x`: one row (scrolls sideways on narrow phones). `y`: one column.
 */
function NavLinks({ route, axis }: { route: Route; axis: Axis }) {
  const scroller = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [box, setBox] = useState<{ pos: number; size: number } | null>(null)

  useLayoutEffect(() => {
    const place = () => {
      const el = list.current?.querySelector<HTMLElement>('[aria-current="page"]')
      if (!el || !el.offsetParent) return setBox(null)
      setBox(axis === 'x' ? { pos: el.offsetLeft, size: el.offsetWidth } : { pos: el.offsetTop, size: el.offsetHeight })
      const s = scroller.current
      if (axis === 'x' && s && s.scrollWidth > s.clientWidth) {
        s.scrollTo({ left: el.offsetLeft - (s.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
      }
    }
    place()
    window.addEventListener('resize', place)
    document.fonts?.ready.then(place)
    return () => window.removeEventListener('resize', place)
  }, [route, axis])

  const row = axis === 'x'
  return (
    <div ref={scroller} className={row ? 'no-scrollbar overflow-x-auto rounded-full' : ''}>
      <div className={`relative ${row ? 'mx-auto w-max' : ''}`}>
        {box && (
          <span
            aria-hidden="true"
            className={`nav-indicator pointer-events-none absolute left-0 top-0 rounded-full ${row ? 'h-full' : 'w-full'}`}
            style={
              row
                ? { width: box.size, transform: `translateX(${box.pos}px)` }
                : { height: box.size, transform: `translateY(${box.pos}px)` }
            }
          />
        )}
        <ul ref={list} className={`relative m-0 flex list-none gap-0.5 p-0 ${row ? 'items-center' : 'flex-col'}`}>
          {navLinks.map((l) => {
            const active = route === l.path
            return (
              <li key={l.path}>
                <a
                  href={href(l.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between gap-3 whitespace-nowrap rounded-full py-1.5 text-[14.5px] transition-colors duration-200 ${
                    row ? 'px-3.5' : 'px-4 py-2 text-[15px]'
                  } ${active ? 'font-medium text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {l.label}
                  {!row && counts[l.path] ? (
                    <span className="nav-count font-mono text-[11.5px] tabular-nums text-muted/70" aria-hidden="true">
                      {String(counts[l.path]).padStart(2, '0')}
                    </span>
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

const primary: Route[] = ['', 'projects', 'collab']

function MobileNav({ route }: { route: Route }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const item = (active: boolean) =>
    `flex min-h-10 items-center justify-center gap-1 rounded-full transition-colors ${active ? 'bg-chip font-medium text-ink' : 'text-muted hover:text-ink'}`

  useEffect(() => {
    if (!open) return
    const dismiss = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])

  return (
    <div ref={root} className="relative grid grid-cols-[1fr_1.2fr_1fr_1fr] text-[clamp(12px,3.6vw,15px)] md:hidden"
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}>
      {navLinks.filter(l => primary.includes(l.path)).map(l => (
        <a key={l.path} href={href(l.path)} onClick={() => setOpen(false)}
          className={item(route === l.path)} aria-current={route === l.path ? 'page' : undefined}>{l.label}</a>
      ))}
      <button type="button" ref={toggle} className={item(open || !primary.includes(route))}
        aria-expanded={open} aria-controls="more-links" onClick={() => setOpen(!open)}>
        More <ChevronDown size={13} aria-hidden="true" className={open ? 'rotate-180' : ''} />
      </button>
      {open && (
        <div id="more-links" className="glass more-panel absolute right-0 top-full mt-3 w-52 rounded-2xl p-2 text-[15px]">
          {navLinks.filter(l => !primary.includes(l.path)).map(l => (
            <a key={l.path} href={href(l.path)} onClick={() => setOpen(false)}
              className={`${item(route === l.path)} !justify-between px-4 py-2.5`}
              aria-current={route === l.path ? 'page' : undefined}>
              {l.label}
              {counts[l.path] && <span className="meta" aria-hidden="true">{String(counts[l.path]).padStart(2, '0')}</span>}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

const NAV_HIDDEN_KEY = 'nav-hidden'

/**
 * Desktop (lg and up): a floating glass sidebar on the left with your name, the
 * links in a column, and the theme switch plus a hide button at the bottom.
 * Hiding slides it out to the left while the page widens to fill the space; a
 * small floating button in the top-left corner brings it back. The choice is remembered.
 * Phones and tablets: a glass bar along the top, links in a row.
 */
export default function Header({ pref, onThemeChange, route }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [navHidden, setNavHidden] = useState(() => localStorage.getItem(NAV_HIDDEN_KEY) === '1')
  useHeaderHeight(ref)

  const setHidden = (hidden: boolean) => {
    setNavHidden(hidden)
    localStorage.setItem(NAV_HIDDEN_KEY, hidden ? '1' : '0')
    // keep keyboard focus on the matching button after the swap
    requestAnimationFrame(() => document.getElementById(hidden ? 'nav-show' : 'nav-hide')?.focus())
  }

  // Fade behind the top bar once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header ref={ref} data-scrolled={scrolled || undefined} className="site-header sticky top-0 z-20 lg:hidden">
        <div className="flex items-center gap-2 px-[var(--gutter)] py-3">
          <nav aria-label="Primary" className="glass min-w-0 flex-1 rounded-full p-1 md:flex-none md:mx-auto">
            <MobileNav key={route} route={route} />
            <div className="hidden md:block"><NavLinks route={route} axis="x" /></div>
          </nav>
          <ThemeSwitch pref={pref} onChange={onThemeChange} />
        </div>
      </header>

      <button
        id="nav-show"
        type="button"
        onClick={() => setHidden(false)}
        aria-label="Show sidebar"
        title="Show sidebar"
        data-visible={navHidden || undefined}
        inert={!navHidden}
        className="nav-fab glass fixed left-4 top-4 z-30 hidden h-[38px] w-[38px] place-items-center rounded-full text-ink lg:grid"
      >
        <PanelLeftOpen size={17} strokeWidth={1.75} aria-hidden="true" />
      </button>

      <aside data-hidden={navHidden || undefined} className="sidebar sticky top-0 z-20 hidden h-dvh shrink-0 lg:block">
        <div inert={navHidden} className="sidebar-panel glass absolute bottom-4 left-4 top-4 flex w-[200px] flex-col rounded-[24px] p-3">
          {/* Name block; the hide button sits in its top-right corner, beside the name. */}
          <div className="relative">
            <a href={href('')} className="block rounded-2xl px-4 pb-4 pt-3">
              <span className="block pr-7 text-[16px] font-semibold leading-tight text-ink">{profile.name}</span>
            </a>
            <button
              id="nav-hide"
              type="button"
              onClick={() => setHidden(true)}
              aria-label="Hide sidebar"
              title="Hide sidebar"
              className="absolute right-0 top-1.5 grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-chip hover:text-ink"
            >
              <PanelLeftClose size={17} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Primary">
            <NavLinks route={route} axis="y" />
          </nav>
          <Poke className="mt-auto px-2 pb-3" />
          <LocalTime className="px-2 pb-3" />
          <div className="px-1 pb-1">
            <ThemeSwitch pref={pref} onChange={onThemeChange} />
          </div>
        </div>
      </aside>
    </>
  )
}
