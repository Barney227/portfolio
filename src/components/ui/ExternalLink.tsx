import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

/** Underlined link that opens in a new tab, with an ↗ icon. */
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
