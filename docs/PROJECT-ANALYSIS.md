# Project Analysis
Audit date: 31 December 2026. Repository: `Fahrryyy/mudabhaktingabean`, commit `4ce3479` ("try next.js").

Evidence labels used across this package: **[V]** verified by running or reading the code, **[U]** requirement from the owner, **[R]** recommendation, **[A]** assumption, **[Q]** open question.

## 1. Executive summary
The static site is complete and is the approved baseline. The Next.js app in `web/` builds, but is not yet a faithful migration: headings lose their bold weight, the tablet navbar breaks, inner pages have no navigation or footer, homepage content is missing or mislabelled, and the admin area is a non-functional shell that fails open without configuration. Fix fidelity and structure first; backend work waits for frontend approval.

## 2. Method and limits
- [V] Static site and Next production build served locally, rendered in Chromium at 360, 375, 390, 430, 640, 768, 1024, 1280, 1366 and 1440 px. Evidence in `docs/evidence/`.
- Limits: the live domain was not screenshotted (the repository copy was used); Safari, Firefox and real devices were not tested; web-font loading inside the test sandbox was not confirmed; `pages/galeri.html` was inspected by search only; no Supabase project exists, so nothing backend was exercised.
- [Q] The brief says the Next.js code was not pushed, but `web/` is in the repository. If your local copy is newer, re-run this audit on it.

## 3. Technical checks [V]
| Check | Result |
|---|---|
| `npm ci` on Linux | **Fails**: `@next/swc-win32-x64-msvc` is a hard devDependency (Windows only) |
| lint, `tsc --noEmit`, `next build` | Pass, after `npm ci --force` on the audit copy |
| `npm audit --omit=dev` | 0 vulnerabilities |
| HTTP 404 assets, broken images | None on either homepage |
| Automated tests | None exist |

## 4. Findings
Severity: P0 blocks release, P1 fidelity or function, P2 quality.

| ID | Sev | Finding [V] | Fix |
|---|---|---|---|
| F-01 | P0 | `h1`–`h3` render at normal weight. Tailwind preflight resets weight and `globals.css` sets none for `h2`/`h3`. Static uses 800/700 | Restore type rules from `css/layout.css` |
| F-02 | P0 | At 768 the navbar collides with the brand (1 px overflow); the menu button appears only at ≤640, while static CSS switches to a mobile menu at ≤1023 | Port the 1023px navigation breakpoint |
| F-03 | P0 | `/berita`, `/agenda`, `/galeri` and all detail pages have no header or footer | `(public)` route group layout |
| F-04 | P0 | Gallery captions are hard-coded in CSS by position and label the wrong photos (e.g. "Kerja Bakti Rutin" on a crowd at night) | Captions come from photo data |
| F-05 | P0 | `/admin/dashboard` returns 200 to anyone when Supabase env vars are absent | Fail closed |
| F-06 | P0 | `POST /api/auth/login` returns 500 without env. On success or error it redirects with 307, which repeats the POST | Server Action, or 303 |
| F-07 | P0 | Linux install fails (see §3), which can break hosting and CI | Remove the platform package |
| F-08 | P1 | News shows 4 items, static has 5 ("Behind the Scenes" missing) | Port all data |
| F-09 | P1 | Missing: program icons (numbers shown instead), "no upcoming agenda" notice, video side panel and archive button, gallery archive bar, footer TikTok | Recreate from static |
| F-10 | P1 | Video section column order is reversed; agenda ticket is far taller; vision/mission layout differs; gallery uses different photos | Match baseline |
| F-11 | P1 | Nav lacks the "Profil" dropdown and active state, and adds a "Program" item | Match baseline |
| F-12 | P1 | Only 2026 photos copied (40 of 45 optimized files); no year or category filters, though the home heading says 2024–2026 | Port the archive |
| F-13 | P1 | Missions stay in two cramped columns on mobile | One column |
| F-14 | P2 | Lightbox has no next/previous, focus trap or focus return; album pages have no lightbox | Accessible dialog |
| F-15 | P2 | One global title; no Open Graph, per-page metadata, sitemap or branded 404 | Metadata API |
| F-16 | P2 | `globals.css` is 8 lines of minified CSS; content is split across `lib/content.ts`, `data/*` and literals in the Navbar | Restructure |
| F-17 | P2 | Admin login ignores `?error=`; no logout; forms are placeholders | Phase B |
| F-18 | P2 | Video is 37 MB and stored twice in Git | Plan external hosting |

| F-19 | P1 | Static hero has mouse parallax (`js/hero.js`); Next has none, and the old architecture document dropped it on purpose | Restore for fine pointers without reduced motion, or get owner approval to drop it |
| F-20 | P2 | Zod and React Hook Form are installed but not imported | Use in phase B |

## 5. Why earlier work looked different [V]
`docs/VISUAL-AUDIT.md` declares sections "restored", but says no screenshot tool was available: it compared source only. Lint and build cannot detect F-01 to F-04. Screenshot comparison is therefore a release gate.

## 6. Historical documents
| Document | Status | Action |
|---|---|---|
| `PRD.md` v1.0 | Outdated: React step, AOS, Lucide, `kontak.html` | Replace with `docs/PRD.md` |
| `CLAUDE.md` | Outdated: forbids Next.js | Replace with the new one |
| `docs/PRD-PHASE-2.md` | **Empty file** | Delete |
| `README.md` (962 lines) | Good history, mixes plans with status | Archive as `docs/archive/README-v2.1.md` |
| `docs/ARCHITECTURE.md`, `DATABASE.md`, `SUPABASE-SETUP.md`, `MIGRATION-CHECKLIST.md` | Largely valid decisions | Merged here; keep setup guide |
| "Do not paste `sections.css` into the new app" | Reconsidered: rewriting styles by hand caused drift | Port static CSS (see architecture) |
| `docs/VISUAL-AUDIT.md`, `DESIGN-SYSTEM.md`, `COMPONENT-ARCHITECTURE.md`, `FRONTEND-GUIDELINES.md`, `DEVELOPMENT.md`, `PROJECT-ROADMAP.md`, `DEPLOYMENT.md` | Superseded or thin | Archive after review |

## 7. Open questions
| ID | Question | Default until answered |
|---|---|---|
| Q1 | Is WhatsApp `0882008012345` real? It ends in 012345 | Keep, mark unconfirmed; block release on it |
| Q2 | Mission 3: the brief has one sentence; the live site has two ("...dunia digital. Kreativitas dalam dunia teknologi, seni, dan budaya.") | Use the brief's wording |
| Q3 | Consent for identifiable people, especially minors, in photos and video? | Release blocker |
| Q4 | Who hosts the live domain, and where will Next.js deploy? (old docs mention Netlify) | Undecided |
| Q5 | Is the "Login CMS menyusul" pill wanted publicly? | Keep for fidelity; review after |
| Q6 | Where should future videos live? | External URL |
