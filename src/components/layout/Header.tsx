import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Mail, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { navLinks, profile } from '../../content'
import { useHeaderHeight } from '../../hooks/useHeaderHeight'
import { href, type Route } from '../../router'
import type { ThemePref } from '../../hooks/useTheme'
import ThemeSwitch from './ThemeSwitch'
import ContactPanel from './ContactPanel'

interface Props {
  pref: ThemePref
  onThemeChange: (p: ThemePref, ev: React.MouseEvent<HTMLButtonElement>) => void
  route: Route
}

type Axis = 'x' | 'y'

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
                  className={`block whitespace-nowrap rounded-full py-1.5 text-[14.5px] transition-colors duration-200 ${
                    row ? 'px-3.5' : 'px-4 py-2 text-[15px]'
                  } ${active ? 'font-medium text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

const NAV_HIDDEN_KEY = 'nav-hidden'

/** Glass pill that opens the contact form. `compact` shows the icon only. */
function ContactButton({ open, onClick, compact }: { open: boolean; onClick: () => void; compact?: boolean }) {
  return (
    <button
      type="button"
      data-contact-trigger
      onClick={onClick}
      aria-expanded={open}
      aria-controls="contact-panel"
      aria-label={compact ? 'Contact' : undefined}
      title={compact ? 'Contact' : undefined}
      className={`glass inline-flex shrink-0 items-center rounded-full text-ink transition-colors hover:bg-chip ${
        compact ? 'h-[38px] w-[38px] justify-center' : 'w-full gap-3 px-4 py-2.5 text-[15px] font-medium'
      }`}
    >
      <Mail size={compact ? 16 : 17} strokeWidth={1.75} aria-hidden="true" />
      {!compact && 'Contact'}
    </button>
  )
}

/**
 * Desktop (lg and up): a floating glass sidebar on the left with a Contact
 * button, your name, the links in a column, and the theme switch plus a
 * hide-sidebar button at the bottom. Hidden, it shrinks to two small floating
 * buttons (show sidebar, contact) in the top-left corner; the choice is remembered.
 * Phones and tablets: a glass bar along the top, links in a row.
 */
export default function Header({ pref, onThemeChange, route }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [navHidden, setNavHidden] = useState(() => localStorage.getItem(NAV_HIDDEN_KEY) === '1')
  useHeaderHeight(ref)

  const closeContact = useCallback(() => setContactOpen(false), [])
  const toggleContact = () => setContactOpen((v) => !v)
  const setHidden = (hidden: boolean) => {
    setNavHidden(hidden)
    localStorage.setItem(NAV_HIDDEN_KEY, hidden ? '1' : '0')
    // keep keyboard focus on the matching button after the swap
    requestAnimationFrame(() => document.getElementById(hidden ? 'nav-show' : 'nav-hide')?.focus())
  }

  // Close the form when moving to another page.
  useEffect(() => setContactOpen(false), [route])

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
            <NavLinks route={route} axis="x" />
          </nav>
          <ContactButton open={contactOpen} onClick={toggleContact} compact />
          <ThemeSwitch pref={pref} onChange={onThemeChange} />
        </div>
      </header>

      {navHidden ? (
        <div className="fixed left-4 top-4 z-30 hidden gap-2 lg:flex">
          <button
            id="nav-show"
            type="button"
            onClick={() => setHidden(false)}
            aria-label="Show sidebar"
            title="Show sidebar"
            className="glass grid h-[38px] w-[38px] place-items-center rounded-full text-ink transition-colors hover:bg-chip"
          >
            <PanelLeftOpen size={17} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <ContactButton open={contactOpen} onClick={toggleContact} compact />
        </div>
      ) : (
        <aside className="sidebar-in sticky top-0 z-20 hidden h-dvh w-[232px] shrink-0 p-4 lg:block">
          <div className="glass flex h-full flex-col rounded-[24px] p-3">
            <ContactButton open={contactOpen} onClick={toggleContact} />
            <a href={href('')} className="mt-3 block rounded-2xl px-4 pb-4 pt-2">
              <span className="block text-[16px] font-semibold leading-tight text-ink">{profile.name}</span>
              <span className="mt-1 block text-[13px] leading-snug text-muted">{profile.role}</span>
            </a>
            <nav aria-label="Primary">
              <NavLinks route={route} axis="y" />
            </nav>
            <div className="mt-auto flex items-center justify-between gap-2 px-1 pb-1">
              <ThemeSwitch pref={pref} onChange={onThemeChange} />
              <button
                id="nav-hide"
                type="button"
                onClick={() => setHidden(true)}
                aria-label="Hide sidebar"
                title="Hide sidebar"
                className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-chip hover:text-ink"
              >
                <PanelLeftClose size={17} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </aside>
      )}

      <ContactPanel
        open={contactOpen}
        onClose={closeContact}
        className={`inset-x-[var(--gutter)] top-[calc(var(--header-h)+4px)] max-h-[calc(100dvh-var(--header-h)-16px)] overflow-y-auto sm:left-auto sm:w-[480px] lg:inset-x-auto lg:max-h-[calc(100dvh-32px)] ${
          navHidden ? 'lg:left-4 lg:top-[66px]' : 'lg:left-[244px] lg:top-4'
        }`}
      />
    </>
  )
}
