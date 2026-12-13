import { ArrowUpRight } from 'lucide-react'
import { home, homeLimits, projects } from '../../content'
import { href } from '../../router'
import { SectionHeader, Tags } from '../ui'
import { srcSet } from '../../lib/images'

export function ProjectCards({ limit }: { limit?: number }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {projects.slice(0, limit).map(p => {
        const wide = p.featured || !!p.demos?.length
        return (
          <li key={p.id} className={wide ? 'sm:col-span-2' : ''}>
            <a href={href('projects', p.id)}
              className={`group flex h-full flex-col overflow-hidden rounded-xl border border-rule bg-surface transition-colors hover:border-muted ${wide ? 'md:grid md:grid-cols-[1fr_1.3fr] md:items-center' : ''}`}>
              {p.image && (
                <div className={wide ? 'overflow-hidden px-5 pt-5 md:order-last md:py-7 md:pl-0 md:pr-7' : 'aspect-video overflow-hidden border-b border-rule'}>
                  <img src={p.image} srcSet={srcSet(p.image)} alt="" loading="lazy"
                    sizes="(min-width: 1080px) 510px, (min-width: 768px) 52vw, 100vw"
                    className={`aspect-video w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025] ${wide ? 'rounded-lg' : ''}`} />
                </div>
              )}
              <div className={`flex flex-1 flex-col items-start p-5 ${wide ? 'md:p-8' : 'sm:p-6'}`}>
                <p className="meta flex flex-wrap gap-x-2 text-xs">
                  {wide && <span className="text-ink">{p.featured ? home.featured : home.demos} ·</span>}
                  {p.credit} · {p.year}
                </p>
                <h3 className={`mt-3 font-medium leading-tight tracking-tight ${wide ? 'text-3xl' : 'text-2xl'}`}>{p.title}</h3>
                <p className="mt-2 text-base text-muted">{p.summary}</p>
                <Tags items={p.tech?.slice(0, 3)} label="Built with" className="mt-5" />
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium">
                  {home.read}
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default function ProjectsPreview({ index }: { index: number }) {
  return (
    <section aria-labelledby="projects-h" className="wrap section">
      <SectionHeader id="projects-h" title={home.selected} route="projects" index={index} linkLabel="All projects" />
      <ProjectCards limit={homeLimits.projects} />
    </section>
  )
}
