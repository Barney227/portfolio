import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { collab, home, profile } from '../../content'
import { href } from '../../router'
import CodingCloud from './CodingCloud'

export default function Closing({ index }: { index: number }) {
  function backToTop() {
    document.getElementById('profile-name')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }

  return (
    <footer className="wrap section pb-10 lg:pb-24">
      <h2 className="!m-0 border-b border-rule pb-3 font-mono !text-sm !font-normal lowercase tracking-wide">
        <span aria-hidden="true" className="text-muted">{String(index).padStart(2, '0')} — </span>
        {home.closing}
      </h2>
      <div className="flex flex-wrap items-end justify-between gap-5 py-12 md:py-16">
        <div>
          <p className="text-muted">{home.question}</p>
          <p className="mt-2 text-balance text-[clamp(28px,4vw,42px)] font-medium leading-tight tracking-tight">{home.invitation}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a className="action-pill" href={href('collab')}>{collab.projectLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="action-link" href={`mailto:${collab.email}`}><Mail size={16} aria-hidden="true" /> {home.email}</a>
          </div>
        </div>
        <div className="ml-auto"><CodingCloud /></div>
      </div>
      <div className="meta flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <button type="button" onClick={backToTop} className="inline-flex items-center gap-2 py-2 hover:text-ink">
          {home.top} <ArrowUp size={14} aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}
