# Kurt Timothy Valdez · Portfolio V1.0

A responsive personal portfolio built with React, Vite, TypeScript, Tailwind CSS and Lucide icons.
The home page shows a profile and short previews. Each section also has its own page with full details.

> **Status:** structure is final, but most content is **demo data**. Replace it before publishing (see below).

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

## Pages

| Page | URL | Content |
| --- | --- | --- |
| Home | `#/` | Portrait, intro, links, highlights, previews of Projects, Experience and Certifications |
| Stack | `#/tech-stack` | Technologies grouped by Frontend / Backend / Database |
| Projects | `#/projects` | Full project details; `#/projects/<id>` jumps to one project |
| Experience | `#/experience` | Full timeline with details and skills |
| Certifications | `#/certifications` | Credentials with description, ID and verify link |
| Collab | `#/collab` | Form for visitors; opens their email app with the message filled in |

## Where to edit things

| What | Where |
| --- | --- |
| **All text and entries** (name, intro, links, résumé, highlights, stack, projects, experience, certifications, Collab page) | `src/content.ts` |
| Portrait image and eye positions | `src/portrait.config.ts` and `src/assets/portrait.svg` |
| Colours, spacing, fonts, theme animation CSS | `src/index.css` |
| Theme animation timing | `src/hooks/useTheme.ts` (`REVEAL_MS`, `REVEAL_EASING`) |
| Page title, SEO and link-preview tags | `index.html` |
| Icons for the intro, Stack page and experience badges (add new ones here) | `src/lib/icons.tsx` |
| Organisation logos (e.g. school seal) | `public/logos/` (set `logo` on the experience entry) |
| Project screenshots, résumé PDF, favicon | `public/` |

Optional fields (links, dates, issuers, images...) can simply be removed from `src/content.ts`; the page hides them cleanly.

### Replace before publishing

- LinkedIn link (commented out) and `resume.file` → `src/content.ts`
- `public/resume-sample.pdf` → your real résumé
- `public/demo/*.svg` → real project screenshots (update each project's `image`)
- Certifications and project details → `src/content.ts`
- `og:url`, `og:image` and JSON-LD `url` → `index.html`
- Portrait placeholder → see below

### Replacing the portrait

`src/portrait.config.ts` controls it. The image is used as a mask and tinted with the theme's text colour,
so use a **black-on-transparent** SVG or PNG (a halftone of your photo works best) and leave the eye areas empty.
Then set each eye's `cx`, `cy`, `rx`, `ry` in the image's own coordinates (`viewBox`) so the moving pupils line up.

There are two versions so a photo never turns into a negative: `portrait.svg` (light theme) and
`portrait-dark.svg` (dark theme). To make both from a new photo on a plain white background (Windows PowerShell):

```powershell
.\scripts\halftone.ps1 -In C:\path\photo.jpg -Out src\assets\portrait.svg -Cell 5 -White 0.97 -Black 0.12 -Gamma 2.6
.\scripts\halftone.ps1 -In C:\path\photo.jpg -Out src\assets\portrait-dark.svg -Cell 5 -White 0.97 -Black 0.08 -Gamma 1.4 -Dark -BgCut 0.85
```

`-CropX/-CropY/-CropW/-CropH` pick the head-and-shoulders area (keep a 5:6 shape). The defaults fit a 1024×1536 photo.

## Project structure

```
src/
├─ content.ts            all editable content
├─ portrait.config.ts    portrait image + eye alignment
├─ router.ts             tiny hash router (#/projects, ...)
├─ App.tsx               page switching, title, scroll and focus
├─ index.css             theme tokens and global styles
├─ pages/                one file per page (Home, TechStack, Projects, Experience, Certifications, Collab)
├─ components/
│  ├─ layout/            Header (centred nav) and ThemeSwitch (System / Light / Dark)
│  ├─ home/              Home-only pieces: Profile, Portrait, Highlights and the three previews
│  ├─ experience/        Timeline and OrgLogo badge used on the Experience page
│  └─ ui/                shared building blocks: SectionHeader, PageHeader, SocialLinks, Tags, ExternalLink
├─ hooks/                useTheme, usePupilTracking, useHeaderHeight
├─ lib/links.ts          URL checks for optional links
├─ lib/icons.tsx         Lucide + Simple Icons map behind <Icon name=… />
└─ assets/               portrait artwork
public/                  fonts, favicon, logos, demo screenshots, résumé
scripts/halftone.ps1     turns a photo into the halftone portrait
docs/                    planning documents: brief, design system, implementation prompt, QA checklist
```

## Notes

- **Theme:** System / Light / Dark switch in the header's right corner, with a circular reveal animation.
  Reduced-motion users get an instant switch.
- **Collab form:** no server needed. To receive messages without the visitor's email app, connect a form service later.
- **Routing:** uses `#/` URLs so it works on any static host without extra configuration.
