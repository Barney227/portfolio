import { collab, navLinks, pageIntros, profile, projects, services } from './content.ts'

export type Route = typeof navLinks[number]['path']
export const href = (route: Route, entryId?: string) => route ? `/${route}/${entryId ? entryId + '/' : ''}` : '/'

const descriptions: Record<Route, string> = {
  '': 'Kurt Timothy Valdez is a freelance AI-native software developer building web systems and desktop apps.',
  about: pageIntros.about,
  'tech-stack': pageIntros.techStack,
  projects: pageIntros.projects,
  experience: pageIntros.experience,
  certifications: pageIntros.certifications,
  collab: collab.intro,
}

export interface Page {
  route: Route
  entryId?: string
  title: string
  description: string
  image?: string
}

export const pages: Page[] = [
  ...navLinks.map(({ path, label }) => ({
    route: path,
    title: path ? `${label} · ${profile.name}` : `${profile.name} · Portfolio`,
    description: descriptions[path],
  })),
  ...projects.map(p => ({
    route: 'projects' as const, entryId: p.id, title: `${p.title} · ${profile.name}`,
    description: p.summary, image: p.image,
  })),
  ...services.map(s => ({
    route: 'collab' as const, entryId: s.id, title: `${s.title} · ${profile.name}`,
    description: s.summary,
  })),
]

export const pageAt = (path: string) =>
  pages.find(p => href(p.route, p.entryId) === (path.endsWith('/') ? path : path + '/'))

export function metadata(page: Page) {
  const origin = 'https://www.kurttimothy.com'
  const canonical = origin + href(page.route, page.entryId)
  const image = origin + (page.image ?? '/og-image.png')
  return {
    canonical,
    tags: {
      description: page.description,
      'og:title': page.title,
      'og:description': page.description,
      'og:url': canonical,
      'og:image': image,
      'og:image:alt': page.image ? page.title : `${profile.name}, ${profile.role}`,
      'twitter:image': image,
    },
  }
}
