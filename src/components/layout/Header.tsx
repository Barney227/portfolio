import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { navLinks } from '../../content'
import { useHeaderHeight } from '../../hooks/useHeaderHeight'
import { href, type Route } from '../../router'
import type { ThemePref } from '../../hooks/useTheme'
import ThemeSwitch from './ThemeSwitch'

interface Props {
  pref: ThemePref
  onThemeChange: (p: ThemePref, ev: React.MouseEvent<HTMLButtonElement>) => void
  route: Route
}

/**
 * Floating glass header: the links sit in a frosted pill centred on the page,
 * with a highlight that slides to the current page; the theme switch is its own
 * pill in the right corner. On phones the links scroll sideways if needed.
 */
export default function Header({ pref, onThemeChange, route }: Props) {
  const ref = useRef<HTMLElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null)
  const [scrolled, setScrolled] = useState(false)
  useHeaderHeight(ref)

  // Move the sliding highlight under the current link (and keep it in view on phones).
  useLayoutEffect(() => {
    const place = () => {
      const el = list.current?.querySelector<HTMLElement>('[aria-current="page"]')
      setIndicator(el ? { x: el.offsetLeft, w: el.offsetWidth } : null)
      const box = scroller.current
      if (el && box && box.scrollWidth > box.clientWidth) {
        box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
      }
    }
    place()
    window.addEventListener('resize', place)
    document.fonts?.ready.then(place)
    return () => window.removeEventListener('resize', place)
  }, [route])

  // Stronger glass once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header ref={ref} data-scrolled={scrolled || undefined} className="site-header sticky top-0 z-20">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-[var(--gutter)] py-3 md:grid-cols-[1fr_auto_1fr]">
        <span aria-hidden="true" className="hidden md:block" />
        <nav aria-label="Primary" className="glass min-w-0 justify-self-center rounded-full p-1 max-md:w-full md:w-auto">
          <div ref={scroller} className="no-scrollbar overflow-x-auto rounded-full">
            <div className="relative mx-auto w-max">
              {indicator && (
                <span
                  aria-hidden="true"
                  className="nav-indicator pointer-events-none absolute inset-y-0 left-0 rounded-full"
                  style={{ width: indicator.w, transform: `translateX(${indicator.x}px)` }}
                />
              )}
              <ul ref={list} className="relative m-0 flex list-none items-center gap-0.5 p-0">
                {navLinks.map((l) => {
                  const active = route === l.path
                  return (
                    <li key={l.path}>
                      <a
                        href={href(l.path)}
                        aria-current={active ? 'page' : undefined}
                        className={`block whitespace-nowrap rounded-full px-3.5 py-1.5 text-[14.5px] transition-colors duration-200 ${
                          active ? 'font-medium text-ink' : 'text-muted hover:text-ink'
                        }`}
                      >
                        {l.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </nav>
        <div className="justify-self-end">
          <ThemeSwitch pref={pref} onChange={onThemeChange} />
        </div>
      </div>
    </header>
  )
}
