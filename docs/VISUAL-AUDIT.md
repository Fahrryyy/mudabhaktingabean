# Static vs Next visual audit

## Source of truth inspected

Original files inspected: `index.html`, `css/variables.css`, `css/reset.css`, `css/layout.css`, `css/components.css`, `css/sections.css`, `css/hero.css`, `css/responsive.css`, `js/navigation.js`, `js/hero.js`, and `js/animation.js`.

Next files inspected: `src/app/page.tsx`, `src/app/globals.css`, `src/components/layout/*`, `src/components/sections/HomeSections.tsx`, `src/data/*`, `src/lib/content.ts`, and `src/features/gallery/GalleryLightbox.tsx`.

## Differences found and corrections

| Area | Original | Previous Next version | Current correction |
|---|---|---|---|
| Topbar | Red `#C63D2F`, white location text, 2.25rem minimum | Paper background, warm dark text | Red background, white text, pill CMS label |
| Header | 4.5rem sticky header; desktop translucent; brand 2.5rem mark; underlines | Similar height but simplified spacing and no active underline | 4.5rem, original spacing scale, hover underline, mobile full-width menu |
| Hero | Image-only, desktop hero rises by `-var(--nav)`, 16/8.8 frame, 3 tiled SVG wave layers | Flat CSS rounded wave and no original tile paths | Original three organic SVG wave paths and desktop negative overlap restored |
| Welcome | White editorial two-column, portrait `max-width:24rem`, sign divider | Similar content but less exact spacing | Original spacing, portrait sizing, copy hierarchy, divider restored |
| Profile | Cream surface, values numbered with `decimal-leading-zero`, history rule | Values existed but history block missing | History block, numbered values, cream surface restored |
| Vision/mission | White bordered sheet, red 4px top rule, 2-column mission | Generic white sheet | Original rule, padding, mission columns and orange borders restored |
| Programs | 12-column bento: p0 span 5/two rows; p1 span 4; p2/p3 span 3; p4 span 4; p5 full strip | Cards mostly generic equal grid | Exact grid spans and tone assignments restored; mobile collapse follows original breakpoints |
| Agenda | Red band, ticket columns `10.5rem 1fr 14.5rem`, yellow date ticket | Simplified ticket | Original column proportions, date badge, dashed separator, image sizing restored |
| News | Featured article plus supporting side rows | Three equal cards | Featured + `.news-side` rows restored, original thumbnail ratio and typography restored |
| Video | Ink section with 16:9 video and warm border | Present but simplified | Original dark surface, ratio, border, heading hierarchy retained |
| Gallery | 12-column varied mosaic with lead, split, bottom strip and gradient labels | Equal-ish grid | Original spans, image ratios, gradient overlays, labels restored |
| CTA | Orange band with large yellow organic ring | Orange band without original ring | Decorative ring restored with original dimensions and position |
| Footer | Dark multi-column footer and copy row | Simplified footer | Four-column desktop layout, navigation/contact/location groups and copy row restored |
| Responsive | `1023px`, `640px`, `390px` rules; intentional bento/ticket/mosaic changes | `900px` custom breakpoint and simplified mobile | Main rules now use original `1023px`/`640px` behavior and mobile composition |

## Remaining limitation

No browser screenshot runner is installed in this environment. `lint`, strict TypeScript, and production build validate structure and CSS compilation. Source-level dimensions and responsive rules were compared directly; pixel screenshot comparison still needs browser review at the required viewport list.
