import { useEffect, useRef } from 'react'
import Header from './components/layout/Header'
import ClickBurst from './components/fx/ClickBurst'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import TechStackPage from './pages/TechStackPage'
import ProjectsPage from './pages/ProjectsPage'
import ExperiencePage from './pages/ExperiencePage'
import CertificationsPage from './pages/CertificationsPage'
import CollabPage from './pages/CollabPage'
import { profile } from './content'
import { useRoute, type Route } from './router'
import { useTheme } from './hooks/useTheme'

const pages: Record<Route, { title: string; Component: (props: { entryId?: string }) => React.JSX.Element }> = {
  '': { title: '', Component: HomePage },
  about: { title: 'About', Component: AboutPage },
  'tech-stack': { title: 'Stack', Component: TechStackPage },
  projects: { title: 'Projects', Component: ProjectsPage },
  experience: { title: 'Experience', Component: ExperiencePage },
  certifications: { title: 'Certifications', Component: CertificationsPage },
  collab: { title: 'Collab', Component: CollabPage },
}

export default function App() {
  const { pref, setPref } = useTheme()
  const { route, entryId } = useRoute()
  const first = useRef(true)
  const { title, Component } = pages[route]

  // Page title, scroll position and focus after each navigation.
  useEffect(() => {
    document.title = title ? `${title} · ${profile.name}` : `${profile.name} · Portfolio`
    const target = route !== 'collab' && entryId ? document.getElementById(entryId) : null
    if (target) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
      target.focus({ preventScroll: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (!first.current) document.getElementById('page-title')?.focus({ preventScroll: true })
    }
    first.current = false
  }, [route, entryId, title])

  return (
    <div className="isolate lg:flex lg:items-start">
      {route === '' && <div className="world-map" aria-hidden="true" />}
      <ClickBurst />
      <Header pref={pref} onThemeChange={setPref} route={route} />
      <main className="page-rise min-w-0 lg:flex-1">
        <Component entryId={entryId} />
      </main>
    </div>
  )
}
