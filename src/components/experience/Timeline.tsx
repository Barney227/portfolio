import type { ExperienceEntry } from '../../content'
import { Tags } from '../ui'

/** Vertical timeline. `full` adds location, detailed bullets and skills (Experience page). */
export default function Timeline({ entries, full = false }: { entries: ExperienceEntry[]; full?: boolean }) {
  return (
    <ol className="relative m-0 list-none p-0">
      <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-rule" />
      {entries.map((e) => (
        <li key={e.id} className={`relative pl-8 last:pb-0 ${full ? 'pb-12' : 'pb-8'}`}>
          <span
            aria-hidden="true"
            className="absolute left-0 top-[0.55rem] h-[11px] w-[11px] rounded-full border-2 border-ink bg-canvas"
          />
          <h3 className="m-0 text-xl font-medium leading-snug" style={{ overflowWrap: 'anywhere' }}>
            {e.role}
            {e.organization && <span className="text-muted"> · {e.organization}</span>}
          </h3>
          {(e.period || (full && e.location)) && (
            <p className="meta m-0 mt-1">{[e.period, full ? e.location : undefined].filter(Boolean).join(' · ')}</p>
          )}
          {e.summary && <p className="mb-0 mt-2 max-w-[40rem] text-muted">{e.summary}</p>}
          {full && !!e.details?.length && (
            <ul className="mb-0 mt-3 max-w-[40rem] list-disc space-y-1 pl-5 text-muted marker:text-rule">
              {e.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          )}
          {full && <Tags items={e.skills} label="Skills" />}
        </li>
      ))}
    </ol>
  )
}
