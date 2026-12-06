import Profile from '../components/home/Profile'
import Highlights from '../components/home/Highlights'
import ProjectsPreview from '../components/home/ProjectsPreview'
import ExperiencePreview from '../components/home/ExperiencePreview'
import CertificationsPreview from '../components/home/CertificationsPreview'

/** Home: profile + quick facts + short, numbered previews of each module. */
export default function HomePage() {
  return (
    <>
      <Profile />
      <Highlights />
      <ProjectsPreview index={1} />
      <ExperiencePreview index={2} />
      <CertificationsPreview index={3} />
    </>
  )
}
