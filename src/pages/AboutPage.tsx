import { about, pageIntros } from '../content'
import { PageHeader } from '../components/ui'
import PhotoStack from '../components/about/PhotoStack'

/** About: the fanned photo stack beside the full story. */
export default function AboutPage() {
  return (
    <div className="wrap pb-20">
      <PageHeader title="About" intro={pageIntros.about} />
      <div className="mt-12 grid items-center gap-10 md:grid-cols-[9fr_11fr] md:gap-14">
        <PhotoStack photos={about.photos} />
        <div className="flex min-w-0 max-w-[36rem] flex-col gap-5 text-[17px] leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="m-0">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
