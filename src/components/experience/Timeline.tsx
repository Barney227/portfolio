import type { ExperienceEntry } from '../../content'
import { Tags } from '../ui'
import OrgLogo from './OrgLogo'

/** Small brand wordmark shown after the organization name. */
function OrgMark({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="ml-2 inline-block h-[1.05em] w-auto -translate-y-[0.08em] rounded-[3px] align-middle ring-1 ring-rule"
    />
  )
}

/** Vertical timeline with a logo badge per entry. `full` adds location, detailed bullets and skills. */
export default function Timeline({ entries, full = false }: { entries: ExperienceEntry[]; full?: boolean }) {
  return (
    <ol className="relative m-0 list-none p-0">
      <span aria-hidden="true" className="absolute bottom-5 left-[19px] top-5 w-px bg-rule" />
      {entries.map((e) => {
        const meta = [e.period, full ? e.location : undefined].filter(Boolean)
        return (
          <li key={e.id} className={`relative flex gap-5 last:pb-0 ${full ? 'pb-12' : 'pb-8'}`}>
            <div className="relative z-[1] pt-0.5">
              {e.orgUrl ? (
                <a href={e.orgUrl} target="_blank" rel="noreferrer noopener" tabIndex={-1} aria-hidden="true" className="block rounded-full transition-transform duration-150 hover:scale-105">
                  <OrgLogo entry={e} />
                </a>
              ) : (
                <OrgLogo entry={e} />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="m-0 text-xl font-medium leading-snug" style={{ overflowWrap: 'anywhere' }}>
                {e.role}
                {e.organization && <span className="text-muted"> · </span>}
                {e.organization &&
                  (e.orgUrl ? (
                    <a
                      href={e.orgUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      title={`Visit ${e.organization} (opens in a new tab)`}
                      className="org-link text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                    >
                      {e.organization}
                      {e.orgMark && <OrgMark src={e.orgMark} />}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-muted">
                      {e.organization}
                      {e.orgMark && <OrgMark src={e.orgMark} />}
                    </span>
                  ))}
              </h3>
              {meta.length > 0 && <p className="meta m-0 mt-1">{meta.join(' · ')}</p>}
              {e.summary && <p className="mb-0 mt-2 max-w-[40rem] text-muted">{e.summary}</p>}
              {full && !!e.details?.length && (
                <ul className="mb-0 mt-3 max-w-[40rem] list-disc space-y-1 pl-5 text-muted marker:text-rule">
                  {e.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              )}
              {full && <Tags items={e.skills} label="Skills" />}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
