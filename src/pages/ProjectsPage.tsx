import { pageIntros, projects } from '../content'
import { ExternalLink, isUrl, PageHeader, Tags } from '../components/ui'

/** Full project details. */
export default function ProjectsPage() {
  return (
    <div className="wrap pb-20">
      <PageHeader title="Projects" intro={pageIntros.projects} />
      <ul className="m-0 mt-10 list-none space-y-6 p-0">
        {projects.map((p) => (
          <li
            key={p.id}
            id={p.id}
            tabIndex={-1}
            className="overflow-hidden rounded-[10px] border border-rule bg-surface outline-none"
          >
            {p.image && (
              <div className="aspect-[16/9] border-b border-rule bg-canvas">
                <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className="h-full w-full object-cover" />
              </div>
            )}
            <article aria-labelledby={`${p.id}-h`} className="p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 id={`${p.id}-h`} className="!m-0 !text-2xl !font-medium leading-snug" style={{ overflowWrap: 'anywhere' }}>
                  {p.title}
                </h2>
                {p.year && <span className="meta">{p.year}</span>}
              </div>
              <p className="mb-0 mt-2 text-ink">{p.summary}</p>
              {p.description?.map((d, i) => (
                <p key={i} className="mb-0 mt-3 max-w-[44rem] text-muted">
                  {d}
                </p>
              ))}
              {!!p.highlights?.length && (
                <ul className="mb-0 mt-3 max-w-[44rem] list-disc space-y-1 pl-5 text-muted marker:text-rule">
                  {p.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}
              <Tags items={p.tech} label="Built with" />
              {(isUrl(p.link) || isUrl(p.repo)) && (
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {isUrl(p.link) && <ExternalLink url={p.link}>View project</ExternalLink>}
                  {isUrl(p.repo) && <ExternalLink url={p.repo}>Source code</ExternalLink>}
                </div>
              )}
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}
