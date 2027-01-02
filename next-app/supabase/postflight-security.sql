SELECT
  'RLS_ASSERTION' AS section,
  t.table_name,
  c.relrowsecurity AS rls_enabled,
  COUNT(p.policyname) AS policy_count
FROM (VALUES ('admin_profiles'),('site_settings'),('programs'),('articles'),('events'),('galleries'),('gallery_images'),('featured_videos'),('messages')) AS t(table_name)
JOIN pg_class c ON c.relname = t.table_name
JOIN pg_namespace n ON n.oid = c.relnamespace AND n.nspname = 'public'
LEFT JOIN pg_policies p ON p.schemaname = 'public' AND p.tablename = t.table_name
GROUP BY t.table_name, c.relrowsecurity
ORDER BY t.table_name;

SELECT
  'EXPECTED_POLICY_ASSERTION' AS section,
  expected.tablename,
  expected.policyname,
  EXISTS (
    SELECT 1 FROM pg_policies p
    WHERE p.schemaname = 'public'
      AND p.tablename = expected.tablename
      AND p.policyname = expected.policyname
  ) AS exists
FROM (VALUES
  ('admin_profiles','admin_manage_profiles'),
  ('admin_profiles','staff_read_own_profile'),
  ('site_settings','admin_manage_settings'),
  ('site_settings','public_public_settings'),
  ('programs','staff_manage_programs'),
  ('programs','public_published_programs'),
  ('articles','staff_manage_articles'),
  ('articles','public_published_articles'),
  ('events','staff_manage_events'),
  ('events','public_published_events'),
  ('galleries','staff_manage_galleries'),
  ('galleries','public_published_galleries'),
  ('gallery_images','staff_manage_gallery_images'),
  ('gallery_images','public_published_gallery_images'),
  ('featured_videos','staff_manage_featured_videos'),
  ('featured_videos','public_published_featured_videos'),
  ('messages','admin_manage_messages'),
  ('messages','public_approved_messages'),
  ('messages','public_pending_messages_only')
) AS expected(tablename, policyname)
ORDER BY expected.tablename, expected.policyname;

SELECT
  'STORAGE_ASSERTION' AS section,
  EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'public-media' AND name = 'public-media' AND public = true) AS public_media_bucket_exists,
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'public_media_read') AS read_policy_exists,
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'public_media_gallery_upload') AS upload_policy_exists,
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'public_media_staff_update') AS update_policy_exists,
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'public_media_staff_delete') AS delete_policy_exists;
