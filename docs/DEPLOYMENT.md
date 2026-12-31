# Deployment

## Now

The public site is the static root, hosted on Netlify, domain `https://mudabhaktingabean.fahryakbar.my.id/` (`README.md`).

Do not change that site, its DNS, or its Netlify publish directory in Phases 0–6.

## Later

Next.js with server features should deploy from the `web/` directory. Vercel is the default target because App Router server components and Supabase SSR are supported there without a custom Node server. Netlify remains the host of the static rollback until cutover day.

Cutover is a separate approved change:

1. Production env vars set in the host, not in git.
2. Migrations applied to the production Supabase project.
3. Storage policies checked with an anon request and an admin session.
4. `next build` succeeds.
5. Preview URL reviewed on the viewport list in the master brief.
6. DNS switches only after that review.
7. Rollback is "point DNS or Netlify back at the static root", which is why the root files stay.

## Secrets

Never put the service role key, database password, or admin password in `docs/`, `README.md`, or client code. Admin user creation happens in the Supabase dashboard, not in `seed.sql`.
