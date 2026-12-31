# QA and Testing
## Visual (release gate)
Serve static (`python3 -m http.server 8001`) and Next production (`npm run build && npm start -- -p 3001`). Same browser, widths **360, 375, 390, 430, 640, 768, 1024, 1280, 1366, 1440**, reduced motion, fonts loaded, after scrolling the page once. Capture full page and each section; view side by side and by pixel diff.

Discrepancy checklist per section: [ ] layout and order [ ] type size, weight, wrap [ ] image choice, crop, ratio [ ] colour [ ] spacing and height [ ] decoration and waves [ ] icons [ ] text complete and verbatim.
Log: ID, width, section, expected, actual, severity, status. Zero open P0/P1. A passing build is never evidence of fidelity.

## Functional
Every link and anchor from every route; dropdown; mobile menu (open, Escape, select); filters; lightbox buttons, arrows, Escape; video; external links; 404.

## Accessibility
Keyboard-only pass; visible focus; landmarks and headings; alt text; contrast; labelled forms with announced errors; reduced motion; 200% zoom.

## Technical
`npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`; crawl for 404 assets; no console or hydration errors; no horizontal overflow (`scrollWidth <= innerWidth`); Lighthouse mobile.

## Current baseline [V, 31 Dec]
| Item | Result |
|---|---|
|lint, tsc, build|Pass (after forced install)|
|Overflow|Next 1px at 768; others 0|
|Broken images / 404 assets|0|
|Visual|Fail (F-01 to F-04, F-08 to F-13)|

## Definition of done
Acceptance criteria met, gate passed, docs updated, changelog entry, evidence attached.
