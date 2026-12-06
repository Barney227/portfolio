/**
 * ALL EDITABLE SITE CONTENT LIVES HERE.
 * Every repeated entry has a stable `id` — keep ids unique and unchanged when editing text.
 * Optional fields (link, issuer, date, ...) can simply be removed; the UI omits them cleanly.
 *
 * The home page shows only the short `summary` of each entry.
 * The module pages (Projects, Experience, Certifications) show every field.
 */

/** Icons available for intro pills (Lucide). Add more in src/components/home/Profile.tsx. */
export type PillIcon = 'code' | 'monitor' | 'smartphone' | 'wrench' | 'rocket' | 'pencil' | 'graduation' | 'sparkles'

/** A pill is an inline highlighted phrase with an icon, like the reference screenshot. */
export type IntroPart = string | { pill: string; icon: PillIcon }

export interface Profile {
  name: string
  role: string
  /** One array per paragraph: plain text strings mixed with pills. */
  intro: IntroPart[][]
}

export interface Project {
  id: string
  title: string
  /** One short line, shown on the home page. */
  summary: string
  /** Full description paragraphs, shown on the Projects page. */
  description?: string[]
  /** Key features or what you learned, shown as a list on the Projects page. */
  highlights?: string[]
  /** Tools and languages used. */
  tech?: string[]
  year?: string
  /** Screenshot or thumbnail, e.g. '/projects/my-app.png' (file in /public). */
  image?: string
  /** Rendered only when a real http(s) URL is supplied. */
  link?: string
  /** Source code URL. Rendered only when a real http(s) URL is supplied. */
  repo?: string
}

export interface ExperienceEntry {
  id: string
  period: string
  role: string
  organization: string
  location?: string
  /** One or two sentences, shown on the home page. */
  summary: string
  /** Detailed responsibilities and outcomes, shown on the Experience page. */
  details?: string[]
  skills?: string[]
}

export interface Certification {
  id: string
  title: string
  issuer?: string
  date?: string
  /** What the credential covered, shown on the Certifications page. */
  description?: string
  credentialId?: string
  /** Verification URL. Rendered only when a real http(s) URL is supplied. */
  link?: string
}

/** How many entries each home-page summary shows before "View all". */
export const homeLimits = { projects: 3, experience: 2, certifications: 3 }

export const profile: Profile = {
  name: 'Kurt Timothy Valdez',
  role: 'IT Student | Aspiring Developer',
  intro: [
    [
      'I’m an ',
      { pill: 'IT student', icon: 'graduation' },
      ' learning ',
      { pill: 'web', icon: 'monitor' },
      ' & ',
      { pill: 'mobile', icon: 'smartphone' },
      ' development. I enjoy building ',
      { pill: 'small tools', icon: 'wrench' },
      ' that make everyday tasks easier.',
    ],
    // Sample paragraph — replace with your own words.
    [
      'Right now I’m working on ',
      { pill: 'class projects', icon: 'rocket' },
      ' every week. I love turning ',
      { pill: 'rough ideas', icon: 'pencil' },
      ' into things people actually use.',
    ],
  ],
}

/* ---------------- DEMO DATA: replace the values below with your real links and details ---------------- */


export interface SocialLink {
  id: string
  label: string
  url: string
}

/** Shown under the intro and on the Collab page. Remove an entry to hide it. */
export const socials: SocialLink[] = [
  { id: 'github', label: 'github', url: 'https://github.com/your-username' },
  { id: 'linkedin', label: 'linkedin', url: 'https://www.linkedin.com/in/your-username' },
  { id: 'email', label: 'email', url: 'mailto:you@example.com' },
]

/** Résumé / CV download. Put your PDF in /public and point `file` at it, or set to undefined to hide. */
export const resume: { label: string; file: string } | undefined = {
  label: 'résumé',
  file: '/resume-sample.pdf',
}

export interface Highlight {
  id: string
  /** Main text, e.g. a school, award or organization. */
  title: string
  /** Small label under it, e.g. "Student", "Member", "2025". */
  label: string
}

/** Strip of quick facts under the profile. Use real facts only. */
export const highlights: Highlight[] = [
  { id: 'school', title: 'Sample University', label: 'BS Information Technology' },
  { id: 'award', title: 'Dean’s Lister', label: 'Sample year' },
  { id: 'org', title: 'Sample Tech Org', label: 'Member' },
]

/**
 * Collab page: visitors fill in the form and it opens their email app with the message
 * addressed to `email`. (To receive submissions without an email app, connect a form
 * service later; the form fields stay the same.)
 */
export const collab = {
  title: 'Let’s collab',
  intro: 'Have an internship, project or idea in mind? Leave your details and I’ll get back to you. Sample text — replace with your own.',
  email: 'you@example.com',
  /** Options in the "What's this about?" dropdown. */
  types: ['Internship', 'Freelance project', 'School or group project', 'Just saying hi'],
}

/* ------------------------------------------------------------------------------------------------------- */

export interface StackLayer {
  id: string
  /** Layer of the full stack, e.g. Frontend, Backend, Database. */
  title: string
  /** One short line about what this layer does. */
  description?: string
  items: string[]
}

/** Tech Stack page, grouped by full-stack layer. Add or move items freely. */
export const techStack: StackLayer[] = [
  { id: 'frontend', title: 'Frontend', description: 'What users see and interact with.', items: ['HTML', 'CSS'] },
  { id: 'backend', title: 'Backend', description: 'Application logic and server-side code.', items: ['Java', 'Python'] },
  { id: 'database', title: 'Database', description: 'Storing and querying data.', items: ['MySQL'] },
]

/** Navigation entries. `path` is the module page each link opens. */
export const navLinks = [
  { path: '', label: 'Home' },
  { path: 'tech-stack', label: 'Stack' },
  { path: 'projects', label: 'Projects' },
  { path: 'experience', label: 'Experience' },
  { path: 'certifications', label: 'Certifications' },
  { path: 'collab', label: 'Collab' },
] as const

/** Short intro line under each module page title. */
export const pageIntros = {
  techStack: 'The languages and tools I use across the full stack, from the interface to the database.',
  projects: 'Coursework and personal builds, with what each one does and how it was made.',
  experience: 'Roles and activities in chronological order.',
  certifications: 'Credentials and courses completed.',
}

// Detail fields below are sample text — replace with your own.
export const projects: Project[] = [
  {
    id: 'student-grading-system',
    title: 'Student Grading System',
    summary: 'Enter and display student grades.',
    image: '/demo/project-grading.svg',
    description: [
      'Sample description: a simple system for recording student grades per subject and showing them in a clear table.',
    ],
    highlights: ['Sample feature: add and edit grades', 'Sample feature: compute averages'],
    tech: ['Sample language'],
    year: 'Sample year',
  },
  {
    id: 'bmi-calculator',
    title: 'BMI Calculator',
    summary: 'Calculate BMI from user input.',
    image: '/demo/project-bmi.svg',
    description: [
      'Sample description: takes height and weight from the user, calculates the Body Mass Index and shows the matching category.',
    ],
    highlights: ['Sample feature: input validation', 'Sample feature: BMI category result'],
    tech: ['Sample language'],
    year: 'Sample year',
  },
  {
    id: 'personal-website',
    title: 'Personal Website',
    summary: 'Present profile and project work.',
    image: '/demo/project-website.svg',
    description: [
      'This portfolio: a responsive single-page site with a halftone portrait, light and dark themes and separate pages for projects, experience and certifications.',
    ],
    highlights: ['Responsive layout', 'Light and dark themes', 'Cursor-following portrait eyes'],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    year: 'Sample year',
  },
]

// Sample content — replace with real history.
export const experience: ExperienceEntry[] = [
  {
    id: 'exp-1',
    period: '2025 – Present',
    role: 'Example role',
    organization: 'Sample organization',
    location: 'Sample location',
    summary: 'Sample summary of the role. Replace with your own.',
    details: ['Sample responsibility or outcome.', 'Another sample responsibility or outcome.'],
    skills: ['Sample skill', 'Sample skill'],
  },
  {
    id: 'exp-2',
    period: '2024',
    role: 'Example role',
    organization: 'Sample organization',
    summary: 'Sample summary of the role. Replace with your own.',
    details: ['Sample responsibility or outcome.'],
  },
]

// Sample content — replace with real credentials.
export const certifications: Certification[] = [
  {
    id: 'cert-1',
    title: 'Sample certification title',
    issuer: 'Sample issuer',
    date: 'Sample date',
    description: 'Sample description of what this certification covered.',
    credentialId: 'SAMPLE-ID',
    link: 'https://example.com/verify/sample-1',
  },
  {
    id: 'cert-2',
    title: 'Another sample certification',
    issuer: 'Sample issuer',
    date: 'Sample date',
    description: 'Sample description of what this certification covered.',
  },
  { id: 'cert-3', title: 'Third sample certification', issuer: 'Sample issuer' },
]
