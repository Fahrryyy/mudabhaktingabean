# Architecture

Status: Phase 0 decisions. No Next.js app and no Supabase project exist yet.

The live site stays the static root (`index.html`, `css/`, `js/`, `pages/`, `assets/`). Netlify keeps publishing that root until a tested cutover is approved. The new app will live in `web/` so this migration cannot overwrite the rollback copy.

## System

```text
Visitor                         Admin (one account)
   |                                |
   v                                v
web/ public routes            web/admin/*
server components             server session check
   |                                |
   +-------------+------------------+
                 |
                 v
        Supabase (hosted)
     Postgres + Auth + Storage
              RLS on
```

Next.js App Router is the only server. No Express app. Browser code uses the anon key only. The service role key stays on the server, and only for rare maintenance scripts, never in client bundles.

## Why `web/`

`PRD.md` still describes a React step, then Next.js. `README.md` section 3.2 and this platform brief say skip that and go straight to Next.js. `web/` keeps both true during the build: the approved static site remains bootable, and the new app can be reviewed beside it.

At cutover, point the new host at `web/`. Do not delete the static tree in the same change.

## Folder map (`web/`)

```text
web/
  src/app/(public)/          pages visitors see
  src/app/admin/login/       public only as a login form
  src/app/admin/dashboard/   all routes behind server auth
  src/components/layout/     topbar, header, footer
  src/components/sections/   homepage sections, one folder per section
  src/components/ui/         button, skip link, icons
  src/components/admin/      tables, forms, sidebar
  src/features/<domain>/     queries and mutations, no JSX
  src/lib/supabase/          browser, server, middleware clients
  src/lib/validations/       Zod schemas
  src/lib/content/           approved copy that is not CMS-managed
  src/types/
  src/styles/globals.css     Tailwind plus brand tokens
supabase/migrations/         schema source of truth, repo root
supabase/seed.sql            published rows copied from js/data.js and js/archive-data.js
docs/                        these files
```

Server Components by default. Client Components only for the mobile menu, hero motion, lightbox, dashboard forms, and other event handlers.

## What is CMS data vs code

| Content | Where it lives |
|---|---|
| Vision, mission, chairman statement, program blurbs | `src/lib/content/organization.ts`. Not a free-text settings field. |
| News, events, albums, photos, video records | Postgres |
| Contact, social links, footer line | `site_settings` |
| Hero artwork, logo, chairman portrait, SVG icons, wave | `web/public/`, copied from `assets/` |
| Aftermovie file | stays a static file in `public/videos/`. CMS stores a URL, not a Supabase upload. |

`README.md` also lists `organization_profile` and `programs` tables. Those are not created. Approved wording must not be editable by accident. A later migration can add them without breaking the CMS.

## Public routes

- `/` homepage, same section order as `index.html`
- `/berita`, `/berita/[slug]`
- `/agenda`, `/agenda/[slug]`
- `/galeri`, `/galeri/[slug]`

Homepage sections render the latest published rows. Empty tables render the same honest empty state the static site already uses for future events. No fake cards.

## Admin routes

- `/admin/login`
- `/admin/dashboard`
- `/admin/dashboard/berita`, `/tambah`, `/[id]/edit`
- `/admin/dashboard/agenda` (same create/edit pattern)
- `/admin/dashboard/galeri`
- `/admin/dashboard/video`
- `/admin/dashboard/media`
- `/admin/dashboard/pengaturan`

`middleware.ts` refreshes the Supabase session and blocks every `/admin/dashboard` path when no user is present. Each mutation also checks the user on the server. Hiding a button is not a control.

## Auth model

One admin. No signup page. The account is created in the Supabase dashboard and inserted into `admin_profiles` with the auth user id. RLS allows writes only when `auth.uid()` matches `admin_profiles.id`.

There is no role table in this version. A later `role` column can be added without renaming routes.

## Hero

Use the current approved files:

- `assets/images/hero/panorama.webp`
- `assets/images/hero/panorama-960.webp`

Do not generate a replacement illustration. The file is one flattened painting. Do not fake depth by translating that bitmap. Port the existing SVG clouds and the three-layer cream wave. Those are already separate from the painting. Pointer parallax on the flattened image is removed. `prefers-reduced-motion` disables cloud and wave motion. `color-scheme: light` on `html` stops browser darkening. No dark theme is designed.

Layered parallax waits until real aligned transparent layers are supplied. Do not cut the current painting apart by guesswork.

## Visual system

Tokens match `css/variables.css`: `#C63D2F`, `#E25E3E`, `#FF9B50`, `#FFBB5C`, cream `#FFF8EF`, paper `#FFF1E0`, ink `#351B17`. Plus Jakarta Sans. No blue or green as interface colors. Photos keep their real colors.

Recreate the look in Tailwind. Do not paste `css/sections.css` into the new app.

## Libraries (install in Phase 1, versions checked then)

Next.js, React, TypeScript strict, Tailwind CSS, Zod, React Hook Form, `@supabase/supabase-js`, `@supabase/ssr`. No GSAP, no AOS, no Lucide, no Express. Icons stay the inline SVG sprite from `index.html`.

## Documentation conflicts (resolved)

| Source | Conflict | Decision |
|---|---|---|
| `PRD.md` §2.2 | React app, then Next.js | Direct Next.js, as `README.md` §3.2 |
| `PRD.md` §2.1 | Lucide, AOS | Not used. Current site uses its own SVG sprite and Intersection Observer. |
| `PRD.md` §8 | `pages/kontak.html` | Page does not exist. Contact is the footer. |
| `README.md` §4.4 | Dark mode consistency | Means "do not let the browser invert colors", not a second theme. `color-scheme: light`. |
| `README.md` §11 | Extra profile and program tables | Omitted until an edit workflow is specified. |
| Earlier hero brief | New illustrated landscape | Superseded. This brief forbids a new illustration. |
| `css/jogja.css` | Unlinked | Do not port it. |
