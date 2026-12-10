import { pageIntros, techStack } from '../content'
import { PageHeader } from '../components/ui'

/**
 * Tech stack: two columns of groups, each a small muted label over a list of
 * plain rows. Long lists scroll inside their box and fade out at the bottom.
 */
export default function TechStackPage() {
  return (
    <div className="wrap pb-20">
      <PageHeader title="Stack" intro={pageIntros.techStack} />
      <div className="mt-12 grid items-start gap-x-8 gap-y-10 md:grid-cols-2">
        {techStack.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-h`} className="flex min-w-0 flex-col gap-4">
            <h2 id={`${group.id}-h`} className="m-0 text-[14px] font-medium text-muted">
              {group.title}
            </h2>
            <ul
              className="stack-list m-0 list-none p-0"
              tabIndex={group.items.length > 5 ? 0 : undefined}
              aria-label={group.items.length > 5 ? `${group.title}, ${group.items.length} items` : undefined}
            >
              {group.items.map((item) => (
                <li key={item.name} className="border-t border-rule py-3.5 text-[16px] font-medium leading-6 text-ink">
                  {item.name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
