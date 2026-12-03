ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS is_public boolean NOT NULL DEFAULT true;
DROP POLICY IF EXISTS "Public read" ON public.site_settings;
CREATE POLICY "Public read public settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (is_public);

DROP POLICY IF EXISTS "Anyone can view media" ON storage.objects;
CREATE POLICY "Staff read media" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'media' AND public.is_staff(auth.uid()));
CREATE POLICY "Public read published media" ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'media' AND (
    EXISTS (SELECT 1 FROM public.menu_items t WHERE t.image_path = storage.objects.name AND t.is_active)
    OR EXISTS (SELECT 1 FROM public.drinks t WHERE t.image_path = storage.objects.name AND t.is_active)
    OR EXISTS (SELECT 1 FROM public.offers t WHERE t.image_path = storage.objects.name AND t.is_active)
    OR EXISTS (SELECT 1 FROM public.gallery_photos t WHERE t.image_path = storage.objects.name AND t.is_active)
    OR EXISTS (SELECT 1 FROM public.site_settings t WHERE t.value = storage.objects.name AND t.is_public)
  ));