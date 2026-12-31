# Supabase setup

Supabase is intentionally not connected in this repository yet. No credentials or project access were available.

## Create project

1. Create a Supabase project from the Supabase dashboard.
2. Copy Project URL and anon public key into `web/.env.local` using `web/.env.example`.
3. Keep service role key server-only. Never prefix it with `NEXT_PUBLIC_` and never import it into client components.

```text
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

## Apply schema

Run migration `supabase/migrations/202612300001_initial_schema.sql` in Supabase SQL Editor, or use Supabase CLI migration deployment. Migration creates all required tables, `videos` for the video CMS, the public `media` bucket, RLS, and Storage policies.

Do not create a second schema manually. Migration is source of truth.

## Provision one administrator

1. In Supabase Authentication, create one user with email/password.
2. Copy that user's UUID.
3. Insert one matching row into `public.admin_profiles`:

```sql
insert into public.admin_profiles (id, display_name, email)
values ('AUTH_USER_UUID', 'Admin Muda Bhakti Ngabean', 'ADMIN_EMAIL');
```

Replace placeholders. Do not put the password in SQL or git. No public signup exists.

## Run locally

```text
cd web
copy .env.example .env.local
npm run dev
```

Open `/admin/login`. Without valid variables the page deliberately shows an unconfigured state. With variables and the profile row, login uses Supabase SSR cookies and `/admin/dashboard` is protected by `src/proxy.ts` plus server queries.

## Verify

- Anonymous visitor can read published rows only.
- Anonymous visitor cannot insert, update, or delete.
- Admin profile can manage CMS tables and Storage objects.
- Draft rows do not appear on public pages.
- Upload only approved image types and sizes from the future CMS upload handler.
- Delete media only after checking references.

Runtime Supabase CRUD, auth, uploads, and RLS are not verified until a real project is configured.
