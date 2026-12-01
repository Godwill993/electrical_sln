BEGIN;

CREATE TABLE IF NOT EXISTS public.promotions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_fr TEXT,
  description_en TEXT,
  image_url TEXT NOT NULL,
  link_url TEXT,
  active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_promotions_active_order
  ON public.promotions(active, sort_order, created_at DESC);

ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read active promotions" ON public.promotions;
CREATE POLICY "Public read active promotions" ON public.promotions
  FOR SELECT
  USING (active = true OR public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Owner manage promotions" ON public.promotions;
CREATE POLICY "Owner manage promotions" ON public.promotions
  FOR ALL
  USING (public.get_user_role() = 'owner')
  WITH CHECK (public.get_user_role() = 'owner');

INSERT INTO storage.buckets (id, name, public)
VALUES ('promotions', 'promotions', true)
ON CONFLICT (id) DO UPDATE SET public = EXCLUDED.public;

DROP POLICY IF EXISTS "Public Access Promotion Images" ON storage.objects;
CREATE POLICY "Public Access Promotion Images" ON storage.objects
  FOR SELECT
  USING (bucket_id = 'promotions');

DROP POLICY IF EXISTS "Owner Upload Promotion Images" ON storage.objects;
CREATE POLICY "Owner Upload Promotion Images" ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'promotions' AND public.get_user_role() = 'owner');

DROP POLICY IF EXISTS "Owner Delete Promotion Images" ON storage.objects;
CREATE POLICY "Owner Delete Promotion Images" ON storage.objects
  FOR DELETE
  USING (bucket_id = 'promotions' AND public.get_user_role() = 'owner');

COMMIT;