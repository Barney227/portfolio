import { useEffect, useState } from 'react'

/**
 * Tiny hash router (no dependency, works on any static host).
 * URLs: #/ (home), #/about, #/tech-stack, #/projects, #/experience, #/certifications, #/collab
 * An optional entry id jumps to that entry: #/projects/bmi-calculator
 */
export type Route = '' | 'about' | 'tech-stack' | 'projects' | 'experience' | 'certifications' | 'collab'

const routes: Route[] = ['', 'about', 'tech-stack', 'projects', 'experience', 'certifications', 'collab']

export const href = (route: Route, entryId?: string) => `#/${route}${entryId ? `/${entryId}` : ''}`

interface Location {
  route: Route
  entryId?: string
}

function parse(): Location {
  const [r, entryId] = window.location.hash.replace(/^#\/?/, '').split('/') as [Route, string | undefined]
  return routes.includes(r) ? { route: r, entryId: entryId || undefined } : { route: '' }
}

export function useRoute(): Location {
  const [loc, setLoc] = useState<Location>(parse)
  useEffect(() => {
    const onChange = () => setLoc(parse())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return loc
}
