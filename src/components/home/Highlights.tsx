import { highlights } from '../../content'

/** Quick-facts strip under the profile (school, awards, organizations). */
export default function Highlights() {
  if (!highlights.length) return null
  return (
    <section aria-label="Highlights" className="wrap pt-12 md:pt-16">
      <ul className="m-0 grid list-none grid-cols-1 overflow-hidden rounded-[10px] border border-rule p-0 sm:grid-cols-2">
        {highlights.map((h) => (
          <li key={h.id} className="border-rule px-5 py-4 not-first:border-t sm:even:border-l sm:nth-2:border-t-0">
            <p className="m-0 font-medium leading-snug text-ink" style={{ overflowWrap: 'anywhere' }}>
              {h.title}
            </p>
            <p className="m-0 mt-1 font-mono text-xs uppercase tracking-wider text-muted">{h.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
