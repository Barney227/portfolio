import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

/**
 * Pill button that copies an email address. It turns green with "Email copied"
 * for a moment, and a small toast confirms it at the bottom of the screen.
 */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Clipboard blocked: fall back to opening the email app.
      window.location.href = `mailto:${email}`
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        title="Copy email address"
        data-copied={copied || undefined}
        className="copy-email inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2 text-[14px] font-medium text-ink transition-colors duration-150 hover:border-muted"
      >
        {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span className="break-all text-left">{copied ? 'Email copied' : email}</span>
      </button>
      <p role="status" className="sr-only">{copied ? 'Email address copied to clipboard' : ''}</p>
      {copied && (
        <div className="toast glass fixed bottom-6 left-1/2 z-50 flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-ink" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Email copied
        </div>
      )}
    </>
  )
}
