import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { pageIntros, projects } from '../content'
import { ExternalLink, isUrl, PageHeader, Tags } from '../components/ui'
import { small, srcSet } from '../lib/images'

type Shot = { src: string; caption: string }

/**
 * Full project details. Projects with several screenshots show thumbnails under
 * the main image; clicking one opens a full-size viewer (arrows to browse,
 * Esc, ✕ or a click outside to close).
 */
export default function ProjectsPage() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [view, setView] = useState<{ shots: Shot[]; i: number; title: string } | null>(null)

  const show = (shots: Shot[], i: number, title: string) => {
    setView({ shots, i, title })
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  const step = (d: number) =>
    setView((v) => (v ? { ...v, i: (v.i + d + v.shots.length) % v.shots.length } : v))
  const current = view?.shots[view.i]

  return (
    <div className="wrap pb-20">
      <PageHeader title="Projects" intro={pageIntros.projects} />
      <ul className="m-0 mt-10 list-none space-y-6 p-0">
        {projects.map((p) => {
          const shots = p.screenshots ?? []
          return (
            <li
              key={p.id}
              id={p.id}
              tabIndex={-1}
              className="overflow-hidden rounded-[10px] border border-rule bg-surface outline-none"
            >
              {p.image && (
                <div className="aspect-[16/9] border-b border-rule bg-canvas">
                  {shots.length ? (
                    <button
                      type="button"
                      onClick={() => show(shots, 0, p.title)}
                      aria-label={`View screenshots of ${p.title}`}
                      className="group block h-full w-full overflow-hidden"
                    >
                      <img
                        src={p.image}
                        srcSet={srcSet(p.image)}
                        sizes="(min-width: 1024px) 860px, 100vw"
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                  ) : (
                    <img src={p.image} srcSet={srcSet(p.image)} sizes="(min-width: 1024px) 860px, 100vw" alt={`Preview of ${p.title}`} loading="lazy" className="h-full w-full object-cover" />
                  )}
                </div>
              )}
              {shots.length > 1 && (
                <ul className="m-0 flex list-none gap-2.5 overflow-x-auto border-b border-rule p-3 sm:p-4">
                  {shots.map((s, i) => (
                    <li key={s.src} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => show(shots, i, p.title)}
                        aria-label={`View screenshot: ${s.caption}`}
                        className="group block w-[132px] overflow-hidden rounded-md border border-rule bg-canvas transition-colors hover:border-muted sm:w-[160px]"
                      >
                        <img
                          src={small(s.src)}
                          alt=""
                          loading="lazy"
                          className="block aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <article aria-labelledby={`${p.id}-h`} className="p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h2 id={`${p.id}-h`} className="!m-0 !text-2xl !font-medium leading-snug" style={{ overflowWrap: 'anywhere' }}>
                    {p.title}
                  </h2>
                  {(p.credit || p.year) && <span className="meta">{[p.credit, p.year].filter(Boolean).join(' · ')}</span>}
                </div>
                <p className="mb-0 mt-2 text-ink">{p.summary}</p>
                {p.description?.map((d, i) => (
                  <p key={i} className="mb-0 mt-3 max-w-[44rem] text-muted">
                    {d}
                  </p>
                ))}
                {!!p.highlights?.length && (
                  <ul className="mb-0 mt-3 max-w-[44rem] list-disc space-y-1 pl-5 text-muted marker:text-rule">
                    {p.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
                <Tags items={p.tech} label="Built with" />
                {(isUrl(p.link) || isUrl(p.repo)) && (
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {isUrl(p.link) && <ExternalLink url={p.link}>View project</ExternalLink>}
                    {isUrl(p.repo) && <ExternalLink url={p.repo}>Source code</ExternalLink>}
                  </div>
                )}
              </article>
            </li>
          )
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label={view ? `Screenshots of ${view.title}` : 'Screenshots'}
        onClick={(e) => e.target === e.currentTarget && close()}
        onClose={() => setView(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="cert-dialog m-auto max-h-[92dvh] w-[min(1200px,94vw)] overflow-visible bg-transparent p-0"
      >
        {view && current && (
          <figure className="relative m-0">
            <img
              key={current.src}
              src={current.src}
              alt={`${view.title}: ${current.caption}`}
              className="block max-h-[82dvh] w-full rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="mt-3 text-center text-[14px] text-white/85">
              {current.caption}
              {view.shots.length > 1 && (
                <span className="ml-2 text-white/55">
                  {view.i + 1} / {view.shots.length}
                </span>
              )}
            </figcaption>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              autoFocus
              className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80"
            >
              <X size={18} aria-hidden="true" />
            </button>
            {view.shots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous screenshot"
                  className="absolute left-2.5 top-[calc(50%-1.25rem)] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next screenshot"
                  className="absolute right-2.5 top-[calc(50%-1.25rem)] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  )
}
