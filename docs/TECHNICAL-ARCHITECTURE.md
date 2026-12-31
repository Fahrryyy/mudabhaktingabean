# Technical Architecture
## Stack
Installed [V]: Next 16.5.3 (App Router, `cacheComponents`), React 19.3.1, TypeScript, Tailwind 4.3.3, `@supabase/ssr`, `@supabase/supabase-js`, Zod, React Hook Form. Add nothing else without a written reason; Playwright (dev only) is justified for visual tests. `web/AGENTS.md`: read `node_modules/next/dist/docs/` before using framework APIs.

## System
Browser → Next.js (only application server) → Supabase Postgres, Auth, Storage (RLS on). The static site stays deployed until cutover.

## Styling decision [R]
Port static CSS faithfully: tokens in `styles/tokens.css`, base type in `styles/base.css`, one CSS Module per section copied from the matching static rules, unminified. Tailwind for admin and small utilities. Account for preflight (it caused F-01). This replaces the earlier "rewrite in Tailwind" rule.

## Folders (`web/src`)
| Path | Responsibility |
|---|---|
|`app/(public)/`|Public routes and shared shell|
|`app/(admin)/admin/`|Login and dashboard|
|`components/layout, sections, ui, admin`|Presentation|
|`features/{news,events,gallery,video,settings}/`|Queries, actions, schemas, types|
|`content/`|Fixed official copy|
|`lib/supabase, lib/auth`|Clients, `requireAdmin()`|
|`styles/`|Tokens, base|

## Database independence
Components receive typed props. Pages call `getPublishedNews()` and similar. Each has a local adapter (current data) now and a Supabase adapter later, with identical types. Switching is a one-file change per feature.

## Flows
- **Read:** Server Component → feature query → cached result → props.
- **Auth:** login Server Action → Supabase sign-in → cookie → `proxy.ts` refreshes and redirects → every page and action calls `requireAdmin()` → RLS.
- **Publish:** form → Zod on client (help) and server (authority) → insert/update → invalidate tag → public page fresh.
- **Upload:** validate type and size → [R] signed upload direct to Storage → insert `media_assets` → on row failure remove object.
- **Errors:** actions return `{ok, fieldErrors, message}`; never leak database text; `error.tsx`, `not-found.tsx`, `loading.tsx` per group; log on server.

## Rendering and caching
Public: prerender with `use cache`, tagged per feature; mutations invalidate tags. Admin: always dynamic. Verify exact API names in the bundled Next docs. Images through `next/image` with real dimensions and `sizes` (current code declares wrong intrinsic sizes for several). `output` and host: [Q4].
