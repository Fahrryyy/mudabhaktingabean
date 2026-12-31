# Frontend guidelines

- Use the original static site as visual baseline. Preserve its editorial sequence: welcome, profile/values, vision mission sheet, bento programs, ticket agenda, news split, video, mosaic gallery, CTA, footer.
- Do not replace authentic photos with generated or stock images.
- Keep approved wording in `src/data` or `src/lib/content`; do not invent achievements, dates, history, or member data.
- Test at 360, 375, 390, 430, 640, 768, 1024, 1280, 1366, and 1440px.
- Check for horizontal overflow, crop errors, touch targets, focus visibility, readable line length, and mobile menu behavior.
- Use `Link` for internal routes and normal anchors for external URLs.
- Use `aria-label` for icon-only controls. Gallery dialog closes with Escape and click-away.
- Provide empty, not-found, and unconfigured states. Never show fake counts or claim database success without credentials.
- Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before reporting frontend completion.
- Backend preparation exists but is out of scope for current frontend refinement.
