import { experience, homeLimits } from '../../content'
import { href } from '../../router'
import { SectionHeader } from '../ui'
import OrgLogo from '../experience/OrgLogo'

/** Home-page summary: one compact row per entry (logo · role · organization · period). */
export default function ExperiencePreview({ index }: { index: number }) {
  return (
    <section aria-labelledby="experience-h" className="wrap section">
      <SectionHeader id="experience-h" title="Experience" route="experience" index={index} />
      <ul className="m-0 list-none p-0">
        {experience.slice(0, homeLimits.experience).map((e) => (
          <li key={e.id} className="border-b border-rule last:border-b-0">
            <a href={href('experience')} className="flex items-center gap-4 py-3 transition-colors duration-150 hover:text-ink">
              <OrgLogo entry={e} size={32} />
              <span className="grid min-w-0 flex-1 gap-x-6 gap-y-0.5 sm:grid-cols-[1fr_auto] sm:items-baseline">
                <span className="min-w-0">
                  <span className="font-medium text-ink" style={{ overflowWrap: 'anywhere' }}>
                    {e.role}
                  </span>
                  <span className="text-[15px] text-muted"> · {e.organization}</span>
                  {e.orgMark && (
                  <img src={e.orgMark} alt="" aria-hidden="true" loading="lazy" className="ml-1.5 inline-block h-[1em] w-auto -translate-y-[0.08em] rounded-[3px] align-middle ring-1 ring-rule" />
                )}
                </span>
                {e.period && <span className="meta sm:text-right">{e.period}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
