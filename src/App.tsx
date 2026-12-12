import { lazy, Suspense, useLayoutEffect, useRef, type ComponentType } from 'react'
import Header from './components/layout/Header'
import ClickBurst from './components/fx/ClickBurst'
import HomePage from './pages/HomePage'
import { useRoute, type Route, type Visit } from './router'
import { metadata } from './routes'
import { useTheme } from './hooks/useTheme'

const components: Record<Route, ComponentType<{ entryId?: string }>> = {
  '': HomePage,
  about: lazy(() => import('./pages/AboutPage')),
  'tech-stack': lazy(() => import('./pages/TechStackPage')),
  projects: lazy(() => import('./pages/ProjectsPage')),
  experience: lazy(() => import('./pages/ExperiencePage')),
  certifications: lazy(() => import('./pages/CertificationsPage')),
  collab: lazy(() => import('./pages/CollabPage')),
}

// Inside Suspense so the destination has its full layout before restoring scroll.
function PageContent({ visit }: { visit: Visit }) {
  const { page } = visit
  const Component = components[page.route]
  const first = useRef(true)
  useLayoutEffect(() => {
    const { canonical, tags } = metadata(page)
    document.title = page.title
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
    for (const [name, value] of Object.entries(tags)) {
      document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.setAttribute('content', value)
    }

    window.scrollTo({ top: visit.scroll ?? 0, behavior: 'instant' })
    const target = visit.focus && document.querySelector<HTMLElement>(`main a[href="${CSS.escape(visit.focus)}"]`)
    if (target) target.focus({ preventScroll: true })
    else if (!first.current) document.querySelector('h1')?.focus({ preventScroll: true })
    first.current = false
  }, [visit, page])

  return <Component key={page.entryId} entryId={page.entryId} />
}

export default function App() {
  const { pref, setPref } = useTheme()
  const visit = useRoute()
  const { route } = visit.page
  return (
    <div className="isolate lg:flex lg:items-start">
      {route === '' && <div className="clouds" aria-hidden="true" />}
      <ClickBurst />
      <Header pref={pref} onThemeChange={setPref} route={route} />
      <main className="page-rise min-w-0 lg:flex-1">
        <Suspense fallback={<p role="status" className="wrap section meta">Loading…</p>}>
          <PageContent visit={visit} />
        </Suspense>
      </main>
    </div>
  )
}
