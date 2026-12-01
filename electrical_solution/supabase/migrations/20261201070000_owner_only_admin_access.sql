BEGIN;

DROP POLICY IF EXISTS "Self update profile" ON public.profiles;

DROP POLICY IF EXISTS "Staff write categories" ON public.categories;
DROP POLICY IF EXISTS "Owner manage categories" ON public.categories;
CREATE POLICY "Owner manage categories" ON public.categories
  FOR ALL
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff manage catalog items" ON public.catalog_items;
DROP POLICY IF EXISTS "Owner manage catalog items" ON public.catalog_items;
CREATE POLICY "Owner manage catalog items" ON public.catalog_items
  FOR ALL
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Public read visible items" ON public.catalog_items;
CREATE POLICY "Public read visible items" ON public.catalog_items
  FOR SELECT
  USING (visible = true OR public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff manage catalog images" ON public.catalog_images;
DROP POLICY IF EXISTS "Owner manage catalog images" ON public.catalog_images;
CREATE POLICY "Owner manage catalog images" ON public.catalog_images
  FOR ALL
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff manage projects" ON public.projects;
DROP POLICY IF EXISTS "Owner manage projects" ON public.projects;
CREATE POLICY "Owner manage projects" ON public.projects
  FOR ALL
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Public read approved reviews" ON public.reviews;
CREATE POLICY "Public read approved reviews" ON public.reviews
  FOR SELECT
  USING (approved = true OR public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff manage reviews" ON public.reviews;
DROP POLICY IF EXISTS "Owner manage reviews" ON public.reviews;
CREATE POLICY "Owner manage reviews" ON public.reviews
  FOR ALL
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff read and manage requests" ON public.requests;
DROP POLICY IF EXISTS "Owner read and manage requests" ON public.requests;
CREATE POLICY "Owner read and manage requests" ON public.requests
  FOR ALL
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff read write events" ON public.request_events;
DROP POLICY IF EXISTS "Owner read write events" ON public.request_events;
CREATE POLICY "Owner read write events" ON public.request_events
  FOR ALL
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff read activity" ON public.activity_log;
DROP POLICY IF EXISTS "Owner read activity" ON public.activity_log;
CREATE POLICY "Owner read activity" ON public.activity_log
  FOR SELECT
  USING (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff insert activity" ON public.activity_log;
DROP POLICY IF EXISTS "Owner insert activity" ON public.activity_log;
CREATE POLICY "Owner insert activity" ON public.activity_log
  FOR INSERT
  WITH CHECK (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff read view analytics" ON public.item_views;
DROP POLICY IF EXISTS "Owner read view analytics" ON public.item_views;
CREATE POLICY "Owner read view analytics" ON public.item_views
  FOR SELECT
  USING (public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff Upload Catalog Images" ON storage.objects;
DROP POLICY IF EXISTS "Owner Upload Catalog Images" ON storage.objects;
CREATE POLICY "Owner Upload Catalog Images" ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'catalog' AND public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff Delete Catalog Images" ON storage.objects;
DROP POLICY IF EXISTS "Owner Delete Catalog Images" ON storage.objects;
CREATE POLICY "Owner Delete Catalog Images" ON storage.objects
  FOR DELETE
  USING (bucket_id = 'catalog' AND public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff Upload Projects Images" ON storage.objects;
DROP POLICY IF EXISTS "Owner Upload Projects Images" ON storage.objects;
CREATE POLICY "Owner Upload Projects Images" ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'projects' AND public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Staff Access Quote Files" ON storage.objects;
DROP POLICY IF EXISTS "Owner Access Quote Files" ON storage.objects;
CREATE POLICY "Owner Access Quote Files" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'request-uploads' AND public.get_user_role() = 'owner');

COMMIT;
