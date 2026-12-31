# Product Requirements Document v3.0

## 1. Overview
**Vision [U]:** "Muda dalam karya, tulus dalam bhakti, dari Ngabean untuk masa depan."
**Organization:** Karang Taruna Muda Bhakti Ngabean, Padukuhan Ngabean, Kalurahan Banyurejo, Kapanewon Tempel, Kabupaten Sleman, DIY.
**Problem:** updating content means editing code, and the Next.js migration has drifted from the approved design.
**Solution:** a faithful Next.js public site, then a one-admin CMS on Supabase.
**Objectives:** introduce the organization; publish activities and documentation; offer official contact channels; let the admin publish without code.

| User | Needs |
|---|---|
| Visitor (resident, youth, partner) | Understand the organization, see activities, contact it, on a phone |
| Primary administrator (one account) | Publish and correct content safely |

No public registration.

## 2. Official content [U]
Missions: **Kompak dalam Gerak** (Menjaga kerukunan pemuda dan keharmonisan masyarakat) · **Peduli dalam Aksi** (Tanggap terhadap sosial dan kelestarian lingkungan) · **Inovasi dalam Karya** (Mengasah kreativitas dalam dunia digital, teknologi, seni, dan budaya) · **Mandiri dalam Ekonomi** (Mengembangkan potensi desa menjadi peluang usaha masa depan).

Programs: Sosial dan Kemasyarakatan; Kepemudaan; Keagamaan; Olahraga dan Kebersamaan; Kreativitas dan Dokumentasi; Lingkungan dan Gotong Royong.
Routine agenda: waste collection and sorting, every second week of the month. No time or street address is known; do not add one.
Chairman [V, existing site]: Hafiz Fajar. Statement text is taken verbatim from `index.html`.

## 3. Public features
Common rules: Indonesian copy; only approved or published content; no invented facts.

| Feature | Purpose / inputs → outputs | Interactions and rules | Validation and errors | Acceptance |
|---|---|---|---|---|
| Homepage | Overview; content store → 12 sections | Anchors; latest published items (5 news) | Empty section shows an honest message | Passes visual gate at all widths |
| Profile, vision, mission | Identity; fixed content → text | Not editable in CMS v1 | Build fails if content missing | Text equals §2 |
| Programs | Six categories → bento | Links to gallery, video or agenda as in static | — | Six cards with icons |
| Agenda list/detail | Activities; events → list, detail | Recurring or dated; past dated events leave "upcoming" | Unknown slug → 404; empty → existing notice | No fabricated time or place |
| News list/detail | Stories; news → cards, article | Newest first; draft never public | Unknown slug → 404 | Each item has title, category, image, alt |
| Gallery and album | Archive; albums, photos → grid | Filter by year and category; lightbox next/prev/Escape | No match → "no photos" message; image failure → alt | All 45 photos; captions match photos |
| Video | Aftermovie; URL, poster → player | No autoplay; `preload="none"` | Load failure shows a link | Keyboard operable |
| Contact and social | Reach the group; settings → links | WhatsApp, email, Instagram, TikTok, Maps | Missing value hides the link | Every link opens the right target |

## 4. CMS features (future; user: admin)
Common rules: authenticated; server-side Zod validation; draft by default; publish requires all required fields; delete asks for confirmation; errors keep typed input; success and failure are announced.

| Feature | Inputs → outputs | Rules and validation | Errors | Acceptance |
|---|---|---|---|---|
| Login/logout | email, password → session | No signup; generic failure message | Wrong credentials, rate limit, not configured | Logged-out visitor never sees dashboard |
| Overview | — → counts, recent drafts | Real counts only | Query failure shows retry | No placeholder numbers |
| News | title, slug, category, excerpt, body, image → article | Unique slug; published_at set on publish | Duplicate slug, upload failure | Publish appears publicly without deploy |
| Events | title, description, date or recurrence, location?, cover | Date or recurrence required; end ≥ start | Invalid dates | Same |
| Albums | title, slug, year, category, cover | Publishing requires ≥1 photo | Duplicate slug | Draft album hidden with its photos |
| Photos | files, caption, alt, order | JPEG/PNG/WebP ≤5 MB; alt required | Partial batch reports each file | Order persists |
| Videos | title, URL, poster | HTTPS or approved local path | Invalid URL | Renders on homepage |
| Media library | upload, search, delete | Cannot delete a file in use | "In use by …" | No orphan references |
| Settings | contacts, social, maps, footer line | Format-checked; fixed key list | Invalid phone or URL | Footer updates |

## 5. Non-functional
- **Performance [R]:** LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms on mid-range mobile; video not downloaded before play.
- **Accessibility:** WCAG 2.1 AA.
- **Security:** see `SECURITY-ARCHITECTURE.md`.
- **SEO:** per-page title and description, absolute Open Graph image, sitemap, robots; admin `noindex`.
- **Responsive:** 360–1440 px, no horizontal scroll.
- **Maintainability:** strict TypeScript, one source per content item.
- **Reliability:** error boundaries; public pages survive a database outage from cache.
- **Scalability:** hundreds of posts and thousands of photos with pagination.
- **Browsers [R]:** last two versions of Chrome, Edge, Safari, Firefox; Android and iOS.

## 6. Out of scope
Member management, E-KTA, attendance, finance, forum, public registration, other internal systems, multiple admin roles, dark theme.
