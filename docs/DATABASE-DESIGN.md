# Database Design
**Status: proposal. No Supabase project exists; the migration has never been applied or tested.** Base: `supabase/migrations/202612300001_initial_schema.sql` [V].

## Tables
All ids `uuid default gen_random_uuid()` except where noted; timestamps `timestamptz not null default now()`; status enum `publish_status('draft','published')`.

| Table | Fields (type) | Keys, constraints, indexes |
|---|---|---|
|`admin_profiles`|id uuid, display_name text, email text, avatar_url text?, created_at, updated_at|PK = FK `auth.users(id)` cascade|
|`news`|id, title text, slug text, category text, excerpt text, content text, featured_image text?, status, published_at?, created_at, updated_at|slug unique; index (status, published_at desc)|
|`events`|id, title, slug, description, event_date?, event_end_date?, recurrence text?, location text?, cover_image?, status, created_at, updated_at|slug unique; date or recurrence required; index (status, event_date)|
|`gallery_albums`|id, title, slug, description?, cover_image?, status, created_at, updated_at|slug unique|
|`gallery_items`|id, album_id uuid, image_url text, caption text?, display_order int, created_at|FK album cascade; index (album_id, display_order)|
|`videos`|id, title, slug, description, video_url text, thumbnail_url?, status, created_at, updated_at|slug unique|
|`media_assets`|id, file_name, storage_path, public_url, mime_type, file_size int, created_at|storage_path unique; size > 0|
|`site_settings`|id, setting_key text, setting_value jsonb, updated_at|key unique|

Relationships: album 1–N items. Others are independent; media is referenced by path.

## Improvements before first apply [R]
1. `gallery_albums.year smallint`, `category text` (needed by archive filters), `display_order`.
2. `gallery_items.alt_text text not null`, `media_asset_id uuid references media_assets on delete restrict`.
3. Add `media_asset_id` FKs for news, events and video images so "in use" is enforced by the database.
4. `check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')`; published news requires `published_at`; end date ≥ start.
5. `updated_at` triggers. Restrict `setting_key` to: contact_whatsapp, contact_email, social_instagram, social_tiktok, maps_url, footer_summary.
6. `videos` is kept (absent from the brief's list but required for video management).

Vision, mission, programs and chairman text stay in code.

## Slugs
Lowercase ASCII, hyphenated, unique per table, generated from title, editable until first publish, then stable.

## Seed
Copy verbatim from `js/data.js` (5 news, 1 routine event) and `js/archive-data.js` (45 photos, 1 video). No invented rows.
