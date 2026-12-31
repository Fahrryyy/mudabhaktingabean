# Design system

## Tokens

- Primary red: `#C63D2F`; dark red: `#A93023`.
- Secondary coral: `#E25E3E`.
- Orange: `#FF9B50`; yellow: `#FFBB5C`.
- Surfaces: cream `#FFF8EF`, paper `#FFF1E0`, white, warm line `#EBD4C0`.
- Ink: `#351B17`; soft ink `#5B3831`; muted ink `#76524A`.
- Font: Plus Jakarta Sans, system fallback.
- Radius: pill for actions, `0.85rem` for compact UI, `1.25rem` for editorial panels.
- Touch target: minimum 44px for controls and important links.

## Layout

- Content container: max-width 76rem, 1rem mobile gutter, 1.5rem from tablet upward.
- Section rhythm: 3.5rem mobile, fluid to 5.75rem desktop.
- Main desktop grids use intentional asymmetry. Mobile compositions switch to one column where content measure would become cramped.
- Light theme is intentional. `color-scheme: light` prevents browser darkening.

## Typography

Headings use heavy weight and tight tracking. Body copy uses 1.68 line-height. Labels use uppercase, 13px minimum, and red or yellow contrast depending on surface. No text is embedded in illustration assets.

## Motion

Cloud drift and gallery hover are nonessential. `prefers-reduced-motion` stops them. No scroll-jacking or cursor-following interaction.
