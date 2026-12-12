import { useState, type FormEvent } from 'react'
import { collab, processSteps, services } from '../content'
import { PageHeader, SocialLinks } from '../components/ui'
import CopyEmail from '../components/fx/CopyEmail'
import Poke from '../components/fx/Poke'

const field =
  'mt-1.5 block w-full rounded-lg border border-rule bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 transition-colors duration-150 hover:border-muted'
const label = 'block text-[15px] font-medium text-ink'

type Status = 'idle' | 'sending' | 'sent' | 'error'

/**
 * Collab: visitors leave their details and the message is delivered straight to
 * `collab.email` through Web3Forms (or FormSubmit as a fallback). Nothing opens on the
 * visitor's side; they see a confirmation here.
 */
export default function CollabPage({ entryId }: { entryId?: string }) {
  const inquiry = services.find((service) => service.id === entryId)?.title ?? collab.types[0]
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    const get = (k: string) => String(d.get(k) ?? '').trim()
    if (get('_honey')) return // a bot filled the hidden field

    setStatus('sending')

    const subject = `${get('type') || 'Collab'} — ${get('name')} (portfolio)`
    const fields = {
      name: get('name'),
      email: get('email'),
      organization: get('org') || '—',
      about: get('type'),
      message: get('message'),
    }
    // Web3Forms when an access key is set, otherwise FormSubmit (see `collab` in content.ts).
    const request = collab.web3formsKey
      ? {
          url: 'https://api.web3forms.com/submit',
          body: { access_key: collab.web3formsKey, subject, from_name: 'Portfolio · Collab form', ...fields },
        }
      : {
          url: collab.formEndpoint,
          body: {
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            ...(collab.autoReply ? { _autoresponse: collab.autoReply } : {}),
            ...fields,
          },
        }

    try {
      const res = await fetch(request.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(request.body),
      })
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string }
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `Request failed (${res.status})`)
      form.reset()
      setStatus('sent')
    } catch (err) {
      // Visitors see a plain message; the technical reason (e.g. "form needs activation") goes to the console.
      console.warn('Collab form not sent:', err instanceof Error ? err.message : err)
      setStatus('error')
    }
  }

  return (
    <div className="wrap pb-20">
      <PageHeader title={collab.title} intro={collab.intro} />

      <div className="mt-10 grid gap-10 md:grid-cols-[3fr_2fr] md:gap-14">
        <form onSubmit={onSubmit} className="space-y-5" aria-describedby="collab-note">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className={label}>
                Name <span aria-hidden="true" className="text-muted">*</span>
              </label>
              <input id="c-name" name="name" required autoComplete="name" className={field} placeholder="Juan Dela Cruz" />
            </div>
            <div>
              <label htmlFor="c-email" className={label}>
                Email <span aria-hidden="true" className="text-muted">*</span>
              </label>
              <input
                id="c-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={field}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="c-org" className={label}>
                Organization <span className="font-normal text-muted">(optional)</span>
              </label>
              <input id="c-org" name="org" autoComplete="organization" className={field} placeholder="School or company" />
            </div>
            <div>
              <label htmlFor="c-type" className={label}>
                What’s this about?
              </label>
              <select key={inquiry} id="c-type" name="type" className={field} defaultValue={inquiry}>
                {collab.types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="c-message" className={label}>
              Message <span aria-hidden="true" className="text-muted">*</span>
            </label>
            <textarea
              id="c-message"
              name="message"
              required
              rows={6}
              className={`${field} resize-y`}
              placeholder="Tell me a bit about your idea, timeline and how I can help."
            />
          </div>

          {/* Hidden from people; bots that fill it in are ignored. */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-full bg-ink px-6 py-2.5 text-[15px] font-medium text-canvas transition-opacity duration-150 hover:opacity-85 disabled:cursor-wait disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p id="collab-note" className="meta m-0">
              Goes straight to my inbox.{collab.web3formsKey || !collab.autoReply ? '' : ' You’ll get a confirmation email.'}
            </p>
          </div>

          <p role="status" className="m-0 min-h-[1.5em] text-[15px]">
            {status === 'sent' && (
              <span className="text-ink">Thanks! Your message was sent. I’ll get back to you soon.</span>
            )}
            {status === 'error' && (
              <span className="text-muted">
                Sorry, your message couldn’t be sent right now. Please email me directly at{' '}
                <a href={`mailto:${collab.email}`} className="text-ink underline underline-offset-4">
                  {collab.email}
                </a>
                .
              </span>
            )}
          </p>
        </form>

        <aside aria-labelledby="collab-other" className="md:border-l md:border-rule md:pl-10">
          <h2 id="collab-other" className="!m-0 font-mono !text-sm !font-normal lowercase tracking-wide text-muted">
            other ways to reach me
          </h2>
          <div className="mt-4">
            <CopyEmail email={collab.email} />
          </div>
          <a
            href={`mailto:${collab.email}`}
            className="mt-2 inline-block text-[14px] text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            or open your email app →
          </a>
          {collab.phone && (
            <a
              href={collab.phone.url}
              className="mt-2 block text-lg font-medium text-ink underline-offset-4 hover:underline"
            >
              {collab.phone.label}
            </a>
          )}
          <SocialLinks className="mt-5" />
          <section className="mt-10 border-t border-rule pt-6">
            <h2 className="meta lowercase">How I work</h2>
            <ol className="mt-5 space-y-5">
              {processSteps.map(([step, detail], i) => (
                <li key={step} className="flex gap-3">
                  <span className="meta pt-0.5" aria-hidden="true">0{i + 1}</span>
                  <div className="text-base">
                    <h3 className="font-medium">{step}</h3>
                    <p className="mt-1 text-muted">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <Poke className="mt-8 max-w-[260px] border-t border-rule pt-5 lg:hidden" />
        </aside>
      </div>
    </div>
  )
}
