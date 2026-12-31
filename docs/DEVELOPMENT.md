# Development

## Current tree

The repository root is the live static site. Do not rename `index.html`, and do not install Next.js into the root `package.json`. That file has no build script and must keep working if someone opens the folder as a static site.

New application code goes in `web/`. Schema goes in `supabase/migrations/`.

## Conventions

- TypeScript strict. No `any` unless a comment says why.
- Server Components by default. `'use client'` only when the file needs state, effects, or browser events.
- Data access lives in `src/features/<domain>/`. Components receive typed props.
- Zod schemas in `src/lib/validations/` are the write boundary. Forms use React Hook Form plus that schema.
- Public approved prose that is not in the CMS lives in `src/lib/content/` and is imported, not retyped inside JSX.
- Slugs are lowercase ASCII, hyphenated, unique.
- Status values are only `draft` and `published`.
- Images: WebP, explicit width and height, `alt` from the existing caption. Lazy-load below the hero.
- Touch targets at least 44px. Focus ring uses the existing orange, visible on white and on red.
- `prefers-reduced-motion: reduce` turns off nonessential animation.
- `color-scheme: light` on the root. Do not add a dark theme.
- Do not add a dependency for a problem CSS or the platform already solves.
- Do not commit `.env.local`, service role keys, or database passwords. Document variable names only.

## Supabase integration status

Schema and SSR client files exist. Live queries, authentication, and Storage cannot be verified until a real Supabase project supplies environment values. The login page and dashboard show explicit configuration states instead of pretending to operate.

## Environment variable names

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
```

`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` may reach the browser. `SUPABASE_SERVICE_ROLE_KEY` may not. Phase 3 does not start until these exist in a local untracked env file. Do not fabricate values.

## Phase checks

| Phase | Done when |
|---|---|
| 0 | This docs set exists. Static site unchanged. |
| 1 | `web/` builds with `next build`. Tokens and empty routes exist. |
| 2 | Homepage matches the static site at 360, 768, 1024, 1440. Motion reduced when requested. |
| 3 | Migrations apply cleanly. Anon cannot write. Published rows are readable. |
| 4 | Logged-out request to `/admin/dashboard` redirects to login. Logout works. |
| 5 | Each CMS module creates, edits, drafts, publishes, and deletes with validation and error states. |
| 6 | A published news row appears on `/` and `/berita/[slug]` without a code edit. |
| 7 | Production build passes. Domain still on the old site until explicit approval. |

## Commands

Not available until Phase 1 creates `web/package.json`. Expected:

```text
cd web
npm run dev
npm run lint
npm run typecheck
npm run build
```

There is no test runner on the static site. Do not treat `npm test` at the repo root as meaningful.
