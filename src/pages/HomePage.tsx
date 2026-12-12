import Profile from '../components/home/Profile'
import Highlights from '../components/home/Highlights'
import ProjectsPreview from '../components/home/ProjectsPreview'
import Services from '../components/home/Services'
import ExperiencePreview from '../components/home/ExperiencePreview'
import CertificationsPreview from '../components/home/CertificationsPreview'
import GithubActivity from '../components/home/GithubActivity'
import GuideTour from '../components/fx/GuideTour'
import Closing from '../components/home/Closing'

/** Home: profile + quick facts + short, numbered previews of each module. */
export default function HomePage() {
  return (
    <>
      <Profile />
      <Highlights />
      <ProjectsPreview index={1} />
      <Services index={2} />
      <ExperiencePreview index={3} />
      <CertificationsPreview index={4} />
      <GithubActivity index={5} />
      <Closing index={6} />
      <GuideTour />
    </>
  )
}
