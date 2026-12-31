# Changelog

## 2026-12-30

- Phase 0. Added architecture, database design, migration checklist, development rules, deployment limits, and roadmap under `docs/`.
- Phase 1 started. Created isolated `web/` Next.js App Router scaffold, strict TypeScript config, Tailwind entrypoint, brand tokens, metadata, and first responsive public shell.
- Copied approved `logo.webp`, `panorama.webp`, and `panorama-960.webp` into `web/public/images/`.
- Static root remains unchanged.
- Added public routes `/berita`, `/agenda`, `/galeri`, and slug detail routes with approved local content and assets.
- Preserved existing backend scaffolding for later owner-approved work; no new backend implementation in this frontend pass.
- Validation passes: `npm run lint`, `npx tsc --noEmit`, `npm run build`. Live Supabase CRUD remains blocked until project credentials are supplied.
- Resolved Phase 1 dependency validation: pinned ESLint to supported major 9, added `@babel/core` required by the Next ESLint plugin, and added the exact Next 16.5.3 Windows SWC package. Install, lint, typecheck, and production build pass.
- Fixed missing public image assets by copying approved 2026 optimized WebP and thumbnail derivatives into `web/public/images/`.
- Added CMS module routes for news, agenda, gallery, video, media, and settings with validation-oriented forms and explicit unconfigured states.
- Added `web/.env.example`; backend setup remains deferred under frontend-first project rules.
- Frontend-first refinement: split homepage into reusable layout and section components, added typed local site/program data, improved static-site composition, responsive bento/ticket/mosaic layouts, keyboard-accessible mobile menu, and Escape-enabled gallery lightbox.
- Added `docs/DESIGN-SYSTEM.md`, `docs/COMPONENT-ARCHITECTURE.md`, and `docs/FRONTEND-GUIDELINES.md`.
- Copied missing approved chairman portrait into `web/public/images/logo/`; all referenced local frontend assets now resolve.
- Restored original static visual composition in Next: red topbar, exact hero wave paths, desktop hero overlap, editorial welcome/profile, 12-column programs bento, ticket agenda, featured-news side rows, dark video, varied gallery mosaic, CTA ring, and original responsive breakpoints.
- Added source comparison report at `docs/VISUAL-AUDIT.md`.

## 2026-12-31

- Replaced root `CLAUDE.md` with authoritative static-reference and Next.js development rules.
- Corrected master prompt references to canonical `docs/` specification paths.
- Reconciled Next.js foundation styling, content, and dependency configuration; root static implementation remains unchanged.
- Validation: `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass in `web/`.
