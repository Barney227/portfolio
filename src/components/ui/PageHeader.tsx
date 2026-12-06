import { href } from '../../router'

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
