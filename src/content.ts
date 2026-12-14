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

export interface ProjectShot {
  src: string
  caption: string
}

export interface Project {
  id: string
  title: string
  /** One short line, shown on the home page. */
  summary: string
  /** A short case study based on the actual workflow. */
  problem: string
  solution: string
  decision: string
  outcome: string
  service: string
  featured?: boolean
  /** Key features or what you learned, shown as a list on the Projects page. */
  highlights?: string[]
  /** Tools and languages used. */
  tech?: string[]
  year?: string
  /** Screenshot or thumbnail, e.g. '/projects/my-app.png' (file in /public). */
  image?: string
  /** Extra screenshots, shown as thumbnails under the main image on the Projects page. */
  screenshots?: ProjectShot[]
  /** A live demo and its gallery for each user role. */
  demos?: { label: string; url: string; screenshots: ProjectShot[] }[]
  demoNote?: string
  projectType?: string
  /** Who built it, shown next to the year, e.g. 'Solo project'. */
  credit?: string
  /** Rendered only when a real http(s) URL is supplied. */
  link?: string
  /** Public GitHub repository. Some projects only have a visual showcase. */
  repo?: string
  repoLabel?: string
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
  /** Small wordmark shown right after the organization name, e.g. '/logos/brand-wordmark.jpg'. */
  orgMark?: string
  /** Organization website; makes the name, wordmark and logo on the Experience page link there (new tab). */
  orgUrl?: string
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
export const homeLimits = { projects: 4, experience: 3, certifications: 3 }

export const home = {
  selected: 'Selected projects',
  featured: 'Featured project',
  demos: 'Live demos',
  read: 'View case study',
  closing: 'Get in touch',
  question: 'Have a project in mind?',
  invitation: 'Let’s build something together.',
  email: 'Send an email',
  top: 'Back to top',
}

export const processSteps = [
  ['Discuss', 'What do you need, and who will use it?'],
  ['Plan', 'Agree on the features, scope and timeline.'],
  ['Build', 'Develop the screens and test the main workflows.'],
  ['Deliver', 'Review the finished work together and hand it over.'],
]

export const profile: Profile = {
  name: 'Kurt Timothy Valdez',
  role: 'Software Developer',
  intro: [
    [
      'I’m currently a freelance AI-native software developer who builds web systems and desktop apps. I’m also a BSIT student at Araullo University, and I build every project on my own, from the database to the screens people use.',
    ],
  ],
  location: 'Cabanatuan, PH',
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
    { src: '/about/untv-selfie.jpg', alt: 'Kurt in a blue UNTV News & Rescue polo riding in the team vehicle' },
    { src: '/about/night-out.jpg', alt: 'Kurt taking a selfie at night with a hand in his hair' },
    { src: '/about/untv-nar-sand.jpg', alt: '“UNTV NAR” written in the sand next to Kurt’s feet' },
    { src: '/about/campus-walk.jpg', alt: 'Kurt’s white sneakers on a paved campus walkway, with his student ID, seen from above' },
    { src: '/about/night-ride.jpg', alt: 'Kurt wearing a motorcycle helmet on a night ride' },
  ],
  paragraphs: [
    'I’m Kurt, a BSIT student and Dean’s Lister at Araullo University. I build web systems and desktop apps on my own, from planning to a finished, working system.',
    'Outside of coding, I’m a volunteer responder, cameraman and editor for UNTV News & Rescue in Nueva Ecija. On duty, I saw our team juggling duties and supplies through chat messages, so I built RescueReady to keep it all in one place.',
    'Have an idea, or a process that needs a system? Let’s talk.',
  ],
}

export interface SocialLink {
  id: string
  label: string
  /** https://, mailto: or tel: links. */
  url: string
}

/** Shared by the contribution graph, social links and public projects. */
export const github = { username: 'KurtDev27' }
export const githubUrl = `https://github.com/${github.username}`

export const cloudLabel = 'Toggle cloud typing'

/** Shown under the intro and on the Collab page. Remove an entry to hide it. */
export const socials: SocialLink[] = [
  { id: 'github', label: 'github', url: githubUrl },
  { id: 'facebook', label: 'facebook', url: 'https://www.facebook.com/kurttimothy.valdez' },
  { id: 'email', label: 'email', url: 'mailto:kurttimothyvaldez7@gmail.com' },
  { id: 'phone', label: '0938 826 8790', url: 'tel:+639388268790' },
  // LinkedIn: add when ready, e.g.
  // { id: 'linkedin', label: 'linkedin', url: 'https://www.linkedin.com/in/your-name' },
]

/**
 * Résumé / CV download. The PDF is built from resume/resume.html (see the command at the
 * top of that file). Set `resume` to undefined to hide the link.
 */
export const resume: { label: string; file: string } | undefined = {
  label: 'résumé',
  file: '/resume.pdf',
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
  { id: 'school', title: 'Araullo University', label: 'BSIT · Dean’s Lister' },
  { id: 'award', title: '1st Place', label: 'Java programming competition' },
  { id: 'freelance', title: 'Freelance', label: 'Software developer' },
  { id: 'untv', title: 'UNTV News & Rescue', label: 'Volunteer responder' },
]

/** Home services. Each id also opens the matching inquiry in /collab/<id>. */
export const services = [
  {
    id: 'website',
    icon: 'globe',
    title: 'Responsive websites',
    summary: 'Show your work and take inquiries with a portfolio or business site that fits any screen.',
  },
  {
    id: 'web-system',
    icon: 'workflow',
    title: 'Custom web systems',
    summary: 'Give your team one place to manage schedules, track inventory and export Excel reports.',
  },
  {
    id: 'desktop-app',
    icon: 'app-window',
    title: 'Desktop apps',
    summary: 'Enter records, calculate averages and rank results with a tool that works offline on your PC.',
  },
] satisfies { id: string; icon: IconName; title: string; summary: string }[]

/** Collab page and message delivery settings. */
export const collab = {
  projectLabel: 'Start a project',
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
  types: ['Freelance project', ...services.map((service) => service.title), 'Internship', 'School or group project', 'Just saying hi'],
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
    id: 'ai-native',
    title: 'AI-Native Development',
    items: [
      { name: 'Claude & Claude Code', icon: 'claude' },
      { name: 'OpenAI', icon: 'brain' },
      { name: 'Gemini', icon: 'gemini' },
      { name: 'GitHub Copilot', icon: 'copilot' },
      { name: 'Prompt engineering', icon: 'message' },
      { name: 'AI-assisted coding', icon: 'sparkle' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Vite', icon: 'vite' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    items: [
      { name: 'PHP', icon: 'php' },
      { name: 'MySQL / MariaDB', icon: 'mysql' },
      { name: 'SQL', icon: 'database' },
      { name: 'Apache (XAMPP)', icon: 'xampp' },
      { name: 'Excel reports (PhpSpreadsheet)', icon: 'list' },
      { name: 'Web security (CSRF, hashing, roles)', icon: 'shield' },
    ],
  },
  {
    id: 'desktop',
    title: 'Desktop Apps',
    items: [
      { name: 'Java (Swing)', icon: 'java' },
      { name: 'VB.NET', icon: 'dotnet' },
      { name: 'Windows Forms', icon: 'app-window' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Canva', icon: 'palette' },
      { name: 'Video editing', icon: 'video' },
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    items: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'RAG & AI agents', icon: 'database-search' },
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
  techStack: 'What I build with, as seen in my projects, plus what I’m learning next.',
  projects: 'Systems and apps I designed and built on my own, with what each one does and how it was made.',
  experience: 'School, freelance work and achievements, most recent first.',
  certifications: 'Trainings, webinars and courses I’ve completed. Click a certificate to see it full size.',
}

// Projects. Details come from Kurt and his first site, FINALE.
// Still to add when available: source links.
export const projects: Project[] = [
  {
    id: 'rescueready',
    title: 'RescueReady',
    summary: 'A dashboard for coordinating rescue duties, tracking supplies and checking vehicle readiness.',
    featured: true,
    service: 'web-system',
    image: '/projects/rescueready-dashboard.jpg',
    screenshots: [
      { src: '/projects/rescueready-dashboard.jpg', caption: 'Dashboard: team readiness and upcoming activities' },
      { src: '/projects/rescueready-availability.jpg', caption: 'Activity availability: who committed to a duty' },
      { src: '/projects/rescueready-supply.jpg', caption: 'Supply inventory with low-stock and critical flags' },
    ],
    problem: 'Schedules and duty confirmations were scattered across chats and notes. Before an activity, the team had to piece together who was coming and which supplies were ready.',
    solution: 'I built the database, web interface and reports around one shared calendar. Members can confirm a duty, and coordinators can check attendance commitments alongside equipment and vehicle status.',
    decision: 'I separated access by role. The server checks permissions on every action, and an audit log records account changes. Each role sees the records and reports it needs.',
    outcome: 'A coordinator can open an activity, check the roster and copy a reminder for confirmed members. The dashboard also flags low stock and equipment that needs repair.',
    highlights: [
      'Activity calendar with call times, locations and completion status',
      'Inventory history for supplies, equipment, medicine and the vehicle',
      'Excel exports for duty commitments, monthly changes and personnel records',
      'Six permission levels and mobile layouts in light and dark mode',
    ],
    tech: ['PHP 8.2', 'MySQL / MariaDB', 'JavaScript', 'HTML', 'CSS', 'PhpSpreadsheet', 'Apache (XAMPP)'],
    credit: 'Solo project',
    year: '2026',
  },
  {
    id: 'real-estate-agent-portal',
    title: 'Real Estate Agent Portal',
    repo: `${githubUrl}/real-estate-agent-portal`,
    credit: 'Solo project',
    year: '2026',
    projectType: 'Interactive web application · Real estate CRM prototype',
    service: 'web-system',
    summary: 'Buyers can compare homes and request viewings. Agents can track inquiries, follow up with buyers and manage listings.',
    image: '/projects/real-estate-buyer-home.jpg',
    demoNote: 'Both demos use sample data. Open them in the same browser to see updates across tabs.',
    demos: [
      {
        label: 'Buyer website',
        url: 'https://nueva-ecija-homes-demo.sharpazalea64.chatgpt.site/',
        screenshots: [
          { src: '/projects/real-estate-buyer-home.jpg', caption: 'Search for homes in Nueva Ecija by location, budget and property type' },
          { src: '/projects/real-estate-buyer-listings.jpg', caption: 'Filter available properties and compare prices, bedrooms and floor areas' },
          { src: '/projects/real-estate-buyer-contact.jpg', caption: 'Meet the agent, browse FAQs and send an inquiry' },
        ],
      },
      {
        label: 'Agent dashboard',
        url: 'https://nueva-ecija-homes-demo.sharpazalea64.chatgpt.site/#agent/Today',
        screenshots: [
          { src: '/projects/real-estate-agent-today.jpg', caption: 'Review overdue follow-ups, today’s tasks and pending viewings' },
          { src: '/projects/real-estate-agent-inquiries.jpg', caption: 'Search buyer inquiries from the website and Messenger' },
          { src: '/projects/real-estate-agent-properties.jpg', caption: 'Update listings and shortlist available homes to share with a buyer' },
        ],
      },
    ],
    problem: 'Property inquiries were scattered across Messenger conversations. The agent had to repeatedly send property photos, pricing and financing details while manually tracking buyers who needed follow-ups.',
    solution: 'I built a responsive property catalog connected to an agent dashboard. Buyers can browse listings, compare properties, submit inquiries and request viewings. The agent can manage leads, schedule follow-ups and update property availability in one workspace.',
    decision: 'I used React and TypeScript to build reusable components for both interfaces. I stored the demo data in localStorage and synchronized changes across tabs so visitors can try both roles without a backend. The viewing calendar checks for scheduling conflicts.',
    outcome: 'The prototype brings listings, buyer inquiries and follow-up tasks together. Agents can spot overdue tasks, manage viewings and share several properties through a single link. Availability changes appear automatically in the buyer’s catalog in the same browser.',
    tech: ['React', 'TypeScript', 'Vite', 'HTML5', 'CSS3', 'JavaScript', 'localStorage', 'Lucide React', 'Playwright'],
    highlights: [
      'Property search with filters for location, budget, type, bedrooms and availability',
      'Shareable shortlists and side-by-side property comparisons',
      'Buyer inquiries and client management',
      'Follow-up scheduling with overdue and upcoming reminders',
      'Viewing calendar with appointment conflict detection',
      'Property and developer management with availability tracking',
      'Browser-local storage and cross-tab synchronization',
      'Responsive layouts with smooth transitions',
    ],
  },
  {
    id: 'student-grading-system',
    title: 'Student Grading System',
    repo: `${githubUrl}/student-grading-system`,
    summary: 'Record student grades and rank students by average and GPA.',
    image: '/projects/grading-system.jpg',
    service: 'desktop-app',
    problem: 'Comparing students across three grading periods involves keeping their scores, averages and ranks together.',
    solution: 'I built a Java desktop app with a form for prelim, midterm and final grades above a ranked table.',
    decision: 'I used Swing to keep entry and review on the same screen. Clearing the form and deleting a saved row are separate actions.',
    outcome: 'Each row shows the student’s average, GPA and rank alongside their grades.',
    highlights: [
      'Name, prelim, midterm and finals inputs',
      'Add, clear and delete students',
      'Ranked table with each student’s average and GPA',
    ],
    tech: ['Java', 'Swing GUI'],
    credit: 'Solo project',
    year: '2025',
  },
  {
    id: 'bmi-calculator',
    title: 'BMI Calculator',
    repo: `${githubUrl}/bmi-calculator`,
    repoLabel: 'View GitHub showcase',
    summary: 'Calculate BMI and get health tips for your weight category.',
    image: '/projects/bmi-calculator.jpg',
    service: 'desktop-app',
    problem: 'The calculator needs a height in meters, but some people only know their height in feet.',
    solution: 'I paired a feet-to-meters reference chart with a two-field Windows form and a color-coded result guide.',
    decision: 'I check both inputs for missing, non-numeric and out-of-range values before calculating a result.',
    outcome: 'The result and category appear together, with the reference ranges visible for comparison.',
    highlights: [
      'Height (meters) and weight (kg) inputs with checks for missing, non-numeric and out-of-range values',
      'BMI result with its category: Underweight, Healthy Weight, Overweight or Obese',
      'Color-coded category guide',
      'Health recommendations window with tips for each category',
      'Feet-to-meters conversion chart for users who don’t know their height in meters',
    ],
    tech: ['Visual Basic .NET', 'Windows Forms', '.NET 8'],
    credit: 'Solo project',
    year: '2025',
  },
]

/** Ongoing first, then most recent. */
export const experience: ExperienceEntry[] = [
  {
    id: 'araullo-university',
    period: '2025 – Present',
    role: 'BS Information Technology',
    organization: 'Araullo University',
    logo: '/logos/araullo-university.jpg',
    summary: 'In my 2nd year and set to graduate in 2028. Dean’s Lister in my first year with a GWA of 1.30.',
  },
  {
    id: 'freelance',
    period: '2025 – Present',
    role: 'Freelance Software Developer',
    organization: 'Self-employed',
    icon: 'briefcase',
    summary: 'Building custom systems and websites for student clients, from planning to a finished, working output.',
  },
  {
    id: 'untv-volunteer',
    period: 'Nov 2024 – Present',
    role: 'Volunteer Responder, Cameraman & Editor',
    organization: 'UNTV News & Rescue',
    logo: '/logos/untv-news-rescue-badge.jpg',
    orgMark: '/logos/untv-news-rescue-wordmark.jpg',
    orgUrl: 'https://www.untvnews.com/',
    icon: 'lifebuoy',
    summary: 'Volunteer responder with the UNTV News & Rescue Team in Nueva Ecija, on standby and roving duty at events, and the team’s cameraman and video editor.',
    details: [
      'Standby and roving duty at events',
      'Shoots and edits video coverage of the team’s duties',
      'Trained in Advanced Basic Life Support (BLS) and Basic First Aid',
    ],
  },
  {
    id: 'rescueready',
    period: '2026',
    role: 'Software Developer',
    organization: 'RescueReady',
    logo: '/logos/rescueready.svg',
    icon: 'code',
    summary: 'Designed and built RescueReady on my own for the UNTV News & Rescue Team (Nueva Ecija).',
  },
  {
    id: 'shs-programming-competition',
    period: '2023',
    role: '1st Place, Java Programming Competition',
    organization: 'School programming event',
    icon: 'trophy',
    summary: 'Won first place in a school programming competition, solving problems in Java.',
  },
]

// Most recent first. Pictures live in public/certificates/.
export const certifications: Certification[] = [
  {
    id: 'super-agent-with-claude',
    title: 'Get 8x More Done: Build Your Super Agent with Claude',
    kind: 'Certificate of Participation',
    issuer: 'Simplilearn',
    date: 'October 24, 2026',
    description: 'Participated in a workshop on building an AI agent with Claude.',
    image: '/certificates/simplilearn-super-agent-with-claude.jpg',
  },
  {
    id: 'untv-rescue-summit-2026',
    title: 'Rescue Summit 2026',
    kind: 'Certificate of Appreciation',
    issuer: 'UNTV News & Rescue',
    date: 'July 28, 2026',
    description:
      'For participation and commitment during the Rescue Summit 2026 at KDR Adventure Camp (KDRAC), Orani, Bataan.',
    image: '/certificates/untv-rescue-summit-2026.jpg',
  },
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
