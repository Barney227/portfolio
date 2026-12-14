# Handoff guide for AI agents (and people)

Read this first. It explains what this project is, how it is built, what has been decided with the owner,
and what is still open. `README.md` covers running the site and where to edit things; this file covers the
context behind them.

## 1. What this is

- Personal portfolio of **Kurt Timothy Valdez**, a BSIT student (Araullo University, Cabanatuan City,
  graduating 2028, Dean's Lister, GWA 1.30) and freelance software developer. He is also a volunteer
  responder, cameraman and editor for **UNTV News & Rescue** in Nueva Ecija (since November 2024).
- **Live:** https://www.kurttimothy.com. The bare `kurttimothy.com` and the old
  `portfolio-v1-0-topaz.vercel.app` both redirect there.
- **Repo:** github.com/KurtDev27/portfolio, branch `main`.
- The design was first modelled on marwieang.com (layout and feel only, not copied code). Some ideas came
  from bryllim.com (the guided tour); those were rebuilt from scratch.

## 2. Working with the owner

- Kurt writes in **Taglish** (Tagalog + English). Reply the same way.
- **After every commit, push to `origin main`.** Each push auto-deploys to Vercel and counts on his GitHub
  contribution graph. Commit messages: a short summary line, then bullet points.
- Check visual changes in a browser before calling them done (`npm run build`, then `npm run preview`, which
  serves on port 4173 by default; `.claude/launch.json` runs it on 4180).
- He sends screenshots and phone photos in chat; most content changes start that way.

### Decisions already made (don't undo these without asking)

- Title is **"Software Developer"** (not "full-stack"); the intro says "freelance AI-native software developer".
- **Every project is a solo project.** Each one shows "Solo project".
- **UNTV stays off the home intro.** It appears in About, Experience and Certifications only.
- The About text is kept **short and direct** (three short paragraphs).
- Freelance work is described as "for student clients". Don't word it as doing classmates' school
  requirements, which could read as academic dishonesty.
- The résumé has no Senior High section.
- The "Available for freelance" badge was removed from the portrait.
- The OpenAI logo was removed from the "AI tools I build with" row. OpenAI is still listed as text on the
  Stack page.
- The Stack page lists only what the projects actually use, plus a "Currently Learning" group. Don't add
  buzzwords or tools he doesn't use.

### Rules to keep

- **Certificates must stay genuine.** Straightening, cropping, evening out the lighting and boosting colour
  across the whole image are fine. Never change their text, names, colours of specific parts or
  signatures. Never use AI-redrawn or "recreated" versions: one was offered once, with a signature that
  didn't match, and it was refused.
- **RescueReady is private.** Don't publish its source or git history: the history contains a real SQL
  dump with password hashes and personnel data. Screenshots use demo data only. Don't show the login page,
  which has real people's photos.
- Keep personal details off third-party services, apart from those already in use (FormSubmit, Abacus).
- Don't bypass Windows security (Smart App Control blocked his BMI .exe; the screenshot was redrawn from
  the decompiled form instead).

## 3. Stack and commands

React 19, Vite 8, TypeScript (strict), Tailwind CSS v4, lucide-react and simple-icons for icons, and the
Geist / Geist Mono / Geist Pixel fonts (in `public/fonts`). There is no backend.

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit + vite build -> dist/
npm run preview
```

## 4. How the code is laid out

- `src/content.ts` is the **single source of truth for all text**: profile, about, highlights, techStack,
  projects, experience, certifications, collab settings, nav and page intros. Most content requests are
  edits here plus files in `public/`.
- `src/router.ts` handles browser history and legacy hash links. `src/routes.ts` defines URLs and metadata. The routes are `''`, `about`, `tech-stack`, `projects`, `experience`,
  `certifications` and `collab`; `/projects/<id>/` opens a dedicated case study.
- `src/pages/*` holds one component per page. `src/components/home/*` holds the home sections.
- `src/components/layout/Header.tsx` is the top pill nav with a More dropdown on phones, a full row on tablets, and a sidebar on desktop
  (≥1024px) with Poke, local time and the theme switch.
- `src/index.css` holds the design tokens (CSS variables for dark and light) and all animation CSS, grouped
  in commented sections.
- `index.html` holds the SEO, Open Graph and JSON-LD tags, the theme-before-paint script and the
  **inline loading screen** (`#boot`).

### Features and where they live

| Feature | Files | Notes |
|---|---|---|
| Loading screen "kurt.dev" | `index.html` (`#boot` markup and inline CSS), `src/boot.ts` | Stays up while fonts load (first visit minimum 1.25s, no minimum on repeat visits or reduced motion, at most 4s). Exports `bootDone`; page animations are paused while `html.is-booting` is set |
| Dither page reveal | `src/lib/dither.ts` (`ditherReveal`) | 3px dots clear from the top down over 1s, eased |
| Dither theme switch | `src/hooks/useTheme.ts`, `src/lib/dither.ts` (`ditherMaskFrames`, `warmDitherFrames`) | View Transition with mask-image keyframes. Frames are pre-built in idle time and cached per viewport size |
| Portrait entrance | `src/components/home/Portrait.tsx`, CSS "Portrait" | A monochrome highlight sweeps down the portrait once per page load, restoring colour as it passes |
| Coding cloud | `src/components/home/CodingCloud.tsx`, CSS "Coding cloud" | Click or press Enter or Space to toggle typing beside the AI tools |
| Home clouds | `src/assets/clouds-far.png`, `src/assets/clouds-near.png`, `.clouds` in `src/index.css` | Two subtle pixel layers drift along the bottom. Static with reduced motion |
| Guided tour ("Kurt" cursor) | `src/components/fx/GuideTour.tsx`, CSS "Guided tour" | Desktop only (fine pointer, motion allowed). Opt-in with Skip and Escape. The replay pill can be dismissed (`localStorage` `tour-prompt`). Steps are in `STEPS` |
| Poke counter | `src/components/fx/Poke.tsx` | Abacus API (`abacus.jasoncameron.dev`), namespace `kv-portfolio-7f3a`, key `pokes-YYYY-MM`. Uses `/info` to read (no 404) and `/hit` to add |
| Collab form | `src/pages/CollabPage.tsx`, `collab` in `content.ts` | FormSubmit to his Gmail (already activated). Web3Forms is used instead if `web3formsKey` is set |
| Projects gallery | `src/pages/ProjectsPage.tsx` | `screenshots[]` adds thumbnails and a `<dialog>` viewer. Images use `src/lib/images.ts` (`-800.jpg` for small sizes) |
| Services | `src/components/home/Services.tsx`, `services` in `content.ts` | Each service links to `/collab/<id>/` with the matching inquiry selected |
| Experience logos and links | `src/components/experience/OrgLogo.tsx`, `Timeline.tsx` | Entry fields: `logo`, `orgMark` (a wordmark after the name) and `orgUrl` (makes name, wordmark and logo link out) |
| Certificates | `src/pages/CertificationsPage.tsx` | Click to open full size. Order in `content.ts` = display order; the home page shows the first 3 |

## 5. Assets and how they were made

- **Project screenshots** go in `public/projects/` as `name.jpg` (1600px) plus `name-800.jpg` (800px).
- **About photos** go in `public/about/`. They are 4:5 (800×1000), kept as taken: selfies are not
  un-mirrored, because he prefers how they look as taken.
- **Logos** go in `public/logos/`:
  - `untv-news-rescue-badge.jpg` (the diamond)
  - `untv-news-rescue-wordmark.jpg`
  - `rescueready.svg` (shield + pulse, hand-drawn SVG)
  - the Araullo seal
- **Certificates** go in `public/certificates/`. The UNTV Rescue Summit 2026 one is a phone photo processed
  with `scripts/cert-scan.ps1` (perspective warp, flat-field white, colour boost). Windows PowerShell with
  System.Drawing is enough; Python is not installed.
- **Link preview**: `public/og-image.png` is rendered from `scripts/og-image.html` with headless Edge
  (command at the top of that file). Re-render it if the name, title or domain changes.
- **Résumé**: edit `resume/resume.html`, then print to `public/resume.pdf` with headless Edge (command at
  the top of that file). Keep it to one page. Edge needs its own `--user-data-dir` to run headless here.

## 6. Hosting, domain, SEO

- **Vercel** project `portfolio-v1-0` (team "Kurthy", Hobby). Every push to `main` deploys.
- **Domain**: `kurttimothy.com`, bought at **Hostinger** (expires 2027-12-11; remind him about
  auto-renew and the registrant email verification). DNS at Hostinger has two records:
  - A record `@` → `216.198.79.1`
  - CNAME `www` → `65d9bc1b8b94bd26.vercel-dns-017.com`

  The TXT, MX and DMARC records are Hostinger's anti-spoofing defaults plus Google's verification TXT. Keep
  them. In Vercel the apex 308-redirects to `www`.
- `vercel.json` 308-redirects every path on `portfolio-v1-0-topaz.vercel.app` to the same path on
  `www.kurttimothy.com`. It needs two rules (`/` and `/:path+`), because `/:path*` does not match the root.
- `index.html` canonical, `og:url`, `og:image` and the JSON-LD all use `https://www.kurttimothy.com/`.
  `public/robots.txt` is static. `vite.config.ts` generates `dist/sitemap.xml` and route-specific HTML.
- **Google Search Console**: Domain property `kurttimothy.com` is verified and the sitemap has been
  submitted. Bing Webmaster Tools has not been set up yet (it can import from Search Console).

## 7. Open items and ideas

- **LinkedIn**: he doesn't have one yet. The `socials` entry in `content.ts` is commented out, ready to
  fill. Searching his name also shows another person's LinkedIn, so his own profile linking to the site
  would help.
- **Testimonial**: not started.
- **Projects**: Real Estate Agent Portal and Student Grading System have public source repos. BMI Calculator
  has a public README and preview only. RescueReady stays private. Demo videos are still open.
- **Bing Webmaster Tools** setup.
- `docs/` holds the **original planning documents** from the first build. They are history, not current
  instructions: the site has moved on (real content, a different hero, new features). Where they disagree
  with the code or this file, trust the code and this file.
