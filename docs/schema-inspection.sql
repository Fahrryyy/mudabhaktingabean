SELECT
  'TABLES' AS section,
  c.table_name,
  c.ordinal_position,
  c.column_name,
  c.data_type,
  c.udt_schema,
  c.udt_name,
  c.is_nullable,
  c.column_default,
  c.character_maximum_length,
  c.numeric_precision,
  c.numeric_scale
FROM information_schema.columns AS c
WHERE c.table_schema = 'public'
  AND c.table_name IN (
    'admin_profiles',
    'site_settings',
    'programs',
    'articles',
    'events',
    'galleries',
    'gallery_images',
    'featured_videos',
    'messages'
  )
ORDER BY c.table_name, c.ordinal_position;

SELECT
  'CONSTRAINTS' AS section,
  tc.table_name,
  tc.constraint_name,
  tc.constraint_type,
  kcu.column_name,
  ccu.table_schema AS referenced_schema,
  ccu.table_name AS referenced_table,
  ccu.column_name AS referenced_column,
  pg_get_constraintdef(cls.oid) AS constraint_definition
FROM information_schema.table_constraints AS tc
LEFT JOIN information_schema.key_column_usage AS kcu
  ON kcu.constraint_schema = tc.constraint_schema
  AND kcu.constraint_name = tc.constraint_name
  AND kcu.table_schema = tc.table_schema
  AND kcu.table_name = tc.table_name
LEFT JOIN information_schema.constraint_column_usage AS ccu
  ON ccu.constraint_schema = tc.constraint_schema
  AND ccu.constraint_name = tc.constraint_name
LEFT JOIN pg_namespace AS nsp
  ON nsp.nspname = tc.constraint_schema
LEFT JOIN pg_class AS cls
  ON cls.relname = tc.table_name
  AND cls.relnamespace = nsp.oid
WHERE tc.table_schema = 'public'
  AND tc.table_name IN (
    'admin_profiles',
    'site_settings',
    'programs',
    'articles',
    'events',
    'galleries',
    'gallery_images',
    'featured_videos',
    'messages'
  )
ORDER BY tc.table_name, tc.constraint_type, tc.constraint_name, kcu.ordinal_position;

SELECT
  'INDEXES' AS section,
  schemaname,
  tablename,
  indexname,
  indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename IN (
    'admin_profiles',
    'site_settings',
    'programs',
    'articles',
    'events',
    'galleries',
    'gallery_images',
    'featured_videos',
    'messages'
  )
ORDER BY tablename, indexname;

SELECT
  'TRIGGERS' AS section,
  trigger_schema,
  event_object_table AS table_name,
  trigger_name,
  event_manipulation,
  action_timing,
  action_orientation,
  action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public'
  AND event_object_table IN (
    'admin_profiles',
    'site_settings',
    'programs',
    'articles',
    'events',
    'galleries',
    'gallery_images',
    'featured_videos',
    'messages'
  )
ORDER BY event_object_table, trigger_name, event_manipulation;

SELECT
  'RLS_STATUS' AS section,
  n.nspname AS schema_name,
  c.relname AS table_name,
  c.relrowsecurity AS rls_enabled,
  c.relforcerowsecurity AS rls_forced
FROM pg_class AS c
JOIN pg_namespace AS n
  ON n.oid = c.relnamespace
WHERE n.nspname = 'public'
  AND c.relname IN (
    'admin_profiles',
    'site_settings',
    'programs',
    'articles',
    'events',
    'galleries',
    'gallery_images',
    'featured_videos',
    'messages'
  )
ORDER BY c.relname;

SELECT
  'RLS_POLICIES' AS section,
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
  AND tablename IN (
    'admin_profiles',
    'site_settings',
    'programs',
    'articles',
    'events',
    'galleries',
    'gallery_images',
    'featured_videos',
    'messages'
  )
ORDER BY tablename, policyname;

SELECT
  'TABLE_GRANTS' AS section,
  table_schema,
  table_name,
  grantee,
  privilege_type,
  is_grantable
FROM information_schema.table_privileges
WHERE table_schema = 'public'
  AND table_name IN (
    'admin_profiles',
    'site_settings',
    'programs',
    'articles',
    'events',
    'galleries',
    'gallery_images',
    'featured_videos',
    'messages'
  )
ORDER BY table_name, grantee, privilege_type;

SELECT
  'COLUMN_GRANTS' AS section,
  table_schema,
  table_name,
  column_name,
  grantee,
  privilege_type,
  is_grantable
FROM information_schema.column_privileges
WHERE table_schema = 'public'
  AND table_name IN (
    'admin_profiles',
    'site_settings',
    'programs',
    'articles',
    'events',
    'galleries',
    'gallery_images',
    'featured_videos',
    'messages'
  )
ORDER BY table_name, column_name, grantee, privilege_type;

SELECT
  'STORAGE_BUCKETS' AS section,
  id,
  name,
  owner,
  created_at,
  updated_at,
  public,
  file_size_limit,
  allowed_mime_types
FROM storage.buckets
WHERE name = 'public-media'
ORDER BY name;

SELECT
  'STORAGE_RLS_STATUS' AS section,
  n.nspname AS schema_name,
  c.relname AS table_name,
  c.relrowsecurity AS rls_enabled,
  c.relforcerowsecurity AS rls_forced
FROM pg_class AS c
JOIN pg_namespace AS n
  ON n.oid = c.relnamespace
WHERE n.nspname = 'storage'
  AND c.relname IN ('objects', 'buckets')
ORDER BY c.relname;

SELECT
  'STORAGE_RLS_POLICIES' AS section,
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
  AND tablename IN ('objects', 'buckets')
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
  AND table_name IN ('objects', 'buckets')
ORDER BY table_name, grantee, privilege_type;
