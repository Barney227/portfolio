import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ProjectCards } from '../components/home/ProjectsPreview'
import { href } from '../router'
import { collab, pageIntros, projects, type ProjectShot } from '../content'
import { ExternalLink, isUrl, PageHeader, Tags } from '../components/ui'
import { small, srcSet } from '../lib/images'

/**
 * Full project details. Projects with several screenshots show thumbnails under
 * the main image; clicking one opens a full-size viewer (arrows to browse,
 * Esc, ✕ or a click outside to close).
 */
export default function ProjectsPage({ entryId }: { entryId?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [view, setView] = useState<{ shots: ProjectShot[]; i: number; title: string } | null>(null)

  const show = (shots: ProjectShot[], i: number, title: string) => {
    setView({ shots, i, title })
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  const step = (d: number) =>
    setView((v) => (v ? { ...v, i: (v.i + d + v.shots.length) % v.shots.length } : v))
  const current = view?.shots[view.i]

  const p = projects.find(project => project.id === entryId)
  if (!p) {
    return (
      <div className="wrap pb-20">
        <PageHeader title="Projects" intro={pageIntros.projects} />
        <div className="mt-10"><ProjectCards /></div>
      </div>
    )
  }
  const shots = p.demos?.length
    ? p.demos.flatMap(demo => demo.screenshots)
    : p.screenshots?.length ? p.screenshots : (p.image ? [{ src: p.image, caption: p.title }] : [])

  return (
    <article className="wrap pb-20">
      <PageHeader title={p.title} intro={p.summary} backToProjects />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <p className="meta">{[p.credit, p.year, p.projectType].filter(Boolean).join(' · ')}</p>
        {isUrl(p.repo) && (
          <ExternalLink url={p.repo}>
            {p.repoLabel ?? 'View GitHub'}
            <span className="sr-only"> for {p.title} (opens in a new tab)</span>
          </ExternalLink>
        )}
      </div>
      {p.demos?.length ? (
        <div className="mt-9">
          <div className="grid gap-5 md:grid-cols-2">
            {p.demos.map(demo => (
              <section key={demo.url} className="overflow-hidden rounded-xl border border-rule bg-surface">
                <div className="flex flex-wrap items-center justify-between gap-x-2 px-4 py-2">
                  <h2 className="text-base font-medium">{demo.label}</h2>
                  {isUrl(demo.url) && (
                    <a href={demo.url} target="_blank" rel="noopener noreferrer" className="action-link">
                      Live demo <span aria-hidden="true">↗</span>
                      <span className="sr-only">of the {demo.label.toLowerCase()} (opens in a new tab)</span>
                    </a>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 px-3 pb-3">
                  {demo.screenshots.map((shot, i) => (
                    <button key={shot.src} type="button"
                      className={`group aspect-video overflow-hidden rounded-md border border-rule hover:border-muted ${i === 0 ? 'col-span-2' : ''}`}
                      onClick={() => show(shots, shots.indexOf(shot), p.title)}
                      aria-label={`View screenshot of ${demo.label}: ${shot.caption}`}>
                      <img src={small(shot.src)} alt="" loading={i === 0 ? 'eager' : 'lazy'}
                        className="block h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]" />
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {p.demoNote && <p className="mt-4 text-sm leading-relaxed text-muted">{p.demoNote}</p>}
        </div>
      ) : (
        <div className="mt-9 overflow-hidden rounded-xl border border-rule bg-surface">
          {p.image && (
            <div className="aspect-video bg-canvas">
                <button
                  type="button"
                  onClick={() => show(shots, 0, p.title)}
                  aria-label={`View screenshots of ${p.title}`}
                  className="group block h-full w-full overflow-hidden focus-visible:-outline-offset-4"
                >
                  <img
                    src={p.image}
                    srcSet={srcSet(p.image)}
                    sizes="(min-width: 1024px) 952px, 100vw"
                    alt=""
                    fetchPriority="high"
                    className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
                  />
                </button>
            </div>
          )}
          {shots.length > 1 && (
            <ul className="m-0 flex list-none gap-2.5 overflow-x-auto border-t border-rule p-3 sm:p-4">
              {shots.map((s, i) => (
                <li key={s.src} className="min-w-0 flex-1 sm:flex-none">
                  <button
                    type="button"
                    onClick={() => show(shots, i, p.title)}
                    aria-label={`View screenshot: ${s.caption}`}
                    className="group block w-full focus-visible:-outline-offset-4 overflow-hidden rounded-md border border-rule bg-canvas transition-colors hover:border-muted sm:w-[160px]"
                  >
                    <img
                      src={small(s.src)}
                      alt=""
                      loading="lazy"
                      className="block aspect-[16/9] w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.04]"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="mt-12 grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-16">
        <div className="space-y-9">
          {[
            ['The problem', p.problem],
            ['What I built', p.solution],
            ['Technical decisions', p.decision],
            ['The result', p.outcome],
          ].map(([title, copy]) => (
            <section key={title}>
              <h2 className="text-xl font-medium">{title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{copy}</p>
            </section>
          ))}
        </div>
        <aside className="space-y-8 border-t border-rule pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0">
          <div>
            <h2 className="meta">Built with</h2>
            <Tags items={p.tech} label="Built with" />
          </div>
          {!!p.highlights?.length && (
            <section>
              <h2 className="meta">Key features</h2>
              <ul className="mt-4 list-disc space-y-3 pl-4 text-base text-muted">
                {p.highlights.map(h => <li key={h}>{h}</li>)}
              </ul>
            </section>
          )}
          {isUrl(p.link) && <ExternalLink url={p.link}>View project</ExternalLink>}
        </aside>
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-7">
        <a className="action-link" href={href('projects')}>← All projects</a>
        <a className="action-pill" href={href('collab', p.service)}>{collab.projectLabel} ↗</a>
      </div>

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
            <figcaption aria-live="polite" className="mt-3 text-center text-[14px] text-white/85">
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
    </article>
  )
}
