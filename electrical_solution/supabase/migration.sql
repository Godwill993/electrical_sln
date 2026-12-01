-- ====================================================================
-- ELECTRICAL SOLUTIONS - PRODUCTION SUPABASE DATABASE SCHEMA & POLICIES
-- Complete Single Migration Script
-- Run directly in the Supabase SQL Editor
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. HELPER FUNCTIONS & TRIGGERS
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. PROFILES TABLE (Linked to auth.users with Roles: 'owner' or 'staff')
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT,
    name TEXT,
    role TEXT NOT NULL DEFAULT 'staff' CHECK (role IN ('owner', 'staff')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper security definer function to check current user role without recursion
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS TEXT AS $$
DECLARE
    current_role TEXT;
BEGIN
    SELECT role INTO current_role FROM public.profiles WHERE id = auth.uid();
    RETURN COALESCE(current_role, 'guest');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.settings (
    id INTEGER PRIMARY KEY DEFAULT 1,
    company_name TEXT NOT NULL DEFAULT 'Electrical Solutions',
    company_tagline TEXT DEFAULT 'Expert Électrique, Solaire & Technologies au Cameroun',
    phone TEXT NOT NULL DEFAULT '+237 670 00 00 00',
    whatsapp TEXT NOT NULL DEFAULT '+237 670 00 00 00',
    whatsapp_raw TEXT NOT NULL DEFAULT '237670000000',
    emergency_phone TEXT DEFAULT '+237 670 00 00 00',
    email TEXT NOT NULL DEFAULT 'contact@electricalsolutions-cm.com',
    address TEXT NOT NULL DEFAULT 'Boulevard de la Liberté, Akwa, Douala, Cameroun',
    working_hours TEXT NOT NULL DEFAULT 'Lun - Sam: 07h30 - 18h30 (Urgences 24/7)',
    facebook_url TEXT DEFAULT 'https://facebook.com/electricalsolutionscm',
    linkedin_url TEXT DEFAULT 'https://linkedin.com/company/electrical-solutions-cm',
    cctv_base_camera_cost NUMERIC DEFAULT 35000,
    cctv_4k_multiplier NUMERIC DEFAULT 1.8,
    cctv_nvr_4ch NUMERIC DEFAULT 65000,
    cctv_nvr_8ch NUMERIC DEFAULT 110000,
    cctv_nvr_16ch NUMERIC DEFAULT 195000,
    cctv_hdd_per_tb NUMERIC DEFAULT 45000,
    cctv_installation_per_cam NUMERIC DEFAULT 15000,
    solar_cost_per_watt NUMERIC DEFAULT 380,
    solar_battery_gel_200ah NUMERIC DEFAULT 220000,
    solar_battery_lithium_5kwh NUMERIC DEFAULT 1200000,
    generator_kva_rate NUMERIC DEFAULT 160000,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id TEXT PRIMARY KEY,
    name_fr TEXT NOT NULL,
    name_en TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. CATALOG ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.catalog_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    title_fr TEXT NOT NULL,
    title_en TEXT NOT NULL,
    category_id TEXT REFERENCES public.categories(id) ON DELETE SET NULL,
    category_name TEXT,
    price NUMERIC NOT NULL DEFAULT 0,
    price_type TEXT NOT NULL DEFAULT 'fixed' CHECK (price_type IN ('fixed', 'quote')),
    stock INTEGER NOT NULL DEFAULT 1,
    badge TEXT,
    images JSONB NOT NULL DEFAULT '[]'::jsonb,
    specs JSONB NOT NULL DEFAULT '{}'::jsonb,
    description_fr TEXT,
    description_en TEXT,
    featured BOOLEAN NOT NULL DEFAULT false,
    visible BOOLEAN NOT NULL DEFAULT true,
    views_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. CATALOG IMAGES (Detailed relation table for sorting/reordering)
CREATE TABLE IF NOT EXISTS public.catalog_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_id UUID REFERENCES public.catalog_items(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    is_cover BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. PROJECTS & BEFORE/AFTER TABLE
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title_fr TEXT NOT NULL,
    title_en TEXT NOT NULL,
    category_fr TEXT,
    category_en TEXT,
    location TEXT NOT NULL,
    before_img TEXT NOT NULL,
    after_img TEXT NOT NULL,
    description_fr TEXT,
    description_en TEXT,
    featured BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    author TEXT NOT NULL,
    role_fr TEXT,
    role_en TEXT,
    rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    text_fr TEXT NOT NULL,
    text_en TEXT,
    approved BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. REQUESTS TABLE (Customer Quotes & Service Tickets)
CREATE TABLE IF NOT EXISTS public.requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    service_id TEXT NOT NULL,
    city TEXT DEFAULT 'Douala',
    message TEXT NOT NULL,
    photo_url TEXT,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'scheduled', 'in_progress', 'completed', 'cancelled')),
    internal_notes TEXT,
    assigned_to UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    assigned_to_name TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. REQUEST EVENTS (Lifecycle audit trail)
CREATE TABLE IF NOT EXISTS public.request_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    request_id UUID REFERENCES public.requests(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL,
    note TEXT,
    actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    actor_name TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. ACTIVITY LOG (Every admin action)
CREATE TABLE IF NOT EXISTS public.activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    actor_name TEXT,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL,
    target_id TEXT,
    details JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. ITEM VIEWS (Analytics & Most-Viewed stat)
CREATE TABLE IF NOT EXISTS public.item_views (
    id BIGSERIAL PRIMARY KEY,
    item_id TEXT NOT NULL,
    item_slug TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ====================================================================
-- INDEXES FOR PERFORMANCE
-- ====================================================================
CREATE INDEX IF NOT EXISTS idx_catalog_items_category ON public.catalog_items(category_id);
CREATE INDEX IF NOT EXISTS idx_catalog_items_visible ON public.catalog_items(visible);
CREATE INDEX IF NOT EXISTS idx_catalog_items_featured ON public.catalog_items(featured);
CREATE INDEX IF NOT EXISTS idx_catalog_items_slug ON public.catalog_items(slug);
CREATE INDEX IF NOT EXISTS idx_requests_status ON public.requests(status);
CREATE INDEX IF NOT EXISTS idx_requests_created_at ON public.requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_item_views_item_id ON public.item_views(item_id);
CREATE INDEX IF NOT EXISTS idx_item_views_created_at ON public.item_views(created_at DESC);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalog_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalog_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.request_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.item_views ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "Public profile read" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Owner manage profiles" ON public.profiles FOR ALL USING (public.get_user_role() = 'owner');
CREATE POLICY "Self update profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- SETTINGS
CREATE POLICY "Public read settings" ON public.settings FOR SELECT USING (true);
CREATE POLICY "Owner update settings" ON public.settings FOR ALL USING (public.get_user_role() = 'owner');

-- CATEGORIES
CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Staff write categories" ON public.categories FOR ALL USING (public.get_user_role() IN ('owner', 'staff'));

-- CATALOG ITEMS
CREATE POLICY "Public read visible items" ON public.catalog_items FOR SELECT USING (visible = true OR public.get_user_role() IN ('owner', 'staff'));
CREATE POLICY "Staff manage catalog items" ON public.catalog_items FOR ALL USING (public.get_user_role() IN ('owner', 'staff'));

-- CATALOG IMAGES
CREATE POLICY "Public read catalog images" ON public.catalog_images FOR SELECT USING (true);
CREATE POLICY "Staff manage catalog images" ON public.catalog_images FOR ALL USING (public.get_user_role() IN ('owner', 'staff'));

-- PROJECTS
CREATE POLICY "Public read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Staff manage projects" ON public.projects FOR ALL USING (public.get_user_role() IN ('owner', 'staff'));

-- REVIEWS
CREATE POLICY "Public read approved reviews" ON public.reviews FOR SELECT USING (approved = true OR public.get_user_role() IN ('owner', 'staff'));
CREATE POLICY "Staff manage reviews" ON public.reviews FOR ALL USING (public.get_user_role() IN ('owner', 'staff'));

-- REQUESTS (Strict isolation: public can only insert without viewing others)
CREATE POLICY "Public insert requests" ON public.requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Staff read and manage requests" ON public.requests FOR ALL USING (public.get_user_role() IN ('owner', 'staff'));

-- REQUEST EVENTS
CREATE POLICY "Staff read write events" ON public.request_events FOR ALL USING (public.get_user_role() IN ('owner', 'staff'));

-- ACTIVITY LOG
CREATE POLICY "Staff read activity" ON public.activity_log FOR SELECT USING (public.get_user_role() IN ('owner', 'staff'));
CREATE POLICY "Staff insert activity" ON public.activity_log FOR INSERT WITH CHECK (public.get_user_role() IN ('owner', 'staff'));

-- ITEM VIEWS
CREATE POLICY "Public insert view tracking" ON public.item_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Staff read view analytics" ON public.item_views FOR SELECT USING (public.get_user_role() IN ('owner', 'staff'));

-- ====================================================================
-- STORAGE BUCKETS SETUP
-- ====================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('catalog', 'catalog', true),
    ('projects', 'projects', true),
    ('request-uploads', 'request-uploads', false)
ON CONFLICT (id) DO UPDATE SET public = EXCLUDED.public;

-- Storage RLS: Public read for catalog and projects
CREATE POLICY "Public Access Catalog Images" ON storage.objects FOR SELECT USING (bucket_id = 'catalog');
CREATE POLICY "Staff Upload Catalog Images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'catalog' AND public.get_user_role() IN ('owner', 'staff'));
CREATE POLICY "Staff Delete Catalog Images" ON storage.objects FOR DELETE USING (bucket_id = 'catalog' AND public.get_user_role() IN ('owner', 'staff'));

CREATE POLICY "Public Access Projects Images" ON storage.objects FOR SELECT USING (bucket_id = 'projects');
CREATE POLICY "Staff Upload Projects Images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'projects' AND public.get_user_role() IN ('owner', 'staff'));

CREATE POLICY "Anyone Upload Quote Files" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'request-uploads');
CREATE POLICY "Staff Access Quote Files" ON storage.objects FOR SELECT USING (bucket_id = 'request-uploads' AND public.get_user_role() IN ('owner', 'staff'));

-- ====================================================================
-- SEED DATA
-- ====================================================================
-- Default Settings
INSERT INTO public.settings (id, company_name, phone, whatsapp, emergency_phone, email, address)
VALUES (1, 'Electrical Solutions', '+237 670 00 00 00', '+237 670 00 00 00', '+237 670 00 00 00', 'contact@electricalsolutions-cm.com', 'Boulevard de la Liberté, Akwa, Douala, Cameroun')
ON CONFLICT (id) DO NOTHING;

-- Categories
INSERT INTO public.categories (id, name_fr, name_en, sort_order) VALUES
('solar', 'Énergie Solaire', 'Solar Energy', 1),
('security', 'Vidéosurveillance & Sécurité', 'CCTV & Security', 2),
('power', 'Énergie & Groupes', 'Power & Generators', 3),
('cooling', 'Climatisation', 'Air Conditioning', 4),
('networking', 'Réseaux & Câblage', 'Networking', 5),
('protection', 'Protection Surtension', 'Surge Protection', 6),
('services', 'Services & Études', 'Services & Audits', 7)
ON CONFLICT (id) DO NOTHING;

-- Catalog Items
INSERT INTO public.catalog_items (slug, title_fr, title_en, category_id, category_name, price, price_type, stock, badge, images, specs, description_fr, description_en, featured, visible) VALUES
(
  'onduleur-hybride-growatt-5kw',
  'Onduleur Hybride Solaire Growatt 5000W 48V SPF 5000 ES',
  'Growatt 5000W 48V Hybrid Solar Inverter SPF 5000 ES',
  'solar',
  'Énergie Solaire',
  685000,
  'fixed',
  12,
  'Bestseller',
  '["https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&auto=format&fit=crop&q=80"]'::jsonb,
  '{"Puissance nominale": "5000 W", "Tension": "48 VDC", "Régulateur": "MPPT 100A", "Surveillance": "Wi-Fi inclus"}'::jsonb,
  'L onduleur solaire hybride de référence pour éliminer les délestages au Cameroun.',
  'Top tier 5kW hybrid inverter running directly from panels, grid and batteries.',
  true,
  true
),
(
  'batterie-lithium-lifepo4-51v-100ah',
  'Batterie Solaire Lithium LiFePO4 51.2V 100Ah (5.12 kWh)',
  'Lithium LiFePO4 Battery 51.2V 100Ah (5.12 kWh) Rack',
  'solar',
  'Énergie Solaire',
  1350000,
  'fixed',
  8,
  'Garantie 5 ans',
  '["https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&auto=format&fit=crop&q=80"]'::jsonb,
  '{"Capacité": "5.12 kWh", "Technologie": "LiFePO4", "Cycles": "6000 cycles à 80% DOD"}'::jsonb,
  'La solution de stockage ultime résistante à la chaleur tropicale.',
  'Superior lithium energy storage with 6000+ cycles and smart BMS.',
  true,
  true
),
(
  'panneau-solaire-longi-550w-bifacial',
  'Panneau Solaire Monocristallin LONGi 550W Tier-1',
  'LONGi 550W Tier-1 Monocrystalline Solar Panel',
  'solar',
  'Énergie Solaire',
  85000,
  'fixed',
  60,
  'Rendement 21.5%',
  '["https://images.unsplash.com/photo-1508873696983-2df5293cbdaf?w=800&auto=format&fit=crop&q=80"]'::jsonb,
  '{"Puissance": "550 W", "Cellules": "Monocristallin Half-cut", "Rendement": "21.5%"}'::jsonb,
  'Module photovoltaïque haute performance avec 12 ans de garantie constructeur.',
  'High-yield tier-1 solar panel designed for maximum heat tolerance.',
  true,
  true
),
(
  'kit-cctv-hikvision-4-cameras-colorvu',
  'Kit Vidéosurveillance Hikvision 4 Caméras IP ColorVu 4MP + NVR',
  'Hikvision 4-Camera 4MP ColorVu IP CCTV Kit + NVR PoE',
  'security',
  'Vidéosurveillance & Sécurité',
  360000,
  'fixed',
  15,
  'Vision Couleur 24/7',
  '["https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&auto=format&fit=crop&q=80"]'::jsonb,
  '{"Caméras": "4x 4MP ColorVu", "Enregistreur": "NVR PoE 4ch + 1TB HDD", "App": "Hik-Connect"}'::jsonb,
  'Pack complet professionnel pour surveiller votre domicile ou boutique.',
  'Complete 4-camera PoE IP surveillance pack with full color night vision.',
  true,
  true
),
(
  'inverseur-automatique-ats-63a',
  'Inverseur de Source Automatique (ATS) 63A 4 Pôles',
  'Automatic Transfer Switch (ATS) 63A 4-Pole Dual Power',
  'power',
  'Énergie & Groupes',
  145000,
  'fixed',
  20,
  'Sécurité Réseau',
  '["https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80"]'::jsonb,
  '{"Courant": "63A", "Temps de bascule": "< 50ms", "Tension": "230V/400V"}'::jsonb,
  'Commutation automatique instantanée Réseau Eneo / Groupe Électrogène.',
  'Dual power automatic changeover switch for seamless transition.',
  false,
  true
),
(
  'groupe-electrogene-diesel-12kva-insonorise',
  'Groupe Électrogène Diesel Insonorisé 12kVA Monophasé / Triphasé',
  'Silent Diesel Generator 12kVA Single / Three Phase',
  'power',
  'Énergie & Groupes',
  2450000,
  'fixed',
  4,
  'Usage Continu',
  '["https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&auto=format&fit=crop&q=80"]'::jsonb,
  '{"Puissance": "12 kVA (9.6 kW)", "Moteur": "Diesel 4 temps", "Niveau sonore": "68 dBA"}'::jsonb,
  'Groupe robuste insonorisé pour villas spacieuses et agences d entreprise.',
  'Heavy-duty soundproof diesel generator engineered for tropical climate.',
  true,
  true
)
ON CONFLICT (slug) DO NOTHING;

-- Projects
INSERT INTO public.projects (title_fr, title_en, location, before_img, after_img, description_fr, description_en) VALUES
(
  'Rénovation Complète Tableau Électrique - Villa Bonapriso',
  'Complete Distribution Board Renovation - Bonapriso Villa',
  'Douala, Bonapriso',
  'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800',
  'Remplacement d un vieux tableau en bois par une armoire étanche aux normes.',
  'Upgraded an outdated wooden fuse box to an industrial modular IP65 enclosure.'
),
(
  'Centrale Solaire Hybride 15 kVA - Clinique Médicale',
  '15 kVA Hybrid Solar System - Medical Clinic',
  'Yaoundé, Bastos',
  'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800',
  'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800',
  '24 panneaux solaires 550W et 20 kWh de stockage Lithium pour le bloc opératoire.',
  'Commissioned 24x 550W solar modules and 20 kWh lithium storage.'
)
ON CONFLICT DO NOTHING;

-- Reviews
INSERT INTO public.reviews (author, role_fr, role_en, rating, text_fr, text_en, approved) VALUES
('Jean-Paul Mba', 'Chef d Entreprise, Douala', 'Business Owner, Douala', 5, 'L équipe a sauvé notre laboratoire. Leur système solaire hybride fonctionne à merveille.', 'Saved our clinic laboratory. Flawless solar system with zero downtime.', true),
('Christelle Ngo Bikai', 'Propriétaire de Villa, Yaoundé', 'Villa Owner, Yaoundé', 5, 'Câblage parfait de notre duplex à Bastos. Propreté exemplaire et disjoncteurs bien étiquetés.', 'Exceptional wiring for our new duplex in Bastos. Highly punctual.', true)
ON CONFLICT DO NOTHING;
