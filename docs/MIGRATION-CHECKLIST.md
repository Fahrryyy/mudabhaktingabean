# Migration checklist

Phase 0 record. The static site is the source. Nothing below is migrated yet.

## Keep running

- [x] Root `index.html`, `pages/galeri.html`, `css/`, `js/`, `assets/` left in place
- [ ] `web/` created without changing the Netlify publish root
- [ ] Production domain still serves the static site until Phase 7 sign-off

## Reuse as-is

- [ ] `assets/images/logo/logo.webp`
- [ ] `assets/images/logo/ketua-transparan.webp` (portrait). `ketua.png` and `ketua.webp` stay unused unless a transparent version is missing.
- [ ] `assets/images/hero/panorama.webp` and `panorama-960.webp`
- [ ] `assets/images/optimized/**` and `assets/images/thumbnails/**`
- [ ] `assets/videos/aftermovie-17-agustus-2026.mp4` (preload none, poster `agustus-01.webp`)
- [ ] SVG sprite in `index.html` (`i-sosial` through `i-chevron`)
- [ ] Copy in `index.html` plus `js/data.js` plus `js/archive-data.js`
- [ ] Brand tokens in `css/variables.css`

## Do not port

- [ ] `css/jogja.css` (not linked)
- [ ] Flattened-image pointer parallax in `js/hero.js`
- [ ] `assets/images/hero/kebersamaan.webp` until a page actually references it (homepage does not)
- [ ] Raw `assets/images/gallery/**` jpeg/jpg masters. Public pages already use WebP derivatives.
- [ ] Lucide, AOS, GSAP

## Behavior to recreate

- [ ] Section order: topbar, nav, hero, sambutan, profil, visi misi, program, agenda, berita, video, galeri, CTA, footer
- [ ] Image-only hero, no headline baked into or over the painting
- [ ] SVG clouds, speeds already in `css/hero.css`, plus the 3-path wave into white
- [ ] Reduced motion kills animation
- [ ] `color-scheme: light`
- [ ] Mobile menu, dropdown, Escape to close, skip link
- [ ] Homepage mosaic is six highlight photos. Full archive is the gallery route.
- [ ] Agenda shows one routine item plus the existing empty-state sentence
- [ ] Lightbox on gallery
- [ ] External links: Maps, WhatsApp, Instagram, TikTok, mailto

## Known gaps (do not invent)

- [ ] WhatsApp `0882008012345` is on the site but `README.md` says it still needs pengurus confirmation
- [ ] No Supabase project URL, anon key, or admin email in the repo
- [ ] No layered hero files. Clouds stay SVG overlays.
- [ ] `CHANGELOG.md` was empty before Phase 0
- [ ] `docs/PRD-PHASE-2.md` is empty. `docs/ARCHITECTURE.md` replaces it.
- [ ] Instagram and TikTok URLs in HTML include tracking query params. Store the clean profile URLs.
- [ ] Open Graph image is a relative path. Next.js metadata must use an absolute URL.

## Content counts to verify at seed time

- News blurbs: 5 (`js/data.js`)
- Routine events: 1
- Archive photos: 45, years 2024–2026 (`js/archive-data.js`)
- Videos: 1 local aftermovie
- Program cards: 6, static copy
