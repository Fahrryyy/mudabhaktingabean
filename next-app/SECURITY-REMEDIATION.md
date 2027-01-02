# Security Remediation

## Manual execution order

1. Run `supabase/preflight-security.sql` and save output.
2. Confirm no unexpected Storage policies or bucket configuration.
3. Review `supabase/migrations/202603010001_phase2_backend_foundation.sql`.
4. Execute migration manually in Supabase SQL Editor inside one transaction where supported.
5. Run `supabase/postflight-security.sql`.
6. Test anonymous, inactive user, editor, and admin behavior against the live project.

## Safety

- No table, row, or Storage object deletion occurs.
- Existing public policy rows are replaced dynamically for the nine approved public tables. This is policy replacement only; review preflight output first.
- Existing media URL columns and Storage objects remain untouched.
- Existing gallery/video years remain nullable.
- `public-media` creation aborts when an incompatible bucket already exists.
- Storage uploads initially allow only JPEG, PNG, and WebP under `gallery/{year}/`.
- Direct Storage update/delete is admin-only. Editor replacement must use a future server workflow that checks database references before changing objects.
- Supabase Storage grant values were not invented; preflight reports them for manual review.

## Known manual checks

Static tests do not prove live RLS. Verify policy behavior, grants, bucket MIME enforcement, function ACLs, and direct Storage operations in Supabase after migration.
