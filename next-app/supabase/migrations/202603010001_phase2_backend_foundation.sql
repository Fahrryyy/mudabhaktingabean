CREATE OR REPLACE FUNCTION public.is_active_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE id = (SELECT auth.uid())
      AND is_active = true
      AND role IN ('admin', 'editor')
  );
$$;

CREATE OR REPLACE FUNCTION public.is_editor_or_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$ SELECT public.is_active_staff(); $$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE id = (SELECT auth.uid())
      AND is_active = true
      AND role = 'admin'
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_active_staff() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_editor_or_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_active_staff() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_editor_or_admin() TO authenticated, service_role;

ALTER TABLE public.galleries ADD COLUMN IF NOT EXISTS year integer;
ALTER TABLE public.featured_videos ADD COLUMN IF NOT EXISTS year integer;
ALTER TABLE public.featured_videos ADD COLUMN IF NOT EXISTS slug text;
ALTER TABLE public.galleries ADD COLUMN IF NOT EXISTS storage_path text;
ALTER TABLE public.gallery_images ADD COLUMN IF NOT EXISTS storage_path text;
ALTER TABLE public.featured_videos ADD COLUMN IF NOT EXISTS thumbnail_storage_path text;
ALTER TABLE public.featured_videos ADD COLUMN IF NOT EXISTS media_storage_path text;
ALTER TABLE public.featured_videos ADD COLUMN IF NOT EXISTS source_type text NOT NULL DEFAULT 'external';
ALTER TABLE public.messages ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.gallery_images ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

CREATE UNIQUE INDEX IF NOT EXISTS featured_videos_slug_key ON public.featured_videos(slug) WHERE slug IS NOT NULL;
CREATE INDEX IF NOT EXISTS galleries_year_status_idx ON public.galleries(year, status);
CREATE INDEX IF NOT EXISTS featured_videos_year_status_order_idx ON public.featured_videos(year, status, display_order);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'messages_set_updated_at') THEN
    CREATE TRIGGER messages_set_updated_at BEFORE UPDATE ON public.messages FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'gallery_images_set_updated_at') THEN
    CREATE TRIGGER gallery_images_set_updated_at BEFORE UPDATE ON public.gallery_images FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'galleries_year_valid') THEN
    ALTER TABLE public.galleries ADD CONSTRAINT galleries_year_valid CHECK (year IS NULL OR year BETWEEN 1900 AND 2200) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'featured_videos_year_valid') THEN
    ALTER TABLE public.featured_videos ADD CONSTRAINT featured_videos_year_valid CHECK (year IS NULL OR year BETWEEN 1900 AND 2200) NOT VALID;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'featured_videos_source_type_valid') THEN
    ALTER TABLE public.featured_videos ADD CONSTRAINT featured_videos_source_type_valid CHECK (source_type IN ('external', 'storage')) NOT VALID;
  END IF;
END $$;

DO $$
DECLARE
  target_table text;
  existing_policy record;
BEGIN
  FOREACH target_table IN ARRAY ARRAY['admin_profiles','site_settings','programs','articles','events','galleries','gallery_images','featured_videos','messages'] LOOP
    FOR existing_policy IN
      SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = target_table
    LOOP
      EXECUTE format('DROP POLICY %I ON public.%I', existing_policy.policyname, target_table);
    END LOOP;
  END LOOP;
END $$;

CREATE POLICY "staff_manage_programs" ON public.programs FOR ALL TO authenticated USING (public.is_editor_or_admin()) WITH CHECK (public.is_editor_or_admin());
CREATE POLICY "staff_manage_articles" ON public.articles FOR ALL TO authenticated USING (public.is_editor_or_admin()) WITH CHECK (public.is_editor_or_admin());
CREATE POLICY "staff_manage_events" ON public.events FOR ALL TO authenticated USING (public.is_editor_or_admin()) WITH CHECK (public.is_editor_or_admin());
CREATE POLICY "staff_manage_galleries" ON public.galleries FOR ALL TO authenticated USING (public.is_editor_or_admin()) WITH CHECK (public.is_editor_or_admin());
CREATE POLICY "staff_manage_gallery_images" ON public.gallery_images FOR ALL TO authenticated USING (public.is_editor_or_admin()) WITH CHECK (public.is_editor_or_admin());
CREATE POLICY "staff_manage_featured_videos" ON public.featured_videos FOR ALL TO authenticated USING (public.is_editor_or_admin()) WITH CHECK (public.is_editor_or_admin());
CREATE POLICY "admin_manage_settings" ON public.site_settings FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "admin_manage_profiles" ON public.admin_profiles FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "staff_read_own_profile" ON public.admin_profiles FOR SELECT TO authenticated USING (id = auth.uid() AND is_active = true);
CREATE POLICY "admin_manage_messages" ON public.messages FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "public_published_programs" ON public.programs FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY "public_published_articles" ON public.articles FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY "public_published_events" ON public.events FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY "public_published_galleries" ON public.galleries FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY "public_published_gallery_images" ON public.gallery_images FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.galleries g WHERE g.id = gallery_id AND g.status = 'published'));
CREATE POLICY "public_published_featured_videos" ON public.featured_videos FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY "public_public_settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (is_public = true);
CREATE POLICY "public_approved_messages" ON public.messages FOR SELECT TO anon, authenticated USING (status = 'approved');
CREATE POLICY "public_pending_messages_only" ON public.messages FOR INSERT TO anon, authenticated WITH CHECK (status = 'pending' AND reviewed_by IS NULL AND reviewed_at IS NULL);

REVOKE ALL ON TABLE public.admin_profiles, public.site_settings, public.programs, public.articles, public.events, public.galleries, public.gallery_images, public.featured_videos, public.messages FROM anon;
GRANT SELECT ON public.site_settings, public.programs, public.articles, public.events, public.galleries, public.gallery_images, public.featured_videos, public.messages TO anon;
GRANT INSERT (name, origin, message, status) ON public.messages TO anon;
REVOKE TRUNCATE, TRIGGER, REFERENCES ON ALL TABLES IN SCHEMA public FROM anon, authenticated;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'public-media' AND (name <> 'public-media' OR public IS DISTINCT FROM true)) THEN
    RAISE EXCEPTION 'public-media bucket exists with incompatible configuration';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'public-media') THEN
    INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    VALUES ('public-media', 'public-media', true, 10485760, ARRAY['image/jpeg','image/png','image/webp']);
  END IF;
END $$;

DO $$
DECLARE policy_record record;
BEGIN
  FOR policy_record IN SELECT policyname FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname IN ('public_media_read','public_media_gallery_upload','public_media_staff_update','public_media_staff_delete') LOOP
    EXECUTE format('DROP POLICY %I ON storage.objects', policy_record.policyname);
  END LOOP;
END $$;

CREATE POLICY "public_media_read" ON storage.objects FOR SELECT TO public USING (bucket_id = 'public-media');
CREATE POLICY "public_media_gallery_upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'public-media' AND public.is_editor_or_admin() AND name ~ '^gallery/(19|20|21)\\d{2}/[a-z0-9][a-z0-9/_-]*\\.(jpg|jpeg|png|webp)$');
CREATE POLICY "public_media_staff_update" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'public-media' AND public.is_admin()) WITH CHECK (bucket_id = 'public-media' AND public.is_admin() AND name ~ '^gallery/(19|20|21)\\d{2}/[a-z0-9][a-z0-9/_-]*\\.(jpg|jpeg|png|webp)$');
CREATE POLICY "public_media_staff_delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'public-media' AND public.is_admin() AND name ~ '^gallery/(19|20|21)\\d{2}/[a-z0-9][a-z0-9/_-]*\\.(jpg|jpeg|png|webp)$');
