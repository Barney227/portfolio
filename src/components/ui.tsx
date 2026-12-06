import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { href, type Route } from '../router'
import { resume, socials } from '../content'

/** True only for a usable absolute http(s) URL. */
export const isUrl = (l?: string): l is string => !!l && /^https?:\/\/\S+$/i.test(l.trim())

/** http(s) or mailto links (used for social/contact links). */
const isContactUrl = (l?: string): boolean => !!l && /^(https?:\/\/\S+|mailto:\S+@\S+)$/i.test(l.trim())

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

/** Text links like "github ↗ linkedin ↗ résumé ↓". Entries without a usable URL are skipped. */
export function SocialLinks({ className = '', withResume = true }: { className?: string; withResume?: boolean }) {
  const links = socials.filter((s) => isContactUrl(s.url))
  if (!links.length && !(withResume && resume)) return null
  const cls = 'rounded font-mono text-sm text-muted underline-offset-4 transition-colors duration-150 hover:text-ink hover:underline'
  return (
    <ul aria-label="Links" className={`m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 ${className}`}>
      {links.map((s) => {
        const external = isUrl(s.url)
        return (
          <li key={s.id}>
            <a href={s.url} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
              {s.label} <span aria-hidden="true">↗</span>
              {external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </li>
        )
      })}
      {withResume && resume && (
        <li>
          <a href={resume.file} download className={cls}>
            {resume.label} <span aria-hidden="true">↓</span>
            <span className="sr-only"> (PDF download)</span>
          </a>
        </li>
      )}
    </ul>
  )
}

/** Title block at the top of a module page. Receives focus after navigation. */
export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="pb-2 pt-12 md:pt-16">
      <a href={href('')} className="meta rounded transition-colors duration-150 hover:text-ink">
        ← Back to home
      </a>
      <h1
        id="page-title"
        tabIndex={-1}
        className="mb-0 mt-4 font-pixel font-normal leading-[1.1] tracking-tight outline-none"
        style={{ fontSize: 'clamp(32px, 5vw, 48px)', overflowWrap: 'anywhere' }}
      >
        {title}
      </h1>
      {intro && <p className="mb-0 mt-3 max-w-[40rem] text-muted">{intro}</p>}
    </header>
  )
}

export function Tags({ items, label, className = 'mt-4' }: { items?: string[]; label: string; className?: string }) {
  if (!items?.length) return null
  return (
    <ul aria-label={label} className={`m-0 flex list-none flex-wrap gap-2 p-0 ${className}`}>
      {items.map((t, i) => (
        <li key={`${t}-${i}`} className="rounded-full bg-chip px-3 py-1 font-mono text-[13px] text-ink">
          {t}
        </li>
      ))}
    </ul>
  )
}

export function ExternalLink({ url, children }: { url: string; children: ReactNode }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1 rounded text-[15px] text-ink underline underline-offset-4"
    >
      {children} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}
