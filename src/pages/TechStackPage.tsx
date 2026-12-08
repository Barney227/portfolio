import { pageIntros, techStack } from '../content'
import { Icon } from '../lib/icons'
import { PageHeader } from '../components/ui'

/** Tech stack: one row of logo cards per group, with a count badge on each heading. */
export default function TechStackPage() {
  return (
    <div className="wrap pb-20">
      <PageHeader title="Tech Stack" intro={pageIntros.techStack} />
      <div className="mt-12 space-y-12">
        {techStack.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-h`}>
            <h2
              id={`${group.id}-h`}
              className="!mb-5 flex items-center gap-3 font-mono !text-sm !font-normal uppercase tracking-[0.2em] text-ink"
            >
              {group.title}
              <span
                aria-hidden="true"
                className="grid h-6 min-w-6 place-items-center rounded-full border border-rule px-1.5 text-xs tracking-normal text-muted"
              >
                {group.items.length}
              </span>
              <span className="sr-only">, {group.items.length} items</span>
            </h2>
            <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[480px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-rule bg-surface px-3 py-5 text-center transition-colors duration-150 hover:border-muted"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-chip text-ink">
                    <Icon name={item.icon} size={28} color />
                  </span>
                  <span className="text-[14px] leading-snug text-ink">{item.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
