# Kurt Timothy Valdez · Portfolio V1.0

A responsive personal portfolio built with React, Vite, TypeScript, Tailwind CSS and Lucide icons.
The home page shows a profile and short previews. Each section also has its own page with full details.

> **Live at https://www.kurttimothy.com.** New to this project (person or AI agent)? Read [`AGENTS.md`](AGENTS.md) first: it has the context, decisions and rules behind the code.

## Run it locally

```powershell
npm install      # first time only
npm run dev      # then open http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with live reload |
| `npm run build` | Type-check and build the production site into `dist/` |
| `npm run preview` | Serve the built `dist/` folder locally |
| `npm run typecheck` | Type-check only |
| `npm test` | Build and check generated pages, galleries and inquiry links with Node 24 |

## Pages

| Page | URL | Content |
| --- | --- | --- |
| Home | `/` | Profile, résumé, highlights, Projects, Services, Experience, Certifications GitHub activity and Get in touch |
| About | `/about` | Fanned photo stack (click to shuffle) and the full story |
| Stack | `/tech-stack` | Two columns of groups, plain rows; long lists scroll and fade |
| Projects | `/projects` | Featured work and project cards. `/projects/<id>/` opens a case study |
| Experience | `/experience` | Full timeline with details and skills |
| Certifications | `/certifications` | Certificate thumbnails (click to view full size) with details, ID and verify link |
| Collab | `/collab` | Form for visitors; sends the message straight to your inbox |

## Where to edit things

| What | Where |
| --- | --- |
| **All text and entries** (name, intro, links, résumé, highlights, stack, projects, experience, certifications, Collab page) | `src/content.ts` |
| About page: story and photos | `src/content.ts` (`about`) and `public/about/` |
| Services and matching Collab inquiries | `src/content.ts` (`services`, `processSteps`). Keep IDs stable for `/collab/<id>/` links |
| Profile avatar (photo, background mask) | `src/assets/avatar.jpg`, `avatar-mask.png`, `src/portrait.config.ts` |
| Colours, spacing, fonts, theme animation CSS | `src/index.css` |
| Theme switch and page-load dither timing | `src/lib/dither.ts` (`DITHER_PX`, `DITHER_MS`) |
| Page title, SEO and link-preview tags | `index.html`, `src/routes.ts`, `vite.config.ts` |
| Icons for the intro, Stack page and experience badges (add new ones here) | `src/lib/icons.tsx` |
| Organisation logos (e.g. school seal) | `public/logos/` (set `logo` on the experience entry) |
| Project screenshots, résumé PDF, favicon | `public/` |

Optional fields (links, dates, issuers, images...) can simply be removed from `src/content.ts`; the page hides them cleanly.

### Where things live

- Text, projects, experience, certifications, stack and links → `src/content.ts` (LinkedIn is there, commented out, ready to add)
- Résumé: edit `resume/resume.html`, then rebuild `public/resume.pdf` (command at the top of the file)
- Project screenshots → `public/projects/`: save each as `name.jpg` (1600px wide) plus `name-800.jpg` (800px) for cards and thumbnails, then set `image` (and optional `screenshots`) on the entry
- About photos → `public/about/` (listed in `about.photos`); certificate pictures → `public/certificates/`
- Link preview: `public/og-image.png` (1200×630); the site URL in `og:url`, `og:image`, `canonical` and the JSON-LD in `index.html` must change if the domain changes

### Replacing the portrait

The avatar is a round, colour photo. Replace `src/assets/avatar.jpg` with a square head-and-shoulders photo
(e.g. 760×760 JPEG). `src/assets/avatar-mask.png` (same size, transparent where the background is) cuts the
background out so the circle colour shows through: light grey in light mode, dark grey in dark mode. A new photo needs a new mask.
If the file name or size changes, update `src/portrait.config.ts`.

## Project structure

```
src/
├─ content.ts            all editable content
├─ portrait.config.ts    profile photo settings
├─ router.ts             browser history, scroll restoration and old hash links
├─ routes.ts             page URLs and metadata
├─ App.tsx               page switching, title, scroll and focus
├─ index.css             theme tokens and global styles
├─ pages/                one file per page (Home, About, TechStack, Projects, Experience, Certifications, Collab)
├─ components/
│  ├─ layout/            Header (glass sidebar on desktop that slides away when hidden, glass top bar on phones) and ThemeSwitch
│  ├─ fx/                small touches: ClickBurst, LocalTime, CopyEmail
│  ├─ home/              Home-only pieces: Profile, Portrait, Highlights and the three previews
│  ├─ about/             PhotoStack (About page)
│  ├─ experience/        Timeline and OrgLogo badge used on the Experience page
│  └─ ui/                shared building blocks: SectionHeader, PageHeader, SocialLinks, Tags, ExternalLink
├─ hooks/                useTheme, useHeaderHeight
├─ lib/links.ts          URL checks for optional links
├─ lib/icons.tsx         Lucide + Simple Icons map behind <Icon name=… />
└─ assets/               profile photo
public/                  fonts, favicon, logos, about photos, project screenshots, certificates, résumé
docs/                    planning documents: brief, design system, implementation prompt, QA checklist
```

## Notes

- **Tour** — Desktop visitors can opt in, skip with Escape or the Skip tour button and replay from Home.
- **Home background:** Two pixel cloud layers (`src/assets/clouds-far.png` and `clouds-near.png`) drift at different speeds. The `.clouds` rules in `src/index.css` control size, opacity and speed. Reduced motion keeps both layers still.
- **Portrait entrance:** `Portrait.tsx` and `portrait-shade` in `src/index.css` sweep a soft monochrome highlight from head to shoulders once per load. The original colour returns behind it. Reduced motion skips the sweep.
- **Coding cloud:** Click the pixel cloud beside the AI tools to toggle the laptop animation. The SVG lives in `src/components/home/CodingCloud.tsx`. The two poses also work with reduced motion.
- **Theme:** a small round light/dark toggle (sun ↔ moon icon that spins on change); follows the device until clicked, with a 3px dither transition (`src/lib/dither.ts`).
- **Small touches:** a spark burst on every mouse click, a faint film-grain layer, zero-padded item counts in the sidebar, your location and live local time at the bottom of the sidebar (`profile.location` / `profile.timeZone` in `src/content.ts`), and a copy-email button with a toast on the Collab page. Animations are off with reduced motion.
- **AI tools row:** under the project and contact links on the home page: Claude, Claude Code and Gemini as small buttons with a squish-and-ring click animation (they don't navigate anywhere). Logos from [@lobehub/icons](https://github.com/lobehub/lobe-icons) (MIT) in `src/assets/ai/`; edit the list in `src/components/home/AiTools.tsx`.
- **GitHub graph:** section 05 on the home page shows your contributions for the last 12 months in greys (public data via github-contributions-api.jogruber.de, cached for an hour per visitor). Set the username in `github` in `src/content.ts`. Commits count when they are pushed to the default branch with an email that is verified on your GitHub account.
  Reduced-motion users get an instant switch.
- **Collab form:** if `collab.web3formsKey` is set, sends through Web3Forms (no activation). Otherwise it sends through FormSubmit.co (`collab.formEndpoint` in `src/content.ts`), no server needed. The first message ever sent makes FormSubmit email an activation link to `collab.email`; click it once and messages start arriving. Visitors get the `collab.autoReply` text by email.
- **Poke:** a "Pokes this month" counter with a 👉 button, in the sidebar on desktop and on the Collab page on smaller screens. The shared count lives on [Abacus](https://abacus.jasoncameron.dev) (free, no account), one key per month; see `src/components/fx/Poke.tsx`.
- **Routing:** The build emits one `index.html` per route and a sitemap. Share `/projects/rescueready/` or `/collab/web-system/`. Old `#/` links still work. See `src/routes.ts` and `vite.config.ts`.

## Deployment

The site is hosted on Vercel (project `portfolio-v1-0`, live at https://www.kurttimothy.com; domain from Hostinger),
connected to the GitHub repo [Barney227/portfolio](https://github.com/Barney227/portfolio).
Every push to `main` builds and deploys automatically (`npm run build`, output `dist/`), and each pushed
commit also counts toward the GitHub contribution graph. To deploy by hand instead: `npx vercel deploy --prod`.
