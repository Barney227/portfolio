import { useEffect, useRef, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import { collab } from '../../content'

const field =
  'mt-1.5 block w-full rounded-xl border border-rule bg-canvas px-3.5 py-2.5 text-[15px] text-ink transition-colors duration-150 hover:border-muted focus:border-ink focus:outline-none'
const label = 'block text-[14px] text-muted'

/**
 * Quick contact form that floats beside the nav. Sending opens the visitor's
 * email app with the message filled in and addressed to `collab.email`
 * (no server needed). Closes on Escape, the ✕ button, or a click outside.
 */
export default function ContactPanel({
  open,
  onClose,
  className = '',
}: {
  open: boolean
  onClose: () => void
  className?: string
}) {
  const panel = useRef<HTMLDivElement>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!open) return
    setSent(false)
    const opener = document.activeElement as HTMLElement | null
    panel.current?.querySelector<HTMLInputElement>('input')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element
      if (!panel.current?.contains(t) && !t.closest('[data-contact-trigger]')) onClose()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
      // Give focus back to the button that opened the form (if nothing else took it).
      requestAnimationFrame(() => {
        if (!document.activeElement || document.activeElement === document.body) opener?.focus()
      })
    }
  }, [open, onClose])

  if (!open) return null

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const get = (k: string) => String(d.get(k) ?? '').trim()
    const name = `${get('first')} ${get('last')}`.trim()
    const subject = `Message from ${name}`
    const body = `${get('message')}\n\n— ${name}\n${get('email')}`
    window.location.href = `mailto:${collab.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <div
      ref={panel}
      id="contact-panel"
      role="dialog"
      aria-labelledby="contact-title"
      className={`contact-pop glass fixed z-40 rounded-[22px] p-5 sm:p-6 ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="contact-title" className="m-0 text-[20px] font-semibold tracking-tight text-ink">
          Contact
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact form"
          className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-chip hover:text-ink"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={onSubmit} className="mt-3 flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ct-first" className={label}>First name</label>
            <input id="ct-first" name="first" required autoComplete="given-name" className={field} />
          </div>
          <div>
            <label htmlFor="ct-last" className={label}>Last name</label>
            <input id="ct-last" name="last" autoComplete="family-name" className={field} />
          </div>
        </div>
        <div>
          <label htmlFor="ct-email" className={label}>Email</label>
          <input id="ct-email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="ct-message" className={label}>Message</label>
          <textarea id="ct-message" name="message" required rows={5} className={`${field} resize-y`} />
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="m-0 text-[13px] leading-snug text-muted" role="status">
            {sent
              ? 'Your email app should open with the message ready. Just hit send there.'
              : 'Opens your email app with this message addressed to me.'}
          </p>
          <button
            type="submit"
            className="shrink-0 rounded-full border border-rule bg-canvas px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-chip"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  )
}
