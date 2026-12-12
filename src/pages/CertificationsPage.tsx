import { useCertificateViewer } from '../components/ui/useCertificateViewer'
import { certifications, pageIntros } from '../content'
import { ExternalLink, isUrl, PageHeader } from '../components/ui'

/**
 * Certifications: each entry shows a thumbnail of the certificate beside its
 * details. Clicking the thumbnail opens it full size (Esc, ✕ or a click outside closes it).
 */
export default function CertificationsPage() {
  const { show, viewer } = useCertificateViewer()
  return (
    <div className="wrap pb-20">
      <PageHeader title="Certifications" intro={pageIntros.certifications} />
      <ul className="m-0 mt-10 list-none border-t border-rule p-0">
        {certifications.map((c) => {
          const meta = [c.issuer, c.date].filter(Boolean)
          return (
            <li key={c.id} id={c.id} className="flex flex-col gap-5 border-b border-rule py-7 sm:flex-row sm:gap-7">
              {c.image && (
                <button
                  type="button"
                  onClick={() => show(c)}
                  aria-label={`View certificate: ${c.title}`}
                  className="group block w-full shrink-0 self-start overflow-hidden rounded-xl border border-rule bg-chip sm:w-[220px]"
                >
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className="block aspect-[auto_3/2] w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              )}
              <div className="min-w-0 flex-1">
                {c.kind && <p className="meta m-0 mb-1.5">{c.kind}</p>}
                <h2 className="!m-0 !text-xl !font-medium leading-snug" style={{ overflowWrap: 'anywhere' }}>
                  {c.title}
                </h2>
                {meta.length > 0 && <p className="mb-0 mt-1.5 text-[15px] text-muted">{meta.join(' · ')}</p>}
                {c.description && <p className="mb-0 mt-3 max-w-[44rem] text-muted">{c.description}</p>}
                {c.credentialId && <p className="meta mb-0 mt-3">Credential ID: {c.credentialId}</p>}
                {isUrl(c.link) && (
                  <div className="mt-3">
                    <ExternalLink url={c.link}>Verify credential</ExternalLink>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>

      {viewer}
    </div>
  )
}
