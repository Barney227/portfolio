import { useEffect, useRef, useState } from 'react'
import { github } from '../../content'

type Day = { date: string; count: number; level: number }
type Data = { days: Day[]; total: number }

/** Public contribution data (no token needed), last 12 months. */
const API = (user: string) => `https://github-contributions-api.jogruber.de/v4/${user}?y=last`
const CACHE_KEY = 'gh-contributions'
const CACHE_MS = 60 * 60 * 1000 // refetch at most once an hour per visitor

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const monthFmt = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })

async function load(user: string): Promise<Data | null> {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null') as { at: number; user: string; data: Data } | null
    if (cached && cached.user === user && Date.now() - cached.at < CACHE_MS) return cached.data
  } catch {
    /* storage unavailable */
  }
  try {
    const res = await fetch(API(user))
    if (!res.ok) return null
    const json = (await res.json()) as { contributions: Day[]; total: { lastYear?: number } }
    const data = { days: json.contributions, total: json.total.lastYear ?? 0 }
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), user, data }))
    } catch {
      /* storage unavailable */
    }
    return data
  } catch {
    return null
  }
}

/** Columns of 7 (Sun → Sat). The first column is padded so weekdays line up. */
function toWeeks(days: Day[]): (Day | null)[][] {
  if (!days.length) return []
  const pad = new Date(days[0].date + 'T00:00:00Z').getUTCDay()
  const cells: (Day | null)[] = [...Array(pad).fill(null), ...days]
  const weeks: (Day | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

/** Placeholder grid while loading. */
const emptyWeeks = Array.from({ length: 53 }, () => Array<Day | null>(7).fill(null))

/**
 * Home-page GitHub contribution graph, in greys to match the site.
 * Every commit pushed to GitHub with the email on your GitHub account shows up here
 * (the data refreshes within a few hours). Set the username in `github` (src/content.ts).
 */
export default function GithubActivity({ index }: { index: number }) {
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let live = true
    load(github.username).then((d) => {
      if (!live) return
      if (d) setData(d)
      else setFailed(true)
    })
    return () => {
      live = false
    }
  }, [])

  // On narrow screens, start scrolled to the most recent weeks.
  useEffect(() => {
    const s = scroller.current
    if (s) s.scrollLeft = s.scrollWidth
  }, [data])

  const weeks = data ? toWeeks(data.days) : emptyWeeks
  const profileUrl = `https://github.com/${github.username}`

  // Month labels: put one above the first week that starts in a new month.
  let lastMonth = -1
  const months = weeks.map((w) => {
    const first = w.find(Boolean)
    if (!first) return ''
    const m = new Date(first.date + 'T00:00:00Z').getUTCMonth()
    if (m === lastMonth) return ''
    lastMonth = m
    return monthFmt.format(new Date(first.date + 'T00:00:00Z'))
  })

  return (
    <section aria-labelledby="github-h" className="wrap section pb-20">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule pb-3">
        <h2 id="github-h" className="!m-0 font-mono !text-sm !font-normal lowercase tracking-wide text-muted">
          <span aria-hidden="true">{String(index).padStart(2, '0')} — </span>
          <span className="text-ink">GitHub</span>
        </h2>
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="rounded font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-150 hover:text-ink"
        >
          @{github.username}<span className="sr-only"> on GitHub (opens in a new tab)</span> ↗
        </a>
      </div>

      <p className="m-0 mb-4 text-[15px] text-muted" aria-live="polite">
        {data ? (
          <>
            <span className="font-medium tabular-nums text-ink">{data.total.toLocaleString()}</span>{' '}
            {data.total === 1 ? 'contribution' : 'contributions'} in the last year
          </>
        ) : failed ? (
          <>Couldn’t load the graph right now. See it on GitHub instead.</>
        ) : (
          'Loading contributions…'
        )}
      </p>

      <div ref={scroller} className="no-scrollbar overflow-x-auto">
        <div className="w-max" data-loading={!data || undefined}>
          <div className="gh-months" aria-hidden="true">
            {months.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
          <div className="gh-graph" role="img" aria-label={data ? `GitHub contribution graph: ${data.total} contributions in the last year` : 'GitHub contribution graph'}>
            {weeks.map((week, i) => (
              <div key={i} className="gh-week">
                {week.map((day, j) =>
                  day ? (
                    <span
                      key={day.date}
                      className={`gh-day l${Math.min(day.level, 4)}`}
                      title={`${day.count === 0 ? 'No' : day.count} contribution${day.count === 1 ? '' : 's'} on ${dateFmt.format(new Date(day.date + 'T00:00:00Z'))}`}
                    />
                  ) : (
                    <span key={`e${j}`} className="gh-day empty" />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted" aria-hidden="true">
        less
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`gh-day l${l}`} />
        ))}
        more
      </div>
    </section>
  )
}
