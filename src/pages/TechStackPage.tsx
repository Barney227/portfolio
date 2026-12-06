import { pageIntros, techStack } from '../content'
import { PageHeader, Tags } from '../components/ui'

/** Tech stack grouped by full-stack layer (Frontend, Backend, Database...). */
export default function TechStackPage() {
  return (
    <div className="wrap pb-20">
      <PageHeader title="Tech Stack" intro={pageIntros.techStack} />
      <ul className="m-0 mt-10 list-none border-t border-rule p-0">
        {techStack.map((layer) => (
          <li
            key={layer.id}
            id={layer.id}
            className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"
          >
            <div>
              <h2 className="!m-0 !text-xl !font-medium leading-snug">{layer.title}</h2>
              {layer.description && <p className="mb-0 mt-1 text-[15px] text-muted">{layer.description}</p>}
            </div>
            <Tags items={layer.items} label={`${layer.title} technologies`} className="self-center" />
          </li>
        ))}
      </ul>
    </div>
  )
}
