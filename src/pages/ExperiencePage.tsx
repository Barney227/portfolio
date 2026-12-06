import { experience, pageIntros } from '../content'
import { PageHeader } from '../components/ui'
import Timeline from '../components/experience/Timeline'

/** Full experience timeline with details and skills. */
export default function ExperiencePage() {
  return (
    <div className="wrap pb-20">
      <PageHeader title="Experience" intro={pageIntros.experience} />
      <div className="mt-10">
        <Timeline entries={experience} full />
      </div>
    </div>
  )
}
