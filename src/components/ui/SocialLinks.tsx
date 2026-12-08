import { resume, socials } from '../../content'
import { isContactUrl, isUrl } from '../../lib/links'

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
              {s.label}
              {!s.url.startsWith('tel:') && <span aria-hidden="true"> ↗</span>}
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
