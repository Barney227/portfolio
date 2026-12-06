import { certifications, pageIntros } from '../content'
import { ExternalLink, isUrl, PageHeader } from '../components/ui'

/** Full certification details. */
export default function CertificationsPage() {
  return (
    <div className="wrap pb-20">
      <PageHeader title="Certifications" intro={pageIntros.certifications} />
      <ul className="m-0 mt-10 list-none border-t border-rule p-0">
        {certifications.map((c) => {
          const meta = [c.issuer, c.date].filter(Boolean)
          return (
            <li key={c.id} id={c.id} className="border-b border-rule py-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h2 className="!m-0 !text-xl !font-medium leading-snug" style={{ overflowWrap: 'anywhere' }}>
                  {c.title}
                </h2>
                {meta.length > 0 && <span className="meta shrink-0">{meta.join(' · ')}</span>}
              </div>
              {c.description && <p className="mb-0 mt-2 max-w-[44rem] text-muted">{c.description}</p>}
              {c.credentialId && <p className="meta mb-0 mt-2">Credential ID: {c.credentialId}</p>}
              {isUrl(c.link) && (
                <div className="mt-3">
                  <ExternalLink url={c.link}>Verify credential</ExternalLink>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
