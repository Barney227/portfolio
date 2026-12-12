import type { CSSProperties } from 'react'
import { ArrowRight, FileText } from 'lucide-react'
import { about, profile, resume, type IntroPart } from '../../content'
import { Icon } from '../../lib/icons'
import { href } from '../../router'
import Portrait from './Portrait'
import AiTools from './AiTools'
import CodingCloud from './CodingCloud'

const pill =
  'mx-0.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-rule bg-chip px-2.5 py-[3px] align-middle text-[0.9em] font-medium leading-none text-ink'

/** Plain text, a labelled pill with one icon, or a pill holding a group of logos. */
function Part({ part }: { part: IntroPart }) {
  if (typeof part === 'string') return <>{part}</>
  if ('icons' in part) {
    return (
      <span role="img" aria-label={part.label} className={`${pill} gap-2 px-3`}>
        {part.icons.map((name) => (
          <Icon key={name} name={name} size={15} />
        ))}
      </span>
    )
  }
  return (
    <span className={pill}>
      <Icon name={part.icon} size={15} />
      {part.pill}
    </span>
  )
}

/** Stagger step for the entrance animation (see .rise in index.css). */
const rise = (step: number) => ({ '--rise': step }) as CSSProperties

/**
 * Hero: round avatar, name + role + résumé button, and a short intro that fades
 * out at the bottom, then a "More about me" link to the About page.
 */
export default function Profile() {
  return (
    <section id="profile" aria-labelledby="profile-name" className="wrap pt-10 md:pt-20">
      <div className="grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12 lg:gap-16">
        <Portrait />
        <div className="min-w-0">
          <div className="rise flex items-center gap-5" style={rise(1)}>
            <div className="min-w-0">
              <h1
                id="profile-name"
                className="m-0 text-[28px] font-semibold leading-tight tracking-[-0.01em] text-ink md:text-[32px]"
              >
                {profile.name}
              </h1>
              <p className="m-0 mt-1 text-[17px] text-muted md:text-[19px]">{profile.role}</p>
            </div>
            {resume && (
              <a
                href={resume.file}
                download
                aria-label="Download résumé (PDF)"
                title="Résumé"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-rule text-ink transition-colors duration-150 hover:bg-chip"
              >
                <FileText size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>

          <div
            className="intro-fade rise mt-6 max-w-[34rem] text-[17px] leading-[1.9] text-muted md:text-[19px]"
            style={rise(2)}
          >
            {profile.intro.map((para, i) => (
              <p key={i} className={i === 0 ? 'm-0' : 'mb-0 mt-5'}>
                {para.map((part, j) => (
                  <Part key={j} part={part} />
                ))}
              </p>
            ))}
          </div>

          <div className="rise" style={rise(3)}>
            <a
              href={href('about')}
              className="group -ml-1 mt-3 inline-flex items-center gap-2.5 rounded-md px-1 py-1 text-[16px] text-muted transition-colors duration-150 hover:text-ink"
            >
              {about.linkLabel}
              <ArrowRight
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="rise mt-6 flex items-end justify-between gap-2" style={rise(4)}>
            <AiTools />
            <CodingCloud />
          </div>
        </div>
      </div>
    </section>
  )
}
