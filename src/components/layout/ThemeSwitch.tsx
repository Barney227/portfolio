import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'
import type { ThemePref } from '../../hooks/useTheme'

const options: { value: ThemePref; label: string; Icon: LucideIcon }[] = [
  { value: 'system', label: 'System theme', Icon: Monitor },
  { value: 'light', label: 'Light theme', Icon: Sun },
  { value: 'dark', label: 'Dark theme', Icon: Moon },
]

/** Three-way theme control: System / Light / Dark. */
export default function ThemeSwitch({
  pref,
  onChange,
}: {
  pref: ThemePref
  onChange: (p: ThemePref, ev: React.MouseEvent<HTMLButtonElement>) => void
}) {
  return (
    <div role="group" aria-label="Theme" className="inline-flex items-center gap-px rounded-full border border-rule p-0.5">
      {options.map(({ value, label, Icon }) => {
        const active = pref === value
        return (
          <button
            key={value}
            type="button"
            aria-label={label}
            aria-pressed={active}
            title={label}
            onClick={(ev) => onChange(value, ev)}
            className={`grid h-7 w-7 place-items-center rounded-full transition-colors duration-150 ${
              active ? 'bg-chip text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            <Icon size={14} aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}
