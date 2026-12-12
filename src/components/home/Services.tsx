import { ArrowUpRight } from 'lucide-react'
import { collab, services } from '../../content'
import { Icon } from '../../lib/icons'
import { href } from '../../router'
import { SectionHeader } from '../ui'

export default function Services({ index }: { index: number }) {
  return (
    <section aria-labelledby="services-h" className="wrap section">
      <SectionHeader id="services-h" title="Services" index={index} route="collab" linkLabel={collab.projectLabel} />
      <ul className="grid gap-px overflow-hidden rounded-[10px] border border-rule bg-rule md:grid-cols-3">
        {services.map(({ id, icon, title, summary }) => (
          <li key={id} className="flex">
            <a
              href={href('collab', id)}
              aria-label={`Ask about ${title.toLowerCase()}`}
              className="group w-full bg-canvas p-5 transition-colors hover:bg-chip focus-visible:-outline-offset-4 md:max-xl:px-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <Icon name={icon} size={24} />
                <ArrowUpRight size={18} aria-hidden="true" className="text-muted transition-transform group-hover:text-ink motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
              </div>
              <h3 className="text-xl font-medium leading-snug md:max-xl:text-lg">{title}</h3>
              <p className="mt-2 text-base text-muted">{summary}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
