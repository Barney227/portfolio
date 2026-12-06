import Profile from '../components/Profile'
import Highlights from '../components/Highlights'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Certifications from '../components/Certifications'

/** Home: profile + quick facts + short, numbered summaries of each module. */
export default function HomePage() {
  return (
    <>
      <Profile />
      <Highlights />
      <Projects index={1} />
      <Experience index={2} />
      <Certifications index={3} />
    </>
  )
}
