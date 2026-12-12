import { useEffect, useState } from 'react'
import { href, pageAt, pages, type Page } from './routes'

export { href, type Route } from './routes'

export interface Visit {
  page: Page
  scroll?: number
  focus?: string
}

// Keep shared #/projects/... and #/collab/... links working.
function current(): Visit {
  const legacy = location.hash.startsWith('#/') && pageAt(location.hash.slice(1))
  if (legacy) history.replaceState(null, '', href(legacy.route, legacy.entryId))
  return {
    page: legacy || pageAt(location.pathname) || pages[0],
    scroll: history.state?.scroll,
    focus: history.state?.focus,
  }
}

export function useRoute() {
  const [visit, setVisit] = useState(current)
  useEffect(() => {
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const pop = () => setVisit(current())
    function follow(e: MouseEvent) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = e.target instanceof Element ? e.target.closest('a') : null
      if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin || link.hash) return
      const page = pageAt(link.pathname)
      if (!page) return
      e.preventDefault()
      if (page !== pageAt(location.pathname)) {
        history.replaceState({ scroll: window.scrollY, focus: link.getAttribute('href') }, '')
        history.pushState(null, '', link.href)
      }
      setVisit({ page })
    }
    window.addEventListener('popstate', pop)
    document.addEventListener('click', follow)
    return () => {
      history.scrollRestoration = previous
      window.removeEventListener('popstate', pop)
      document.removeEventListener('click', follow)
    }
  }, [])
  return visit
}
