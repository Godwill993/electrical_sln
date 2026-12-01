# Electrical Solutions Cameroon ⚡

> **Production-Ready, Mobile-First Website, Admin Dashboard, and Progressive Web App (PWA)** for *Electrical Solutions*, providing electrical installation and repairs, security cameras, electric gates, and lift electrical services in Cameroon.

---

## 🌟 Key Features

### 1. Public High-Conversion Website
- **Mobile-First Experience**: Designed specifically for ~375px phone ergonomics, scaling seamlessly to tablet and desktop.
- **Electric Theme & Design System**: Deep Navy base (`#070b14`), Electric Yellow accent (`#ffd60a`), Cyan secondary (`#00e5ff`), glassmorphism panels, bento grids, and soft ambient glows.
- **Interactive Tools**:
  - **CCTV Cost Estimator**: Select camera quantity, 1080p vs. 4K, ColorVu night vision, retention days, and PoE switches to calculate indicative pricing in FCFA with 1-click WhatsApp quote booking.
  - **Solar & Generator Sizing Calculator**: Add household or commercial appliances (with custom wattage) to determine required kW / kVA backup capacity and indicative turnkey budget.
- **Projects Showcase with Interactive Before/After Slider**: Real-time slider comparing messy old wooden fuse boxes to modern industrial IP65 distribution enclosures.
- **Bilingual (French [DEFAULT] & English)**: Complete `react-i18next` localization remembered in `localStorage` across page reloads.
- **PWA Ready**: Web app manifest, service worker with offline fallback shell, and responsive install prompt.
- **Omnipresent Communication**: 1-tap Call and WhatsApp buttons in sticky mobile bottom bar, header, hero, catalog items, and service pages.

---

### 2. Owner Admin Dashboard (`/admin`)
- **Owner-Only Security**: Supabase authentication and row-level security limit admin access and management actions to the owner account.
- **Executive Analytics (Recharts)**: 7/30-day incoming requests curve, breakdown by service category, pipeline status, and real-time Supabase activity feed.
- **Quote Requests Manager**: Filter cards by status (`Nouveau`, `Contacté`, `Visite Programmée`, `En Cours`, `Terminé`, `Annulé`), internal technical notes, direct 1-tap customer Call and WhatsApp buttons, and CSV export.
- **Catalog & Stock Manager**: Full CRUD, categories, toggle featured on homepage, instant visibility hide/show, and **client-side image compression** (auto WebP/JPEG under 1600px ~80% quality) to conserve mobile data.
- **Real-Time Settings Control**: The business owner can change company phone numbers, WhatsApp lines, emergency numbers, physical address, and calculator pricing without touching code.

---

## 🏗️ Architecture & Tech Stack

```
electrical_solution/
├── public/
│   ├── _redirects              # Netlify SPA redirect
│   ├── favicon.svg             # Electric lightning SVG icon
│   ├── manifest.webmanifest    # PWA installable manifest
│   ├── offline.html            # Standalone offline fallback shell
│   └── sw.js                   # Service Worker (Cache-first static, Network-first API)
├── src/
│   ├── components/
│   │   ├── admin/              # Admin layout, sidebar, bottom tab bar & image uploader
│   │   ├── common/             # Navbar, footer, bottom bar, canvas, toggles, emergency banner
│   │   ├── home/               # Hero, trust, stats, bento, featured, how-it-works, reviews, FAQ, quote
│   │   └── tools/              # CCTV estimator & Solar/Generator sizing calculators
│   ├── context/
│   │   ├── AuthContext.jsx     # Supabase Auth session & profile role management
│   │   ├── SettingsContext.jsx # Global company contact info & calculator rates
│   │   └── ToastContext.jsx    # Real-time toast notifications
│   ├── i18n/                   # react-i18next configuration, fr.json (default), en.json
│   ├── lib/
│   │   ├── constants.js        # Cameroon service catalogue, cities, sample data
│   │   ├── imageUtils.js       # Client compression (WebP) & currency formatting (FCFA)
│   │   └── supabase.js         # Supabase client wrapper & analytics tracking
│   ├── pages/
│   │   ├── admin/              # Login, Dashboard, Requests, Catalog, Projects, Reviews, Settings
│   │   └── public/             # Home, Services, ServiceDetail, Catalog, CatalogDetail, Tools, etc.
│   ├── App.jsx                 # Lazy route splitting with React Suspense
│   ├── index.css               # Design system tokens, variables, elevation & animations
│   └── main.jsx
├── supabase/
│   ├── migration.sql           # Complete PostgreSQL schema, RLS, storage buckets, seed data
│   └── migrations/             # Forward-only database updates
├── .env.example
├── vercel.json                 # Vercel SPA routing
└── vite.config.js              # Bundle optimization & code chunking
```

---

## 🚀 Quick Start (Local Development)

### 1. Clone & Install Dependencies
```bash
git clone <repo-url> electrical_solution
cd electrical_solution
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Update `.env` with your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key-here
```
*(The public site supports local fallbacks when Supabase is not configured. Admin access requires Supabase and a profile assigned the `owner` role.)*

### 3. Start the Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 🗄️ Supabase Backend Setup (Step-by-Step)

1. **Create Project**:
   - Go to [database.new](https://database.new) and create a new Supabase project (select a region close to West Africa, e.g., Europe West / Frankfurt or London).

2. **Execute Database Migration**:
   - In your Supabase dashboard, open the **SQL Editor**.
   - Open [`supabase/migration.sql`](./supabase/migration.sql) from this repository.
   - Paste the full SQL code into the editor and click **Run**.
   - This creates all tables (`profiles`, `settings`, `categories`, `catalog_items`, `projects`, `reviews`, `requests`, `item_views`, `activity_log`), indexes, storage buckets (`catalog`, `projects`, `request-uploads`), RLS policies, and seed data.
   - Then run [`supabase/migrations/20261201052705_company_first_location_yaounde.sql`](./supabase/migrations/20261201052705_company_first_location_yaounde.sql) and [`supabase/migrations/20261201070000_owner_only_admin_access.sql`](./supabase/migrations/20261201070000_owner_only_admin_access.sql) to set Yaoundé as the company location and restrict admin database access to the owner.
   - For an existing project, run only those two versioned migration files; do not rerun the baseline schema.

3. **Create the First Admin User (Owner)**:
   - In Supabase, go to **Authentication** -> **Users** -> **Add user**. Public sign-up is not available from the site.
   - Enter the owner's email and a secure password.
   - Run this quick SQL snippet in the SQL Editor to promote that user to `owner`:
   ```sql
   INSERT INTO public.profiles (id, email, name, role)
   VALUES (
     'YOUR-USER-UUID-FROM-AUTH-USERS',
     'admin@electricalsolutions-cm.com',
     'Directeur Général',
     'owner'
   )
   ON CONFLICT (id) DO UPDATE SET role = 'owner';
   ```

4. **Copy API Keys**:
   - Go to **Project Settings** -> **API**.
   - Copy **Project URL** and **anon / public** key into your `.env` file.

---

## 📱 How the Admin Manages the Platform

### Adding / Editing Catalog Items
1. Log in at `/admin/login` using your admin credentials (or click **"Entrer en Owner"** in demo mode).
2. Tap **"Catalogue"** in the navigation bar.
3. Click **"Ajouter un Article"**.
4. Fill in:
   - **Titre (FR / EN)**
   - **Catégorie** (Solaire, Vidéosurveillance, Groupes, Climatisation, etc.)
   - **Prix unitaire (FCFA)** or select **"Sur Devis"**
   - **Photos**: Click the dashed upload area to take a photo directly with your phone camera or select from gallery. Images are automatically compressed to WebP under 1600px.
   - Click **"Définir couv."** on any thumbnail to select the primary cover photo.
5. Click **"Enregistrer l'Article"**. It is instantly live on the public website!

### Changing Phone and WhatsApp Numbers
1. In the admin area, click **"Réglages"** (available to `owner`).
2. Update **Téléphone standard**, **Numéro WhatsApp affiché**, or **WhatsApp brut** (digits only, e.g. `237670000000`).
3. Click **"Enregistrer les Modifications"**.
4. All call buttons, WhatsApp click-to-chat links, and footer coordinates update instantaneously across the entire website without any code redeployment.

---

## 🚢 Production Deployment

### Option A: Vercel
1. Push your code to GitHub.
2. In Vercel, click **"Add New Project"** and import the repository.
3. In **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. The included [`vercel.json`](./vercel.json) automatically handles SPA route rewrites.

### Option B: Netlify
1. Connect your repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add the same environment variables under **Site configuration** -> **Environment variables**.
5. The included [`public/_redirects`](./public/_redirects) routes all subpaths (`/services/*`, `/catalog/*`, `/admin/*`) to `/index.html` with HTTP 200.

---

## 📱 Packaging as a Native Android App (Capacitor)
If you wish to distribute the app on the Google Play Store in Cameroon:
```bash
# 1. Install Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# 2. Initialize Capacitor
npx cap init "Electrical Solutions" "com.electricalsolutions.app" --web-dir dist

# 3. Build Web Assets & Add Android Platform
npm run build
npx cap add android

# 4. Open in Android Studio
npx cap open android
```
From Android Studio, click **Build Signed Bundle / APK** to generate your release `.aab` for the Google Play Console.

---

## ✅ Pre-Launch Checklist

- [x] Run `npm run build` to verify clean compilation with zero errors.
- [x] Verify phone and WhatsApp numbers in `Settings` match company SIM cards.
- [x] Test quote form submission and confirm receipt in `/admin/requests`.
- [x] Test CCTV and Solar calculators on mobile viewport (375px width).
- [x] Verify French (default) and English language toggle.
- [x] Test PWA offline shell by disabling network in browser DevTools.
- [x] Verify SSL / HTTPS is enforced on your custom domain.
