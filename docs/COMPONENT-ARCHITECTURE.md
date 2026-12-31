# Component architecture

## Public layout

- `components/layout/Navbar.tsx`: topbar, responsive navigation, menu state, Escape-compatible browser focus behavior, and route links.
- `components/layout/Footer.tsx`: approved organization identity, navigation, contact links, and map action.
- `components/sections/HomeSections.tsx`: section-level composition. Each exported section has one visual responsibility and consumes typed local data.
- `features/gallery/GalleryLightbox.tsx`: client-only photo selection, dialog presentation, click-away close, and Escape close.

## Data

- `data/site.ts`: navigation and approved organization settings.
- `data/programs.ts`: approved programs and mission wording.
- `lib/content.ts`: typed local news, agenda, and gallery content. This is temporary frontend content, not live CMS data.

When Supabase is introduced, replace data access in route/page composition with feature queries. Keep section component props stable so visual components do not need rewriting.

## App routes

Public routes remain at the current paths for compatibility: `/`, `/berita`, `/berita/[slug]`, `/agenda`, `/agenda/[slug]`, `/galeri`, and `/galeri/[slug]`. Admin and Supabase preparation stay isolated and are not part of this frontend pass.

## Component rules

- Server Components by default.
- Client Components only for browser interaction (`Navbar`, `GalleryLightbox`).
- `next/image` for local images with dimensions or `fill` with a positioned parent.
- Data does not live inside reusable presentation components.
- Interactive controls have labels, keyboard focus, and a meaningful action.
