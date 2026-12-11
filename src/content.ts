/**
 * ALL EDITABLE SITE CONTENT LIVES HERE.
 * Every repeated entry has a stable `id` — keep ids unique and unchanged when editing text.
 * Optional fields (link, issuer, date, period, logo...) can simply be removed; the UI omits them cleanly.
 *
 * The home page shows only the short `summary` of each entry.
 * The module pages (Stack, Projects, Experience, Certifications) show every field.
 *
 * Icons: every `icon` below is a name from src/lib/icons.tsx (tech logos and simple line icons).
 */
import type { IconName } from './lib/icons'

/** A pill is an inline highlighted phrase with an icon. An icon group shows several logos in one pill. */
export type IntroPart = string | { pill: string; icon: IconName } | { icons: IconName[]; label: string }

export interface Profile {
  name: string
  role: string
  /** One array per paragraph: plain text strings mixed with pills. */
  intro: IntroPart[][]
  /** Shown with the local time at the bottom of the sidebar, e.g. "Philippines". Remove to hide it. */
  location?: string
  /** IANA time zone for that clock, e.g. "Asia/Manila". */
  timeZone?: string
  /** Small badge on the photo, e.g. "Available for freelance". Remove to hide it. */
  status?: string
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
  /** Extra screenshots, shown as thumbnails under the main image on the Projects page. */
  screenshots?: { src: string; caption: string }[]
  /** Rendered only when a real http(s) URL is supplied. */
  link?: string
  /** Source code URL. Rendered only when a real http(s) URL is supplied. */
  repo?: string
}

export interface ExperienceEntry {
  id: string
  /** e.g. '2025 – Present'. Leave out if unknown. */
  period?: string
  role: string
  organization: string
  location?: string
  /** Logo image in /public, e.g. '/logos/school.png'. Falls back to `icon`. */
  logo?: string
  icon?: IconName
  /** One or two sentences, shown on the home page and the Experience page. */
  summary: string
  /** Detailed responsibilities and outcomes, shown on the Experience page. */
  details?: string[]
  skills?: string[]
}

export interface Certification {
  id: string
  title: string
  /** Type printed on the certificate, e.g. "Certificate of Participation". */
  kind?: string
  issuer?: string
  date?: string
  /** What the credential covered, shown on the Certifications page. */
  description?: string
  credentialId?: string
  /** Verification URL. Rendered only when a real http(s) URL is supplied. */
  link?: string
  /** Picture of the certificate (in /public), shown as a thumbnail that opens full size. */
  image?: string
}

/** How many entries each home-page summary shows before "View all". */
export const homeLimits = { projects: 3, experience: 4, certifications: 3 }

export const profile: Profile = {
  name: 'Kurt Timothy Valdez',
  role: 'Full-Stack Developer | IT Student',
  intro: [
    [
      'I’m a ',
      { pill: 'full-stack', icon: 'code' },
      ' engineer. I build modern ',
      { pill: 'web', icon: 'monitor' },
      ' & ',
      { pill: 'mobile apps', icon: 'smartphone' },
      ', and these days I’m focused on ',
      { icons: ['sparkle', 'anthropic', 'claude', 'copilot'], label: 'AI tools' },
      ' generative AI. Right now I work ',
      { pill: 'freelance', icon: 'rocket' },
      ' and turn ',
      { pill: 'rough ideas', icon: 'lightbulb' },
      ' into things people actually use.',
    ],
  ],
  status: 'Available for freelance',
  location: 'Philippines',
  timeZone: 'Asia/Manila',
}

export interface AboutPhoto {
  /** Put the file in public/about/ and write its path here, e.g. '/about/hackathon.jpg'. */
  src: string
  /** Describe what is in the photo (read by screen readers). */
  alt: string
}

export interface About {
  /** Label of the link under the home intro that opens the About page. */
  linkLabel: string
  /** Photos fanned out in a stack; click the stack to shuffle. 3–8 works best. */
  photos: AboutPhoto[]
  /** Full story, one string per paragraph. */
  paragraphs: string[]
}

/** "More about me" dropdown on Home. Edit the story and swap in your own photos. */
export const about: About = {
  linkLabel: 'More about me',
  // First photo is in front when the stack opens. Portrait 4:5 works best (e.g. 800×1000).
  photos: [
    { src: '/about/beach-sunset.jpg', alt: 'Kurt sitting on a driftwood log on a beach at sunset' },
    { src: '/about/bp-check.jpg', alt: 'Kurt in a UNTV News & Rescue shirt taking an elderly man’s blood pressure' },
    { src: '/about/silly-face.jpg', alt: 'Kurt sticking his tongue out for a selfie' },
    { src: '/about/untv-selfie.jpg', alt: 'Kurt taking a selfie in a blue UNTV polo' },
    { src: '/about/night-out.jpg', alt: 'Kurt taking a selfie at night with a hand in his hair' },
    { src: '/about/untv-nar-sand.jpg', alt: '“UNTV NAR” written in the sand next to Kurt’s feet' },
    { src: '/about/with-a-friend.jpg', alt: 'Kurt taking a selfie with a friend' },
    { src: '/about/night-ride.jpg', alt: 'Kurt wearing a motorcycle helmet on a night ride' },
  ],
  paragraphs: [
    'I’m Kurt, a 2nd-year IT student at Araullo University and a freelance web developer. I build full-stack web and mobile apps, and lately I’ve been going deep on AI engineering and AI-native development.',
    'I started taking programming seriously in senior high, where I won first place in a programming competition in 2023. Since then I’ve built websites for clients and developed RescueReady end to end as its full-stack developer.',
    'I learn best by building. I like taking a rough idea, figuring out what people actually need from it, and shipping something that works.',
  ],
}

export interface SocialLink {
  id: string
  label: string
  /** https://, mailto: or tel: links. */
  url: string
}

/** GitHub account for the contribution graph on the home page. */
export const github = { username: 'Barney227' }

/** Shown under the intro and on the Collab page. Remove an entry to hide it. */
export const socials: SocialLink[] = [
  { id: 'github', label: 'github', url: 'https://github.com/Barney227' },
  { id: 'facebook', label: 'facebook', url: 'https://www.facebook.com/kurttimothy.valdez' },
  { id: 'email', label: 'email', url: 'mailto:kurttimothyvaldez7@gmail.com' },
  { id: 'phone', label: '0938 826 8790', url: 'tel:+639388268790' },
  // LinkedIn: add when ready, e.g.
  // { id: 'linkedin', label: 'linkedin', url: 'https://www.linkedin.com/in/your-name' },
]

/**
 * Résumé / CV download. DEMO FILE: put your real PDF in /public and point `file` at it,
 * or set `resume` to undefined to hide the link.
 */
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
  { id: 'school', title: 'Araullo University', label: 'IT student · 2nd year' },
  { id: 'award', title: '1st Place', label: 'Programming competition · SHS' },
  { id: 'freelance', title: 'Freelance', label: 'Web developer' },
]

/**
 * Collab page: visitors fill in the form and it opens their email app with the message
 * addressed to `email`. (To receive submissions without an email app, connect a form
 * service later; the form fields stay the same.)
 */
export const collab = {
  title: 'Let’s collab',
  intro: 'Have an internship, project or idea in mind? Leave your details and I’ll get back to you.',
  email: 'kurttimothyvaldez7@gmail.com',
  /**
   * Where the form is sent (FormSubmit.co, free, no server needed). It delivers the
   * message straight to `email`. The very first message triggers an activation email
   * from FormSubmit to that inbox: click its link once, then every message arrives.
   */
  formEndpoint: 'https://formsubmit.co/ajax/kurttimothyvaldez7@gmail.com',
  /**
   * Web3Forms access key (free: enter your email at web3forms.com and the key is
   * emailed to you; it's safe to keep in the site). When set, the form uses Web3Forms
   * instead of FormSubmit, with no activation step. Leave '' to use FormSubmit.
   */
  web3formsKey: '',
  /** Automatic reply the visitor gets after sending (FormSubmit only). Remove to turn it off. */
  autoReply: 'Thanks for reaching out! I got your message and will get back to you as soon as I can. — Kurt' as string | undefined,
  /** Shown as a tap-to-call link. Remove to hide. */
  phone: { label: '0938 826 8790', url: 'tel:+639388268790' } as { label: string; url: string } | undefined,
  /** Options in the "What's this about?" dropdown. */
  types: ['Freelance project', 'Website for my business', 'Internship', 'School or group project', 'Just saying hi'],
}

export interface StackItem {
  name: string
  icon: IconName
}

export interface StackGroup {
  id: string
  title: string
  items: StackItem[]
}

/** Tech Stack page. Add, remove or reorder freely; counts update automatically. */
export const techStack: StackGroup[] = [
  {
    id: 'ai-engineering',
    title: 'AI Engineering',
    items: [
      { name: 'Prompt engineering', icon: 'message' },
      { name: 'System prompt architecture', icon: 'layers' },
      { name: 'Few-shot prompting', icon: 'list' },
      { name: 'RAG', icon: 'database-search' },
      { name: 'AI workflow design', icon: 'workflow' },
      { name: 'AI Agents', icon: 'code' },
      { name: 'AI Guardrails', icon: 'code' },
      { name: 'LLM Integration', icon: 'code' },
    ],
  },
  {
    id: 'ai-native',
    title: 'AI-Native Development',
    items: [
      { name: 'GitHub Copilot', icon: 'copilot' },
      { name: 'Cursor AI', icon: 'pointer' },
      { name: 'OpenAI API', icon: 'brain' },
      { name: 'Anthropic Claude API', icon: 'anthropic' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'Vercel AI SDK', icon: 'vercel' },
      { name: 'AI-native engineering', icon: 'code' },
      { name: 'Agentic development', icon: 'code' },
      { name: 'Context engineering', icon: 'code' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript (ES6+)', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Vue.js', icon: 'vue' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Redux', icon: 'redux' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Java', icon: 'java' },
      { name: 'PHP', icon: 'php' },
      { name: 'REST APIs', icon: 'braces' },
      { name: 'Microservices', icon: 'grid' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Architecture',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Redis', icon: 'redis' },
      { name: 'Database architecture', icon: 'database' },
    ],
  },
]

/** Navigation entries. `path` is the module page each link opens. */
export const navLinks = [
  { path: '', label: 'Home' },
  { path: 'about', label: 'About' },
  { path: 'tech-stack', label: 'Stack' },
  { path: 'projects', label: 'Projects' },
  { path: 'experience', label: 'Experience' },
  { path: 'certifications', label: 'Certifications' },
  { path: 'collab', label: 'Collab' },
] as const

/** Short intro line under each module page title. */
export const pageIntros = {
  about: 'Who I am, how I got into building things, and a few photos.',
  techStack: 'The tools and technologies I use across AI engineering and full-stack development.',
  projects: 'Coursework and personal builds, with what each one does and how it was made.',
  experience: 'School, freelance work and achievements, most recent first.',
  certifications: 'Trainings, webinars and courses I’ve completed. Click a certificate to see it full size.',
}

// Projects. Details come from Kurt (and his first site, github.com/Barney227/FINALE).
// Still to add when available: the Grading System year and source links.
export const projects: Project[] = [
  {
    id: 'rescueready',
    title: 'RescueReady',
    summary: 'Role-based system that keeps a rescue team’s duties, supplies and vehicle ready.',
    image: '/projects/rescueready-dashboard.jpg',
    screenshots: [
      { src: '/projects/rescueready-dashboard.jpg', caption: 'Dashboard: team readiness and upcoming activities' },
      { src: '/projects/rescueready-availability.jpg', caption: 'Activity availability: who committed to a duty' },
      { src: '/projects/rescueready-supply.jpg', caption: 'Supply inventory with low-stock and critical flags' },
    ],
    description: [
      'A role-based web system that helps the UNTV News & Rescue Team (Nueva Ecija) plan activities, track who commits to each duty, and keep supplies, equipment and the rescue vehicle ready.',
      'The team used to track schedules, duty commitments and resources through chat messages and separate notes, so nobody had one place to see who would show up for an activity or whether the supplies and vehicle were ready. RescueReady brings it all into one system.',
      'My role: I built RescueReady end to end as its full-stack developer.',
      'Security was built in from the start: permissions are checked on the server for every page and action, with CSRF protection, login throttling, password hashing, hashed and rotating remember-me tokens, an audit log for account actions, and password confirmation for risky actions.',
    ],
    highlights: [
      'Calendar of activities with call time and venue, each marked Accomplished or Not Accomplished',
      'Duty commitments, plus a ready-to-copy group chat reminder listing only the members who committed',
      'Supply, equipment, medicine and vehicle tracking with history logs and low-stock and needs-repair flags',
      'Team readiness dashboard for supplies, equipment and the vehicle',
      'Role-based Excel reports: monthly calendar, commitment report, monthly changes and personnel master list',
      'Account management with bulk creation, temporary passwords, forced password change and 15-day “keep me signed in”',
      'Six roles (Admin, Team Leader, Operation, Custodian, Personnel, Minder), each seeing only what its job needs',
      'Mobile-friendly, with light and dark mode',
    ],
    tech: ['PHP 8.2', 'MySQL / MariaDB', 'JavaScript', 'HTML', 'CSS', 'PhpSpreadsheet', 'Apache (XAMPP)'],
    year: '2026',
  },
  {
    id: 'student-grading-system',
    title: 'Student Grading System',
    summary: 'Record student grades and rank students by average and GPA.',
    image: '/projects/grading-system.jpg',
    description: [
      'A Java desktop app for recording student grades. Enter a student’s name with their prelim, midterm and finals grades, and the table lists every student with their rank, average and GPA.',
    ],
    highlights: [
      'Name, prelim, midterm and finals inputs',
      'Add, clear and delete students',
      'Ranked table with each student’s average and GPA',
    ],
    tech: ['Java', 'Swing GUI'],
  },
  {
    id: 'bmi-calculator',
    title: 'BMI Calculator',
    summary: 'Calculate BMI and get health tips for your weight category.',
    image: '/projects/bmi-calculator.jpg',
    description: [
      'A Windows desktop app that calculates Body Mass Index (BMI) from the height and weight the user enters, shows which category it falls in, and gives health recommendations for that category.',
    ],
    highlights: [
      'Height (meters) and weight (kg) inputs with checks for missing, non-numeric and out-of-range values',
      'BMI result with its category: Underweight, Healthy Weight, Overweight or Obese',
      'Color-coded category guide',
      'Health recommendations window with tips for each category',
      'Feet-to-meters conversion chart for users who don’t know their height in meters',
    ],
    tech: ['Visual Basic .NET', 'Windows Forms', '.NET 8'],
    year: '2025',
  },
  {
    id: 'personal-website',
    title: 'Personal Website',
    summary: 'Present profile and project work.',
    image: '/demo/project-website.svg',
    description: [
      'This portfolio: a responsive site with light and dark themes and separate pages for stack, projects, experience, certifications and collaboration.',
      'It started as a plain HTML, CSS and JavaScript site and was rebuilt with React and TypeScript. Every change is pushed to GitHub and deployed automatically on Vercel.',
    ],
    highlights: ['Responsive layout', 'Light and dark themes', 'Separate page per section', 'Live GitHub contribution graph'],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    year: '2026',
    link: 'https://portfolio-v1-0-topaz.vercel.app',
    repo: 'https://github.com/Barney227/portfolio',
  },
]

/** Ongoing first, then most recent. */
export const experience: ExperienceEntry[] = [
  {
    id: 'araullo-university',
    period: '2025 – Present',
    role: 'IT Student',
    organization: 'Araullo University',
    logo: '/logos/araullo-university.jpg',
    summary: 'Currently in my 2nd year of college, studying information technology.',
  },
  {
    id: 'freelance',
    period: '2025 – Present',
    role: 'Freelance Web Developer',
    organization: 'Self-employed',
    icon: 'briefcase',
    summary: 'Built websites and other solutions for clients based on what they needed.',
  },
  {
    id: 'rescueready',
    period: '2026',
    role: 'Full-Stack Developer',
    organization: 'RescueReady',
    icon: 'code',
    summary: 'Built RescueReady end to end as its full-stack developer.',
  },
  {
    id: 'shs-programming-competition',
    period: '2023',
    role: '1st Place, Programming Competition',
    organization: 'Senior High School',
    icon: 'trophy',
    summary: 'Won first place in a programming competition during senior high school.',
  },
]

// Most recent first. Pictures live in public/certificates/.
export const certifications: Certification[] = [
  {
    id: 'intro-to-sql',
    title: 'Introduction to SQL',
    kind: 'Certificate of Completion',
    issuer: 'Simplilearn SkillUp',
    date: 'October 5, 2026',
    description: 'Online course covering the basics of SQL for working with relational databases.',
    credentialId: '10838776',
    image: '/certificates/simplilearn-intro-to-sql.jpg',
  },
  {
    id: 'javascript-essentials',
    title: 'JavaScript Essentials: Build Interactive Websites',
    kind: 'Certificate of Participation',
    issuer: 'Ethel Programming Computer Programming Services',
    date: 'October 2, 2026',
    description: '1-hour online webinar via Google Meet on using JavaScript to build interactive websites.',
    image: '/certificates/ethel-javascript-essentials.jpg',
  },
  {
    id: 'canva-graphic-design',
    title: 'Graphic Design Using AI-Powered Canva',
    kind: 'Certificate of Attendance',
    issuer: 'DICT · ICT Literacy and Competency Development Bureau',
    date: 'October 1, 2026',
    description: '4-hour training via Zoom on graphic design with Canva’s AI-powered tools.',
    credentialId: '2026_3418',
    image: '/certificates/dict-canva-graphic-design.jpg',
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering: Working Smarter with AI Tools',
    kind: 'Certificate of Participation',
    issuer: 'DICT Region 3 · ICT Literacy and Competency Development Bureau',
    date: 'August 24, 2026',
    description:
      '3-hour training program conducted through DICT Nueva Ecija, held at PHINMA-Araullo University, Cabanatuan City.',
    credentialId: '2026-08-NUE-DL-01-FF-008',
    image: '/certificates/dict-prompt-engineering.jpg',
  },
]
