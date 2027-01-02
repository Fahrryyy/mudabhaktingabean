# Next.js Application Guidelines

## Scope
- `PRD-2.md` is primary Phase 2 reference.
- Keep legacy static website at repository root unchanged.
- Do not implement Phase 3 organization management features.

## Stack
- Next.js App Router, React, TypeScript, Tailwind CSS, Lucide React, Framer Motion, and Supabase.
- Use strict TypeScript and reusable components.
- Keep server and client responsibilities separate.

## Design
- Preserve Muda Bhakti Ngabean brand palette: `#FFBB5C`, `#FF9B50`, `#E25E3E`, `#C63D2F`, and `#FFFFFF`.
- Never use blue or green as brand colors.
- Avoid generic landing pages, repetitive card grids, excessive gradients, glassmorphism, and decorative animation.
- Use authentic project content and imagery only.

## Security
- Store configuration in environment variables.
- Never expose Supabase service-role keys.
- Use server-side validation, protected routes, and Row Level Security when database work begins.

## Quality
- Build responsive-first interfaces.
- Provide keyboard navigation, labels, focus states, alt text, and reduced-motion support.
- Prefer Server Components and optimized images where suitable.
- Run lint, typecheck, and production build before declaring completion.
