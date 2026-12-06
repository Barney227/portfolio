import { href, type Route } from '../../router'

/** Home-page section heading, numbered like "01 — projects", with a "View all" link to its module page. */
export function SectionHeader({ id, title, route, index }: { id: string; title: string; route: Route; index: number }) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule pb-3">
      <h2 id={id} className="!m-0 font-mono !text-sm !font-normal lowercase tracking-wide text-muted">
        <span aria-hidden="true">{String(index).padStart(2, '0')} — </span>
        <span className="text-ink">{title}</span>
      </h2>
      <a
        href={href(route)}
        className="rounded font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-150 hover:text-ink"
      >
        View all<span className="sr-only"> {title.toLowerCase()}</span> →
      </a>
    </div>
  )
}
