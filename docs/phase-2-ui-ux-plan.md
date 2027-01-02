# Phase 2 UI/UX Plan

## Scope and Evidence

This plan covers evaluation and design planning only. No legacy website implementation was changed. Audit evidence comes from the root `index.html`, `pages/galeri.html`, `css/`, `js/`, and existing media inventory. No browser or automated viewport rendering was performed for this audit; viewport findings are code-based risks and validation requirements, not visual test claims.

Primary references: `PRD-2.md`, `PRD.md`, root `CLAUDE.md`, and `next-app/CLAUDE.md`. `PRD-2.md` governs Phase 2 scope.

## 1. Existing Website Audit

### Information architecture

The homepage currently contains:

1. Top bar with location and CMS placeholder.
2. Sticky main navigation with Profil dropdown, section links, gallery link, and WhatsApp CTA.
3. Illustration-only hero using `assets/images/hero/panorama.webp` and responsive `srcset`.
4. Ketua welcome section with Hafiz Fajar portrait.
5. Organization profile and three activity/value statements.
6. Official vision and four mission statements.
7. Six program/activity areas using a bento layout.
8. Verified recurring agenda: waste collection and sorting every second week of each month.
9. News and documentation highlights rendered from `js/data.js`.
10. Featured HUT RI 2026 aftermovie with deferred video loading.
11. Homepage gallery mosaic with lightbox.
12. Contact CTA for WhatsApp and Instagram.
13. Footer with organization identity, navigation, official contact links, location, and Google Maps.
14. Separate gallery archive page with year/category filters, video, 45-photo inventory claim, and lightbox.

### Existing strengths

- Semantic landmarks, skip link, heading structure, labels, `aria-expanded`, `aria-controls`, `aria-current`, live regions, and dialog-based lightbox are present.
- Brand palette is centralized in CSS variables and stays within warm red, coral, orange, yellow, cream, and white tones.
- Authentic project assets are used: panorama illustration, logo, Ketua portrait, optimized images, thumbnails, and aftermovie.
- Homepage composition already avoids a uniform card grid. Bento programs, ticket-style agenda, editorial news, video showcase, and gallery mosaic create section variation.
- Image width/height attributes, `srcset`, lazy loading, video `preload="none"`, and Intersection Observer reveal animations show performance intent.
- Content language distinguishes community participation from internal activities in many places, reducing overclaiming.
- Mobile navigation has an explicit open/close state, Escape handling, dropdown state, and scroll locking-like visual containment through an overflow menu.

### Current implementation observations

- `index.html` is one long document with all public sections and duplicated shell markup also present in `pages/galeri.html`.
- `js/data.js` creates agenda and news content at runtime through `innerHTML`; the data model is a useful migration source but needs typed records and server-rendered loading/error states in Next.js.
- `js/navigation.js` handles mobile menu, dropdown, back-to-top, and sticky header state. `js/animation.js` handles scroll reveal and active section state.
- Responsive CSS currently uses `1023px`, `640px`, and `390px` boundaries. PRD-2 requires explicit validation at 360, 375, 390, 480, 768, 1024, and 1440px.
- `css/variables.css` defines warm-light tokens but no dark theme tokens. No `prefers-color-scheme`, theme selector, persistence, or dark-mode initialization was found.
- Root site loads Plus Jakarta Sans from Google Fonts and uses a broad responsive type scale. Next.js should keep Plus Jakarta Sans as default unless a deliberate, approved typography change is made.

## 2. UI/UX Problems and Practical Improvements

These are findings from source inspection. They require browser validation before implementation acceptance.

| Area | Problem or risk | Recommended improvement |
|---|---|---|
| Hero hierarchy | Hero is image-only; the primary organization message and actions are absent from the hero itself. The first meaningful heading starts in the welcome section. | Keep illustration as focal point, but add concise HTML overlay or adjacent editorial copy with one primary action and one secondary action. Keep all text accessible outside image pixels. |
| Navigation | Header, menu, top bar, and footer navigation are duplicated across two HTML documents. Desktop/mobile behavior depends on several CSS states. | Create one Next.js site shell with typed navigation data, active route/section state, a compact mobile drawer, and a clear visible current state. |
| Mobile navigation | Menu has no explicit body scroll lock or focus trap. Long menus can compete with viewport height. | Use a dialog-like mobile drawer, trap focus while open, close on Escape/backdrop, restore focus, and prevent background scrolling. |
| Top bar | Location text can consume narrow widths; CMS placeholder is hidden below 640px, leaving no useful equivalent. | Keep location as a compact icon link on narrow screens. Remove the placeholder from public navigation until login exists, rather than presenting unavailable functionality. |
| Section density | Homepage has many long sections before contact. Repeated headings and content can create scroll fatigue. | Use stronger section rhythm: alternate editorial split, full-bleed media, compact list, and one focused CTA. Keep homepage summaries and move detail to routes. |
| Programs | Six program blocks are informative but still create a large content cluster and several repeated “Lihat...” links. | Retain six official program areas but use a deliberate editorial sequence: one featured area, four compact rows, one environment callout. Avoid adding decorative cards. |
| Agenda | Only one verified agenda exists, followed by an empty-state notice. This is accurate but visually prominent. | Make the recurring agenda a clear schedule row and place future-agenda empty state in a quiet, useful note with official channels. Do not invent dates or times. |
| News | News is documentation-derived and generated client-side. There is no explicit loading or error state because data is local. | Model articles as published/draft records later. Add skeleton, empty, and error states before Supabase connection. Keep factual “participation” wording. |
| Gallery | Homepage and archive both rely on lightbox/filter interactions. Dialog controls need systematic focus and screen-reader testing. | Use Next.js Image, explicit dialog title/description, focus restoration, keyboard arrow navigation, Escape close, and no layout shift. Preserve filters as URL state on archive route. |
| Video | Video is correctly `preload="none"`, but video poster and player states are not represented as a designed loading/error experience. | Keep deferred loading, add poster fallback and accessible error copy, and avoid autoplay. Store featured video metadata later. |
| Typography | Existing scale is coherent, but long Indonesian headings and labels need wrapping checks at 360–390px. | Define max measure, fluid headings, and deliberate mobile line lengths. Test every heading at required widths. |
| Spacing | CSS uses useful clamp tokens, but the number of sections risks uneven perceived spacing and long gaps around media. | Define section density variants: `compact`, `standard`, `feature`, and `dark`. Use a consistent content rail and avoid per-section arbitrary margins. |
| Light mode | Warm-light palette is centralized and visually coherent in source. | Preserve tokens, add surface/ink/line roles instead of hardcoded colors, and test contrast for every component state. |
| Dark mode | No dark mode implementation exists in legacy CSS. Browser dark-mode behavior can produce inconsistent results if not controlled. | Add explicit light/dark design tokens in Next.js, respect system preference before manual choice, persist choice, avoid theme flash, and test media, borders, inputs, footer, and brand colors. |
| Accessibility | Good baseline semantics exist, but no evidence of focus-trap, contrast audit, reduced-motion browser test, or complete keyboard testing. | Add automated accessibility checks plus keyboard testing for navigation, dropdown, gallery dialog, filters, forms, and theme control. |
| Animation | Reveal animations use opacity/transform and reduced-motion handling, which is good. Several hero animations and staggered reveals still need performance review on low-power mobile. | Limit animation to meaningful entrance/state transitions, cap stagger count, pause decorative motion when hidden, and honor reduced motion globally. |
| Runtime states | Static site has no network loading or error states. | Design reusable loading, empty, error, retry, and success feedback states before dynamic migration. |
| Content trust | README notes WhatsApp requires owner confirmation; source currently displays it as official contact. | Mark WhatsApp as pending owner confirmation in migration checklist. Do not alter or republish contact data without approval. |

### Viewport strategy

| Width | Design check |
|---:|---|
| 360px | No horizontal overflow; hero copy, logo, buttons, filters, email, gallery controls, and dialog controls fit. |
| 375px | Validate heading wraps, touch targets, top-bar location, and footer columns. |
| 390px | Confirm menu label behavior, CTA stacking, and gallery captions. |
| 480px | Confirm mobile-to-tablet transition does not create oversized single-column media. |
| 768px | Validate tablet navigation, two-column editorial sections, bento balance, and gallery proportions. |
| 1024px | Validate breakpoint transition to desktop navigation and content rail width. |
| 1440px | Prevent excessive line lengths and stretched media; preserve intentional whitespace and editorial composition. |

## 3. Design Direction

### Visual character

Modern youth community with local identity: warm, active, welcoming, and credible. Use authentic photographs and the existing panorama illustration as evidence of real community activity. Design should feel editorial and composed, not like a generic SaaS dashboard or repeated landing-page card grid.

### Color tokens

Use semantic tokens, not raw colors throughout components:

| Token | Light mode | Dark mode intent |
|---|---|---|
| `brand-red` | `#C63D2F` | Same brand red for actions and identity, adjusted only if contrast requires a defined accessible variant |
| `brand-coral` | `#E25E3E` | Same brand coral for secondary emphasis |
| `brand-orange` | `#FF9B50` | Same accent, used sparingly |
| `brand-yellow` | `#FFBB5C` | Same highlight, not used for small text |
| `surface-page` | `#FFF8EF` or `#FFFFFF` | Warm near-black neutral, not blue/green |
| `surface-raised` | `#FFFFFF` | Dark warm surface |
| `surface-muted` | `#FFF1E0` | Dark warm muted surface |
| `ink-primary` | `#351B17` | Warm near-white |
| `ink-secondary` | `#5B3831` | Warm light neutral |
| `line` | `#EBD4C0` | Low-contrast warm border |

Brand color values remain fixed. Dark mode changes semantic surfaces and text, not organizational identity.

### Typography system

- Primary family: Plus Jakarta Sans.
- Display: `clamp(2.25rem, 6vw, 5.5rem)`, weight 700–800, tight line height, short measure.
- Section heading: `clamp(1.8rem, 3.5vw, 3.25rem)`, weight 700.
- Lead: `1.05rem–1.2rem`, line height 1.7, max measure 42–52rem.
- Body: 1rem minimum, line height 1.65.
- Label/kicker: 0.75–0.875rem, uppercase only for short labels, increased tracking.
- Buttons: 0.875–1rem, weight 600, minimum 44px touch target.

## 4. Proposed Homepage Structure

### 1. Utility bar

- **Purpose:** Establish place and official context without competing with primary navigation.
- **Content:** Padukuhan Ngabean location link; approved social/contact shortcut only when confirmed.
- **Layout:** Thin warm-red strip on desktop; compact single link on mobile.
- **Responsive:** Hide secondary items below 480px; retain accessible location link.
- **Interaction:** External links open safely; no unavailable CMS login placeholder.
- **Supabase later:** Site settings/contact data, if approved.

### 2. Main navigation

- **Purpose:** Provide stable access to public information.
- **Content:** Logo, Beranda, Profil, Program/Kegiatan, Berita, Video, Galeri, Kontak, one contact CTA.
- **Layout:** Sticky shell with transparent/overlay state only where legible; solid surface after scroll.
- **Responsive:** Desktop navigation at 1024px and above; mobile drawer below 1024px.
- **Interaction:** Active section/route, keyboard dropdown, focus restoration, Escape close.
- **Supabase later:** No, except configurable contact CTA.

### 3. Hero: “Ruang gerak bersama”

- **Purpose:** Explain identity immediately and direct visitors toward activity and profile information.
- **Content:** Existing panorama, official slogan, concise description, `Lihat kegiatan`, `Kenali kami` actions.
- **Layout:** Asymmetric editorial composition: illustration remains dominant, text sits in an HTML panel or adjacent column, no text embedded in image.
- **Responsive:** Mobile uses intentional crop/position and stacks text below or over a controlled surface; never shrink desktop composition blindly.
- **Interaction:** Subtle image reveal and one-time text entrance; no continuous decorative motion.
- **Supabase later:** Hero copy and image reference may come from `site_settings`.

### 4. Sambutan Ketua

- **Purpose:** Humanize the organization and establish leadership welcome.
- **Content:** Existing approved welcome text, Hafiz Fajar name/title, existing portrait.
- **Layout:** Portrait-led split with quote-like text block, avoiding a generic card.
- **Responsive:** Image first or text first based on reading priority; portrait constrained for 360–480px.
- **Interaction:** One reveal transition; no image zoom required.
- **Supabase later:** Yes, editable welcome/profile record and media reference.

### 5. Profil dan nilai kerja

- **Purpose:** Explain role, local context, and values before program details.
- **Content:** Existing organization description, history/value copy, three documented activity/value statements.
- **Layout:** Editorial text rail plus numbered statements with strong typographic dividers.
- **Responsive:** Single column with compact statement rows on mobile; preserve reading order.
- **Interaction:** Minimal hover/focus treatment on statement links if links exist.
- **Supabase later:** Yes, organization profile/site settings.

### 6. Visi dan misi

- **Purpose:** Make official direction easy to scan and trust.
- **Content:** Exact approved vision and four missions from current site/README.
- **Layout:** Vision as a large colored band; missions as four sequential editorial rows, not four identical cards.
- **Responsive:** Vision remains prominent; mission rows stack with clear numbering and spacing.
- **Interaction:** None beyond accessible anchor navigation.
- **Supabase later:** Yes, editable profile/settings content.

### 7. Program dan kegiatan

- **Purpose:** Show how the organization participates in community and internal youth activities.
- **Content:** Six existing official areas only: social/community, youth, religious, sports/togetherness, creativity/documentation, environment/gotong royong.
- **Layout:** One featured program with image or accent, followed by compact text rows and one environment callout. Keep existing bento spirit without repeating six cards.
- **Responsive:** Featured item full width; rows stack; actions remain touch-sized.
- **Interaction:** Links to relevant archive/detail pages; restrained hover on actionable items.
- **Supabase later:** Yes, `programs` with publication status and optional media.

### 8. Agenda rutin

- **Purpose:** Communicate verified recurring activity without fabricating dates.
- **Content:** Current second-week waste collection/sorting activity and a clear “more agenda not announced” state.
- **Layout:** Schedule/ticket row with date cadence, description, and one documentary image.
- **Responsive:** Date cadence becomes a top label; image moves below text at mobile widths.
- **Interaction:** Detail disclosure only when content exists; official-channel link for updates.
- **Supabase later:** Yes, `events`; draft/unconfirmed entries stay hidden.

### 9. Berita dan sorotan

- **Purpose:** Surface recent factual stories from documentation.
- **Content:** Existing HUT RI 2026, Ramadan/Bukber, kerja bakti, internal youth, and aftermovie production stories, subject to owner approval.
- **Layout:** One lead story plus a short vertical list; avoid a uniform grid.
- **Responsive:** Lead first, list rows below; thumbnails maintain aspect ratio.
- **Interaction:** Detail route, loading skeleton, empty state, and error retry state.
- **Supabase later:** Yes, `articles` from PRD-2, with draft/published/archived status and slug.

### 10. Featured video

- **Purpose:** Give the archive a strong moving-image entry point.
- **Content:** Existing HUT RI 2026 aftermovie and approved description.
- **Layout:** Wide player with editorial metadata beside or below, not a decorative background video.
- **Responsive:** 16:9 player, metadata below on mobile.
- **Interaction:** Native controls, no autoplay, poster, fallback/error copy, reduced-motion-safe entrance.
- **Supabase later:** Yes, `featured_videos` and Storage reference.

### 11. Gallery highlights

- **Purpose:** Show authentic activity quickly and route visitors to the full archive.
- **Content:** Existing six selected photos and archive link; preserve documented captions and categories.
- **Layout:** Controlled mosaic with varied image sizes and captions; no arbitrary masonry that harms reading order.
- **Responsive:** One-column or two-column sequence at mobile; preserve focal crops and captions.
- **Interaction:** Accessible lightbox with keyboard navigation, focus restore, count, caption, and close.
- **Supabase later:** Yes, `galleries` and `gallery_images`; media in Supabase Storage.

### 12. Pesan & Kesan

- **Purpose:** Enable public community response with moderation.
- **Content:** Approved messages plus form fields: name required, origin/organization optional, message required.
- **Layout:** Editorial quote rail beside compact form; approved messages should not become an endless card grid.
- **Responsive:** Form stacks below featured approved message; clear character limit and touch targets.
- **Interaction:** Client/server validation, loading, success/error feedback, spam protection, no immediate public display.
- **Supabase later:** Yes, `messages`; insert as `Pending`, public query only `Approved`.

### 13. Contact and collaboration CTA

- **Purpose:** Provide a clear path to official channels.
- **Content:** Approved WhatsApp, Instagram, TikTok, email, and Google Maps links. WhatsApp requires owner confirmation per README.
- **Layout:** Strong warm-red section with two actions and concise copy, followed by location detail.
- **Responsive:** Buttons stack at narrow widths; long email wraps safely.
- **Interaction:** External link safety and visible focus states.
- **Supabase later:** Yes, site settings/contact record.

### 14. Footer

- **Purpose:** Consolidate identity, navigation, contact, location, and legal/copyright context.
- **Content:** Logo, organization description, public navigation, official contacts, Maps link, slogan, copyright.
- **Layout:** Four intentional columns on wide screens; identity and location receive more width than utility links.
- **Responsive:** Single column with clear section headings and no cramped contact rows.
- **Interaction:** Keyboard-accessible links; no hidden essential content.
- **Supabase later:** Contact/settings data may be dynamic.

## 5. Responsive Design Strategy

- Use mobile-first layout and treat 360px as a first-class design target.
- Use content-driven breakpoints around 640px, 768px, and 1024px; validate explicitly at all PRD-2 widths rather than assuming breakpoint correctness.
- Set a max content rail near the existing 76rem, with fluid gutters and no full-width text paragraphs.
- Use CSS grid for editorial composition, flex for controls, and avoid fixed widths that create overflow.
- Give every image an intrinsic ratio, `sizes`, descriptive alt text, and a mobile crop decision.
- Minimum interactive target: 44px by 44px. Keep buttons full-width or stacked where needed on narrow screens.
- Use URL routes for detail content and URL query state for gallery filters.
- Test keyboard, touch, landscape mobile, reduced motion, long titles, long email, empty content, and slow media loading.

## 6. Light/Dark Mode Strategy

- Add semantic design tokens for page, raised surface, muted surface, primary/secondary ink, line, focus, and brand actions.
- Default to system preference when no saved preference exists.
- Persist manual choice in local storage or cookie, depending on server-rendering strategy.
- Prevent flash with an inline, minimal theme bootstrap or server-readable cookie; do not wait for client hydration to choose theme.
- Keep logo, authentic images, and brand colors visually recognizable. Do not recolor photographs.
- Audit contrast for text, buttons, links, focus rings, borders, form fields, gallery captions, video metadata, and footer.
- Provide a labeled theme toggle with `aria-pressed`; do not rely on color alone.
- Test light/dark at every required viewport and with browser/system forced-color settings where available.

## 7. Component Architecture

Suggested Next.js structure:

```text
next-app/src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── profil/page.tsx
│   │   ├── berita/page.tsx
│   │   ├── berita/[slug]/page.tsx
│   │   ├── kegiatan/page.tsx
│   │   ├── galeri/page.tsx
│   │   └── kontak/page.tsx
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── error.tsx
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── UtilityBar.tsx
│   │   ├── SiteHeader.tsx
│   │   ├── MobileNav.tsx
│   │   └── SiteFooter.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── WelcomeSection.tsx
│   │   ├── ProfileSection.tsx
│   │   ├── VisionMissionSection.tsx
│   │   ├── ProgramsSection.tsx
│   │   ├── AgendaSection.tsx
│   │   ├── NewsSection.tsx
│   │   ├── FeaturedVideoSection.tsx
│   │   ├── GalleryHighlights.tsx
│   │   ├── GuestbookSection.tsx
│   │   └── ContactCta.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── SectionHeading.tsx
│       ├── MediaFrame.tsx
│       ├── LoadingState.tsx
│       ├── EmptyState.tsx
│       ├── ErrorState.tsx
│       ├── Lightbox.tsx
│       └── ThemeToggle.tsx
├── lib/
│   ├── supabase/
│   ├── validations/
│   └── utils/
├── services/
│   ├── content.ts
│   ├── media.ts
│   └── messages.ts
├── types/
│   ├── content.ts
│   └── media.ts
└── hooks/
    ├── useTheme.ts
    └── useLightbox.ts
```

Keep content records and presentation components separate. Prefer Server Components for public content reads; isolate interactive navigation, lightbox, theme toggle, and guestbook form as Client Components.

## 8. Animation Guidelines

- Animate only opacity and transform where possible.
- Use short reveal transitions for section entry; avoid animating every child on long pages.
- Use one deliberate hero entrance, not continuous hero movement.
- Keep hover effects functional: underline, button feedback, controlled image scale.
- Disable or reduce movement under `prefers-reduced-motion: reduce`.
- Do not autoplay video or create motion that competes with reading.
- Avoid layout-affecting animation, large blur effects, perpetual loops, and scroll-linked effects without measured performance.
- Define motion tokens and reuse them consistently.

## 9. Supabase Dynamic Content Mapping

| Public content | Phase 2 source | Status rule | Media |
|---|---|---|---|
| Organization profile, welcome, vision, mission, contact | `site_settings` or approved profile structure | Published/active settings only | Storage references where needed |
| Programs | `programs` | Published only | Optional image |
| News | `articles` | Published only; slug required | Article image in Storage |
| Agenda | `events` | Published/confirmed only | Optional event image |
| Gallery albums | `galleries` | Published only | Album metadata |
| Gallery photos | `gallery_images` | Parent album published | Supabase Storage |
| Featured video | `featured_videos` | Published/active only | External URL or Storage policy to be approved |
| Guestbook submissions | `messages` | Public reads only `Approved`; inserts start `Pending` | No unnecessary personal data |
| Admin access | `admin_profiles` + Supabase Auth | Admin authorization and RLS | No public registration |

Required future states: loading, empty, error, draft-hidden, published, and moderation-pending. Do not expose service-role credentials in the browser. Final table shape and naming must be approved before migrations; `PRD-2.md` uses `articles`, while older `PRD.md` uses `news`.

## 10. Implementation Roadmap

1. **Approve this plan and content inventory.** Confirm official copy, image permissions, WhatsApp status, and any hero text.
2. **Create design tokens and shell.** Build typography, semantic color tokens, theme bootstrap, utility bar, navigation, footer, buttons, headings, and state primitives.
3. **Build public homepage composition.** Implement section order and responsive layouts with approved static data first; do not add CMS behavior yet.
4. **Migrate authentic media.** Use Next.js Image/video patterns, verify paths, dimensions, alt text, captions, and mobile crops.
5. **Add public routes.** Profile, activities, articles, gallery archive, and contact routes with metadata and detail states.
6. **Add interaction quality.** Mobile drawer accessibility, lightbox focus behavior, gallery URL filters, reduced motion, and theme switching.
7. **Run UI validation.** Browser test at 360, 375, 390, 480, 768, 1024, and 1440px; test light/dark, keyboard, touch, slow media, and no-overflow conditions.
8. **Prepare data contracts.** Define TypeScript types and service boundaries matching approved Supabase schema; keep local fixtures until schema approval.
9. **Integrate Supabase.** Add migrations, RLS, Storage, published filtering, loading/error states, and content fallback only after data model approval.
10. **Add Pesan & Kesan.** Implement server validation, spam protection, pending moderation, approved-only display, and privacy-safe output.
11. **Defer CMS and Phase 3.** Admin dashboard follows public UI and data contracts. Do not implement membership, E-KTA, organizational structure, attendance, or financial management.

## Acceptance Checks for Design Stage

- All existing approved homepage sections have a planned destination.
- No invented organizational facts or unapproved statistics appear in the plan.
- Brand palette contains no blue or green.
- Static legacy website remains unchanged during planning.
- Mobile and desktop validation widths are explicit.
- Dark mode has a complete token and flash-prevention strategy.
- Public dynamic content has loading, error, empty, and publication-state plans.
- Guestbook moderation and privacy are planned before public display.
