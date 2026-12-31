create extension if not exists pgcrypto;

do $$ begin
  create type public.publish_status as enum ('draft', 'published');
exception when duplicate_object then null; end $$;

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  email text not null,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
  category text not null default 'Berita', excerpt text not null, content text not null,
  featured_image text, status public.publish_status not null default 'draft', published_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists news_published_idx on public.news(status, published_at desc);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
  description text not null, event_date timestamptz, event_end_date timestamptz,
  recurrence text, location text, cover_image text, status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  constraint events_schedule_check check (event_date is not null or recurrence is not null)
);
create index if not exists events_published_idx on public.events(status, event_date);

create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
  description text, cover_image text, status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(), album_id uuid not null references public.gallery_albums(id) on delete cascade,
  image_url text not null, caption text, display_order integer not null default 0, created_at timestamptz not null default now()
);
create index if not exists gallery_items_order_idx on public.gallery_items(album_id, display_order);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
  description text not null, video_url text not null, thumbnail_url text,
  status public.publish_status not null default 'draft', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(), file_name text not null, storage_path text not null unique,
  public_url text not null, mime_type text not null, file_size integer not null check (file_size > 0), created_at timestamptz not null default now()
);
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(), setting_key text not null unique, setting_value jsonb not null, updated_at timestamptz not null default now()
);

alter table public.admin_profiles enable row level security;
alter table public.news enable row level security;
alter table public.events enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_items enable row level security;
alter table public.videos enable row level security;
alter table public.media_assets enable row level security;
alter table public.site_settings enable row level security;

create or replace function public.is_admin() returns boolean language sql security definer set search_path = public as $$
  select exists (select 1 from public.admin_profiles where id = auth.uid());
$$;

create policy "published news readable" on public.news for select using (status = 'published' or public.is_admin());
create policy "published events readable" on public.events for select using (status = 'published' or public.is_admin());
create policy "published albums readable" on public.gallery_albums for select using (status = 'published' or public.is_admin());
create policy "published gallery items readable" on public.gallery_items for select using (exists (select 1 from public.gallery_albums a where a.id = album_id and (a.status = 'published' or public.is_admin())));
create policy "published videos readable" on public.videos for select using (status = 'published' or public.is_admin());
create policy "public settings readable" on public.site_settings for select using (true);
create policy "admin profiles self readable" on public.admin_profiles for select using (id = auth.uid());

create policy "admin news manage" on public.news for all using (public.is_admin()) with check (public.is_admin());
create policy "admin events manage" on public.events for all using (public.is_admin()) with check (public.is_admin());
create policy "admin albums manage" on public.gallery_albums for all using (public.is_admin()) with check (public.is_admin());
create policy "admin gallery items manage" on public.gallery_items for all using (public.is_admin()) with check (public.is_admin());
create policy "admin videos manage" on public.videos for all using (public.is_admin()) with check (public.is_admin());
create policy "admin media manage" on public.media_assets for all using (public.is_admin()) with check (public.is_admin());
create policy "admin settings manage" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy "public media read" on storage.objects for select using (bucket_id = 'media');
create policy "admin media upload" on storage.objects for insert with check (bucket_id = 'media' and public.is_admin());
create policy "admin media update" on storage.objects for update using (bucket_id = 'media' and public.is_admin());
create policy "admin media delete" on storage.objects for delete using (bucket_id = 'media' and public.is_admin());
