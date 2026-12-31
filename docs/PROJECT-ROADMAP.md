# Project roadmap

The static site (Tahap 1) is live. This roadmap is the platform build. Member systems, E-KTA, finance, UMKM, attendance, forums, and public registration stay out.

| Phase | Scope | Status |
|---|---|---|
| 0 | Inspect site, lock architecture, write this docs set | Done |
| 1 | `web/` Next.js, TypeScript, Tailwind, tokens, empty routes, layouts | Next |
| 2 | Public pages from existing copy and assets, hero clouds and wave, responsive pass | Blocked on 1 |
| 3 | Supabase migrations, RLS, storage, seed from `js/data.js` and `js/archive-data.js` | Blocked on env vars |
| 4 | Single-admin login, server session, logout | Blocked on 3 |
| 5 | CMS: overview, news, events, gallery, video, media, settings | Blocked on 4 |
| 6 | Public pages read published rows, revalidate on publish | Blocked on 5 |
| 7 | Production build, preview, rollback note. No DNS change without approval | Blocked on 6 |

## Phase 1 plan (not started)

1. Scaffold `web/` with the App Router, strict TypeScript, Tailwind.
2. Confirm current stable versions of Next, React, Tailwind, Zod, React Hook Form, and `@supabase/ssr` before install.
3. Add brand tokens and Plus Jakarta Sans.
4. Add route files only, no CMS logic.
5. Add `.gitignore` entries for `web/.env.local` and `web/.next`.
6. Run lint, typecheck, and build.

Root `index.html` is not edited in Phase 1.
