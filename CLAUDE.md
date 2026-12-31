# Muda Bhakti Ngabean — Authoritative Development Instructions

## Repository boundary
- Root `index.html`, `css/`, `js/`, `pages/`, and `assets/` are approved static implementation and visual reference. Read-only: never edit, delete, move, or overwrite them.
- `web/` is future primary Next.js application. New frontend code belongs there.
- `docs/` is canonical project documentation. Keep references rooted at `docs/`.
- `supabase/migrations/` is reserved for approved future backend schema work.
- Keep static and Next.js implementations safely separated.

## Product rules
- Reconstruct approved static experience; do not redesign.
- Frontend-first. No Supabase, database, authentication, CMS, credentials, or deployment work until owner approves frontend.
- Never invent organizational facts, content, dates, captions, quotes, or features.
- Use only owner-supplied assets.
- Preserve warm community identity: `#C63D2F`, `#E25E3E`, `#FF9B50`, `#FFBB5C`, `#FFFFFF`; never introduce blue or green.
- Avoid generic landing-page patterns, excessive gradients, glassmorphism, unnecessary animation, and duplicated content.

## Engineering rules
- HTML5, CSS3, Vanilla JavaScript remain root static stack.
- Next.js, React, TypeScript remain `web/` stack.
- Keep modules, components, content, styles, and assets organized; avoid unnecessary dependencies.
- Organize copied assets only when every reference is updated and root references remain intact.
- Ensure responsive behavior, keyboard access, reduced-motion support, and browser compatibility.
- Add no comments unless explicitly requested.

## Workflow
1. Read `docs/MASTER-IMPLEMENTATION-PROMPT.md`, `docs/PROJECT-ANALYSIS.md`, applicable `docs/` specifications, and `web/AGENTS.md`.
2. Inspect Git status and both implementations before changing files.
3. Confirm F-01 through F-20 against current code.
4. Implement incrementally in `web/`, using root static source as baseline.
5. Run both sites, compare screenshots at required widths, test interactions and accessibility.
6. Run lint, typecheck, build, and relevant tests.
7. Update affected docs and `CHANGELOG.md` with exact evidence.
8. Never commit, push, deploy, delete, or overwrite valuable documents without explicit owner approval.

## Completion evidence
Report exact files changed, commands and validation results, screenshot paths, unresolved findings, and blockers. Do not claim completion without evidence.
