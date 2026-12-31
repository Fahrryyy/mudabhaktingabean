# Security Architecture (design, not implemented)
## Layers
1. `proxy.ts`: refresh session, redirect. **Must fail closed** when unconfigured (F-05). Convenience only.
2. `requireAdmin()` in every dashboard page, action and route handler: valid user **and** a row in `admin_profiles`.
3. RLS: final authority.

## RLS
Enabled on all tables. Public `select` only for published rows (items via published album); settings public; `media_assets` and `admin_profiles` not public. Writes require `is_admin()`. Keep `is_admin()` `security definer` with fixed `search_path`; [R] review its execute grants.

## Storage
[R] Bucket `media` (public read, published assets): `news/`, `events/`, `gallery/`, `site/`. Draft images are reachable by URL in a public bucket; if that matters, add private `drafts` and copy on publish. Set bucket `file_size_limit` 5 MB and allowed MIME `image/jpeg,image/png,image/webp` (no SVG). Random file names. Strip EXIF/GPS before publishing.

## Account provisioning
Disable public sign-ups → create the one user in the Supabase dashboard → insert its UUID into `admin_profiles` by SQL → strong unique password; enable MFA if adopted.

## App
Only URL and anon key reach the browser; service-role key never in client code or Git. Server-side Zod. Rate-limit login (verify Supabase limits). Generic auth errors. No `dangerouslySetInnerHTML` for CMS text; store plain text or sanitised Markdown. Security headers (CSP, frame-ancestors, referrer). Backups before schema changes.

## Privacy
Consent for identifiable people, extra care for minors; provide a takedown path; never publish addresses or ID numbers.

## Tests required (when a project exists)
Anonymous cannot read drafts or write anything; a non-admin authenticated user cannot write or open the dashboard; oversized and wrong-type uploads rejected.
