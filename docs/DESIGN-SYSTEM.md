# Design System — Illustrated Community
Source of truth: `css/variables.css` and `css/layout.css` of the static site. All values here are [V] unless marked [R].

## Colour
| Token | Value | Use |
|---|---|---|
| red / red-dark | `#C63D2F` / `#A93023` | Primary, agenda band, buttons / hover |
| coral | `#E25E3E` | Secondary, numerals (large text only on white) |
| orange / yellow | `#FF9B50` / `#FFBB5C` | CTA band, focus ring / date ticket, ring, kickers on dark |
| white / cream / paper | `#FFFFFF` / `#FFF8EF` / `#FFF1E0` | Surfaces, alternated by section |
| sand / warm-grey / line | `#F7E9D7` / `#EAE4DD` / `#EBD4C0` | Placeholders / back wave / rules |
| ink / ink-soft / ink-muted | `#351B17` / `#5B3831` / `#76524A` | Text; ink also video and footer background |

No blue or green in interface elements. Artwork and photos keep real colours. [R] Never put white small text on orange or yellow.

## Typography (Plus Jakarta Sans, fallback `system-ui`)
| Token | Size | Weight / line-height / tracking |
|---|---|---|
| h1 | `clamp(2.1rem,4.4vw,3.4rem)` | 800 / 1.14 / -0.025em |
| h2 | `clamp(1.9rem,3.4vw,2.85rem)` | 800 / 1.14 / -0.03em |
| h3 | `clamp(1.12rem,1.45vw,1.28rem)` | 700 / 1.14 / -0.016em |
| big | `clamp(1.22rem,1.9vw,1.58rem)` | 700 / 1.4 / -0.018em |
| lead | `clamp(1rem,1.25vw,1.08rem)` | 500 / 1.65 |
| body | 1rem | 400 / 1.68 |
| mission / small / label | .97 / .9 / .8125rem | label floor 13px; kicker 800, uppercase, .1em, 1.25×2px lead rule |

Headings use `text-wrap: balance`. [R] Self-host with `next/font`.

## Layout
Container `76rem`; gutter `clamp(1rem,3vw,1.5rem)`; section `clamp(3.75rem,6.2vw,5.75rem)`; small `clamp(2.25rem,4.2vw,3.5rem)`; gaps `.75rem`, `1.15rem`, `clamp(1.75rem,3.6vw,3.25rem)`; nav `4.5rem`; topbar `2.25rem`.
Breakpoints: `max-width:1023px`, `640px`, `390px`; `min-width:1024px`.
Splits: standard `1.04fr .96fr`; section head `1.12fr .88fr`.

## Shape, depth, motion
Radii `.5rem`, `.85rem`, `1.25rem`, pill. Shadows: `0 4px 14px`, `0 10px 26px`, `0 18px 42px` of ink at 5%, 8%, 12%.
Easing `cubic-bezier(.22,1,.36,1)` (out), `(.4,0,.2,1)` (soft); durations .2, .3, .55s. `prefers-reduced-motion` disables motion. `color-scheme: light`.

## Components
- **Buttons:** pill, min 2.75rem (nav 2.4rem); variants red, light, ghost/outline; hover colour change and small lift.
- **Cards:** no single generic card. Bento tiles (red feature, orange, white, cream, yellow, outlined strip), ticket (date stub, dashed separator), news feature + rows, mosaic tile with gradient label.
- **Images:** feature news 16:10; row 5:4; video 16:9; hero `object-fit: cover`, focal point low (rows of people). Portrait is the transparent PNG/WebP, max 24rem.
- **Icons:** the inline SVG sprite in `index.html`; stroke style; no emoji; no icon library.
- **Backgrounds/transitions:** hero → three-layer organic wave; section surfaces alternate with 1px line.
- **States:** focus `3px solid orange`, offset 3px; [R] check its contrast on orange surfaces; nav underline on hover and active.
- **Animation:** waves and clouds in hero, scroll reveal, hover zoom. Subtle pointer parallax on fine pointers only, as in `js/hero.js`.

## Not yet verified
Exact grid spans, hover timings per component and dropdown dimensions: read `css/components.css`, `sections.css`, `hero.css` when porting. Do not guess.
