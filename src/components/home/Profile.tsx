import { Code, GraduationCap, Monitor, Pencil, Rocket, Smartphone, Sparkles, Wrench, type LucideIcon } from 'lucide-react'
import { profile, type IntroPart, type PillIcon } from '../../content'
import Portrait from './Portrait'
import { SocialLinks } from '../ui'

const icons: Record<PillIcon, LucideIcon> = {
  code: Code,
  monitor: Monitor,
  smartphone: Smartphone,
  wrench: Wrench,
  rocket: Rocket,
  pencil: Pencil,
  graduation: GraduationCap,
  sparkles: Sparkles,
}

function Part({ part }: { part: IntroPart }) {
  if (typeof part === 'string') return <>{part}</>
  const Icon = icons[part.icon]
  return (
    <span className="mx-0.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-chip px-3 py-1 align-middle font-medium leading-none text-ink">
      <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
      {part.pill}
    </span>
  )
}

export default function Profile() {
  return (
    <section id="profile" aria-labelledby="profile-name" className="wrap pt-10 md:pt-20">
      <div className="grid items-center gap-8 md:grid-cols-[9fr_11fr] md:gap-14">
        <Portrait />
        <div className="min-w-0">
          <h1
            id="profile-name"
            className="m-0 font-pixel font-normal leading-[1.05] tracking-tight text-ink"
            style={{ fontSize: 'clamp(36px, 5.6vw, 56px)', overflowWrap: 'anywhere' }}
          >
            {profile.name}
          </h1>
          <p className="meta mt-3">{profile.role}</p>
          <div className="mt-6 max-w-[30rem] leading-[2.4] text-muted">
            {profile.intro.map((para, i) => (
              <p key={i} className={i === 0 ? 'm-0' : 'mb-0 mt-6'}>
                {para.map((part, j) => (
                  <Part key={j} part={part} />
                ))}
              </p>
            ))}
          </div>
          <SocialLinks className="mt-6" />
        </div>
      </div>
    </section>
  )
}
