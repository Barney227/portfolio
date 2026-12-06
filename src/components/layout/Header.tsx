import { useEffect, useRef } from 'react'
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
 * Desktop: links centred on the page, theme switch pinned to the screen's right corner.
 * Mobile: links on one row that scrolls sideways if needed, switch stays in the right corner.
 */
export default function Header({ pref, onThemeChange, route }: Props) {
  const ref = useRef<HTMLElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  useHeaderHeight(ref)

  // Keep the current page's link visible in the mobile scroller.
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>('[aria-current="page"]')
    const box = scroller.current
    if (!el || !box || box.scrollWidth <= box.clientWidth) return
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'instant' })
  }, [route])

  return (
    <header ref={ref} className="sticky top-0 z-20 border-b border-rule bg-surface/90 backdrop-blur">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-[var(--gutter)] py-2.5 md:grid-cols-[1fr_auto_1fr]">
        <span aria-hidden="true" className="hidden md:block" />
        <nav aria-label="Primary" className="min-w-0">
          <div ref={scroller} className="no-scrollbar -my-1 overflow-x-auto py-1">
            <ul className="m-0 mx-auto flex w-max list-none items-center gap-1 p-0 sm:gap-2">
              {navLinks.map((l) => {
                const active = route === l.path
                return (
                  <li key={l.path}>
                    <a
                      href={href(l.path)}
                      aria-current={active ? 'page' : undefined}
                      className={`block whitespace-nowrap rounded-full px-3 py-1.5 text-[15px] transition-colors duration-150 ${
                        active ? 'bg-chip text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>
        <div className="justify-self-end">
          <ThemeSwitch pref={pref} onChange={onThemeChange} />
        </div>
      </div>
    </header>
  )
}
