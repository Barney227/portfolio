import { useCertificateViewer } from '../ui/useCertificateViewer'
import { certifications, homeLimits } from '../../content'
import { isUrl, SectionHeader } from '../ui'

/** Home-page summary: credential title, issuer and an optional verify link. */
export default function CertificationsPreview({ index }: { index: number }) {
  const { show, viewer } = useCertificateViewer()
  return (
    <section aria-labelledby="certifications-h" className="wrap section">
      <SectionHeader id="certifications-h" title="Certifications" route="certifications" index={index} />
      <ul className="m-0 list-none p-0">
        {certifications.slice(0, homeLimits.certifications).map((c) => {
          const meta = [c.issuer, c.date].filter(Boolean)
          return (
            <li
              key={c.id}
              className="flex flex-col gap-1 border-b border-rule py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <span className="min-w-0 flex-1 font-medium" style={{ overflowWrap: 'anywhere' }}>
                {c.image ? (
                  <button type="button" onClick={() => show(c)} className="text-left underline-offset-4 hover:underline">
                    {c.title} <span aria-hidden="true" className="text-muted">↗</span>
                  </button>
                ) : c.title}
              </span>
              {meta.length > 0 && <span className="meta shrink-0 uppercase tracking-wider">{meta.join(' · ')}</span>}
              {isUrl(c.link) && (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="shrink-0 rounded font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4"
                >
                  Verify<span className="sr-only"> {c.title} (opens in a new tab)</span> ↗
                </a>
              )}
            </li>
          )
        })}
      </ul>
      {viewer}
    </section>
  )
}
