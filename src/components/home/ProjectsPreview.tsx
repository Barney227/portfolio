import { homeLimits, projects } from '../../content'
import { href } from '../../router'
import { SectionHeader } from '../ui'
import { srcSet } from '../../lib/images'

/** Home-page summary: thumbnail, title and one-line summary per project. */
export default function ProjectsPreview({ index }: { index: number }) {
  return (
    <section aria-labelledby="projects-h" className="wrap section">
      <SectionHeader id="projects-h" title="Projects" route="projects" index={index} />
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, homeLimits.projects).map((p) => (
          <li key={p.id}>
            <a
              href={href('projects', p.id)}
              className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-rule bg-surface transition-colors duration-150 hover:border-muted"
            >
              {p.image && (
                <div className="aspect-[16/10] border-b border-rule bg-canvas">
                  <img
                    src={p.image}
                    srcSet={srcSet(p.image)}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="p-5">
                <h3 className="m-0 text-xl font-medium leading-snug" style={{ overflowWrap: 'anywhere' }}>
                  {p.title}
                </h3>
                <p className="mb-0 mt-2 text-muted">{p.summary}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
