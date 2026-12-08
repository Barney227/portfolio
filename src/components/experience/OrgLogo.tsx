import type { ExperienceEntry } from '../../content'
import { Icon } from '../../lib/icons'

/** Round badge with the organization's logo, or its icon when there is no logo. Decorative. */
export default function OrgLogo({ entry, size = 40 }: { entry: ExperienceEntry; size?: number }) {
  const box = { width: size, height: size }
  if (entry.logo) {
    return (
      <span aria-hidden="true" className="block shrink-0 overflow-hidden rounded-full border border-rule bg-white" style={box}>
        <img src={entry.logo} alt="" className="h-full w-full object-contain" loading="lazy" />
      </span>
    )
  }
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full border border-rule bg-chip text-ink" style={box}>
      <Icon name={entry.icon ?? 'briefcase'} size={Math.round(size * 0.45)} />
    </span>
  )
}
