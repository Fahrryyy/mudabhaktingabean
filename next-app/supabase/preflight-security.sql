SELECT
  'PUBLIC_RLS_POLICIES' AS section,
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN ('admin_profiles','site_settings','programs','articles','events','galleries','gallery_images','featured_videos','messages')
ORDER BY tablename, policyname;

SELECT
  'PUBLIC_RLS_STATUS' AS section,
  n.nspname AS schema_name,
  c.relname AS table_name,
  c.relrowsecurity AS rls_enabled,
  c.relforcerowsecurity AS rls_forced
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public'
  AND c.relname IN ('admin_profiles','site_settings','programs','articles','events','galleries','gallery_images','featured_videos','messages')
ORDER BY c.relname;

SELECT
  'PUBLIC_TABLE_GRANTS' AS section,
  table_schema,
  table_name,
  grantee,
  privilege_type,
  is_grantable
FROM information_schema.table_privileges
WHERE table_schema = 'public'
  AND table_name IN ('admin_profiles','site_settings','programs','articles','events','galleries','gallery_images','featured_videos','messages')
  AND grantee IN ('anon','authenticated','service_role')
ORDER BY table_name, grantee, privilege_type;

SELECT
  'PUBLIC_COLUMN_GRANTS' AS section,
  table_schema,
  table_name,
  column_name,
  grantee,
  privilege_type,
  is_grantable
FROM information_schema.column_privileges
WHERE table_schema = 'public'
  AND table_name IN ('admin_profiles','site_settings','programs','articles','events','galleries','gallery_images','featured_videos','messages')
  AND grantee IN ('anon','authenticated','service_role')
ORDER BY table_name, column_name, grantee, privilege_type;

SELECT
  'FUNCTION_SECURITY' AS section,
  n.nspname AS schema_name,
  p.proname,
  pg_get_function_identity_arguments(p.oid) AS arguments,
  p.prosecdef AS security_definer,
  p.proconfig,
  pg_get_userbyid(p.proowner) AS owner,
  has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_execute,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') AS authenticated_execute
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname = 'public'
  AND p.proname IN ('is_admin','is_active_staff','is_editor_or_admin','set_updated_at')
ORDER BY p.proname;

SELECT
  'STORAGE_BUCKETS' AS section,
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
FROM storage.buckets
WHERE id = 'public-media' OR name = 'public-media';

SELECT
  'STORAGE_POLICIES' AS section,
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE schemaname = 'storage'
  AND tablename IN ('objects','buckets')
ORDER BY tablename, policyname;

SELECT
  'STORAGE_GRANTS' AS section,
  table_schema,
  table_name,
  grantee,
  privilege_type,
  is_grantable
FROM information_schema.table_privileges
WHERE table_schema = 'storage'
  AND table_name IN ('objects','buckets')
  AND grantee IN ('anon','authenticated','service_role')
ORDER BY table_name, grantee, privilege_type;

SELECT
  'TRIGGERS' AS section,
  trigger_schema,
  event_object_table,
  trigger_name,
  action_timing,
  event_manipulation,
  action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public'
  AND event_object_table IN ('messages','gallery_images')
ORDER BY event_object_table, trigger_name;
