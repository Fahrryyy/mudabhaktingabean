# Database

Status: design only. No migration has been applied. Do not create tables in the Supabase dashboard by hand. When Phase 3 starts, these definitions go into `supabase/migrations/` first.

## Tables

### admin_profiles

| Column | Type | Notes |
|---|---|---|
| id | uuid pk | same value as `auth.users.id` |
| display_name | text not null | |
| email | text not null | |
| avatar_url | text | nullable |
| created_at | timestamptz | default `now()` |
| updated_at | timestamptz | default `now()` |

### news

| Column | Type | Notes |
|---|---|---|
| id | uuid pk | `gen_random_uuid()` |
| title | text not null | |
| slug | text not null unique | |
| excerpt | text not null | |
| content | text not null | |
| featured_image | text | storage path or site-relative path |
| status | text not null | `draft` or `published`, check constraint |
| published_at | timestamptz | null while draft |
| created_at | timestamptz | |
| updated_at | timestamptz | |

Index: `(status, published_at desc)`.

### events

The only confirmed agenda item is monthly, with no clock time and no specific street address (`js/data.js`, `README.md` §6.5). Do not invent either.

| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| title | text not null | |
| slug | text not null unique | |
| description | text not null | |
| event_date | timestamptz | nullable |
| event_end_date | timestamptz | nullable |
| recurrence | text | nullable. Example value already approved: `Setiap pekan kedua tiap bulan` |
| location | text | nullable until a real place is supplied |
| cover_image | text | nullable |
| status | text not null | `draft` or `published` |
| created_at | timestamptz | |
| updated_at | timestamptz | |

Check: `event_date is not null or recurrence is not null`.

### gallery_albums

| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| title | text not null | |
| slug | text not null unique | |
| description | text | |
| cover_image | text | |
| status | text not null | `draft` or `published` |
| created_at | timestamptz | |
| updated_at | timestamptz | |

Seed albums from real `archive-data.js` groups only, one album per year plus category that already has photos (`hut-ri`, `ramadan`, `kerjabakti`, `piknik`, `takbiran`, `serbaserbi`, and the 2024 / 2025 sets). Titles and captions are copied. Do not write new captions.

### gallery_items

| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| album_id | uuid not null | fk `gallery_albums.id` on delete cascade |
| image_url | text not null | |
| caption | text | |
| display_order | int not null | |
| created_at | timestamptz | |

Index: `(album_id, display_order)`.

### videos

Not in the first table list of the brief, but video management cannot be stored honestly without a row.

| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| title | text not null | |
| slug | text not null unique | |
| description | text not null | |
| video_url | text not null | page URL or same-site file path |
| thumbnail_url | text | |
| status | text not null | `draft` or `published` |
| created_at | timestamptz | |
| updated_at | timestamptz | |

The existing aftermovie stays `public/videos/aftermovie-17-agustus-2026.mp4`. New entries should be YouTube, TikTok, or similar URLs. Do not upload new video binaries to Storage.

### media_assets

| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| file_name | text not null | |
| storage_path | text not null unique | |
| public_url | text not null | |
| mime_type | text not null | |
| file_size | int not null | |
| created_at | timestamptz | |

### site_settings

| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| setting_key | text not null unique | |
| setting_value | jsonb not null | |
| updated_at | timestamptz | |

Allowed keys for this version: `contact_whatsapp`, `contact_email`, `social_instagram`, `social_tiktok`, `maps_url`, `footer_summary`. Vision and mission are not keys.

## Row Level Security

Enable RLS on every table above.

- `anon` and `authenticated`: `select` where `status = 'published'` on news, events, gallery_albums, videos.
- `gallery_items`: `select` only when the parent album is published.
- `site_settings`: `select` for everyone. Keys above contain public contact data only.
- `media_assets` and `admin_profiles`: no public select.
- Insert, update, delete: `authenticated` and `auth.uid()` exists in `admin_profiles`.

Storage bucket `media`, folders `news/`, `events/`, `gallery/`, `site/`.

- Public read for objects in that bucket.
- Write and delete only for the admin user.
- Reject non-image MIME types and files over 5 MB in the app before upload. WebP preferred.
- Deleting a `media_assets` row is refused when `storage_path` is still referenced by published news, events, albums, items, or videos.

## Seed rules

Copy text from `js/data.js` and `js/archive-data.js` verbatim. Image paths point at files copied into `web/public/`. No extra news, no extra events, no member names, no statistics.
