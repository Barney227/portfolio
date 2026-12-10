import { useState, type CSSProperties } from 'react'
import { profile, type IntroPart } from '../../content'
import { Icon } from '../../lib/icons'
import Portrait from './Portrait'
import { SocialLinks } from '../ui'
import { AboutPanel, AboutToggle } from './AboutMore'

const pill =
  'mx-0.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-rule bg-chip px-3 py-1 align-middle font-semibold leading-none text-ink'

/** Plain text, a labelled pill with one icon, or a pill holding a group of logos. */
function Part({ part }: { part: IntroPart }) {
  if (typeof part === 'string') return <>{part}</>
  if ('icons' in part) {
    return (
      <span role="img" aria-label={part.label} className={`${pill} gap-2.5 px-3.5`}>
        {part.icons.map((name) => (
          <Icon key={name} name={name} size={16} />
        ))}
      </span>
    )
  }
  return (
    <span className={pill}>
      <Icon name={part.icon} size={16} />
      {part.pill}
    </span>
  )
}

/** Stagger step for the entrance animation (see .rise in index.css). */
const rise = (step: number) => ({ '--rise': step }) as CSSProperties

export default function Profile() {
  const [aboutOpen, setAboutOpen] = useState(false)
  return (
    <section id="profile" aria-labelledby="profile-name" className="wrap pt-10 md:pt-20">
      <div className="grid items-center gap-8 md:grid-cols-[9fr_11fr] md:gap-14">
        <Portrait />
        <div className="min-w-0">
          <h1
            id="profile-name"
            className="rise m-0 font-pixel font-normal leading-[1.05] tracking-tight text-ink"
            style={{ fontSize: 'clamp(36px, 5.6vw, 56px)', overflowWrap: 'anywhere', ...rise(1) }}
          >
            {profile.name}
          </h1>
          <p className="rise meta mt-3" style={rise(2)}>
            {profile.role}
          </p>
          <div className="rise mt-6 max-w-[34rem] leading-[2.4] text-muted" style={rise(3)}>
            {profile.intro.map((para, i) => (
              <p key={i} className={i === 0 ? 'm-0' : 'mb-0 mt-6'}>
                {para.map((part, j) => (
                  <Part key={j} part={part} />
                ))}
              </p>
            ))}
          </div>
          {profile.focus && (
            <p style={rise(4)} className="rise mb-0 mt-6 max-w-[34rem] rounded-xl border border-rule bg-surface px-5 py-4 text-[15px] leading-snug text-muted">
              {profile.focus}
            </p>
          )}
          <div className="rise" style={rise(5)}>
            <SocialLinks className="mt-6" />
            <AboutToggle open={aboutOpen} onToggle={() => setAboutOpen((v) => !v)} />
          </div>
        </div>
      </div>
      <AboutPanel open={aboutOpen} />
    </section>
  )
}
