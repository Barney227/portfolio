import { Moon, Sun } from 'lucide-react'
import type { ThemePref } from '../../hooks/useTheme'

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')

/**
 * Small round light/dark toggle. The icon spins and swaps (sun ↔ moon) when
 * the theme changes; the page itself does the circular reveal (useTheme).
 * Until the visitor clicks, the site follows the device setting.
 */
export default function ThemeSwitch({
  pref,
  onChange,
}: {
  pref: ThemePref
  onChange: (p: ThemePref, ev: React.MouseEvent<HTMLButtonElement>) => void
}) {
  const dark = pref === 'dark' || (pref === 'system' && darkQuery.matches)
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  const Icon = dark ? Moon : Sun
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(ev) => onChange(dark ? 'light' : 'dark', ev)}
      className="theme-toggle glass grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full text-ink"
    >
      {/* key: remount on change so the swap animation plays */}
      <Icon key={dark ? 'moon' : 'sun'} size={15} strokeWidth={1.9} aria-hidden="true" className="theme-icon" />
    </button>
  )
}
