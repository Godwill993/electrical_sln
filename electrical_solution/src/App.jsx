import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import { SettingsProvider } from './context/SettingsContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { useAuth } from './context/AuthContext';
import { Download, X } from 'lucide-react';
import { isSupabaseConfigured } from './lib/supabase';

// Lazy-loaded Public Pages for small bundle size & fast loading on Cameroon networks
const HomePage = lazy(() => import('./pages/public/HomePage'));
const ServicesPage = lazy(() => import('./pages/public/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/public/ServiceDetailPage'));
const CatalogPage = lazy(() => import('./pages/public/CatalogPage'));
const CatalogDetailPage = lazy(() => import('./pages/public/CatalogDetailPage'));
const ProjectsPage = lazy(() => import('./pages/public/ProjectsPage'));
const ServiceAreaPage = lazy(() => import('./pages/public/ServiceAreaPage'));
const BlogPage = lazy(() => import('./pages/public/BlogPage'));
const ContactPage = lazy(() => import('./pages/public/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage'));

// Lazy-loaded Admin Dashboard
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminRequestsPage = lazy(() => import('./pages/admin/AdminRequestsPage'));
const AdminCatalogPage = lazy(() => import('./pages/admin/AdminCatalogPage'));
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage'));
const AdminPromotionsPage = lazy(() => import('./pages/admin/AdminPromotionsPage'));
const AdminReviewsPage = lazy(() => import('./pages/admin/AdminReviewsPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));

// Auto scroll to top on navigation
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);
  return null;
}

// App Shell Loading Skeleton
function LoadingFallback() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem'
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '2px solid rgba(37, 99, 235, 0.2)',
          borderTopColor: 'var(--accent-amber)',
          animation: 'spin 0.8s linear infinite'
        }}
      />
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

function ProductionConfigurationRequired() {
  return (
    <main role="alert" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem', background: 'var(--bg-primary)' }}>
      <section className="glass-card" style={{ maxWidth: '560px', padding: '2rem' }}>
        <h1 style={{ marginBottom: '0.75rem' }}>Configuration requise</h1>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Ce site de production ne peut pas démarrer sans sa configuration Supabase. Définissez
          {' '}<code>VITE_SUPABASE_URL</code> et <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> dans
          l’environnement de déploiement, puis lancez un nouveau build.
        </p>
      </section>
    </main>
  );
}

function AdminInstallPrompt() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();
  const [installPrompt, setInstallPrompt] = useState(null);
  const isFr = document.documentElement.lang.startsWith('fr');

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const handleAppInstalled = () => setInstallPrompt(null);

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const isSignedInAdmin = !loading && user && pathname.startsWith('/admin/') && pathname !== '/admin/login';
  if (!isSignedInAdmin || !installPrompt) return null;

  const handleInstall = async () => {
    const prompt = installPrompt;
    await prompt.prompt();
    await prompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <aside
      role="status"
      style={{
        position: 'fixed',
        top: '12px',
        right: '12px',
        zIndex: 1200,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        maxWidth: 'calc(100vw - 24px)',
        padding: '0.65rem 0.75rem 0.65rem 1rem',
        background: 'var(--navy-850)',
        border: '1px solid var(--border-strong)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-floating)'
      }}
    >
      <Download size={17} color="var(--accent-amber)" aria-hidden="true" />
      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
        {isFr ? 'Installer l’application' : 'Install the app'}
      </span>
      <button type="button" className="btn-primary" onClick={handleInstall} style={{ minHeight: '38px', padding: '0 0.85rem', fontSize: '0.82rem' }}>
        {isFr ? 'Installer' : 'Install'}
      </button>
      <button
        type="button"
        onClick={() => setInstallPrompt(null)}
        aria-label={isFr ? 'Fermer' : 'Dismiss'}
        style={{ color: 'var(--text-muted)', padding: '0.25rem', minHeight: '36px', minWidth: '36px' }}
      >
        <X size={17} />
      </button>
    </aside>
  );
}

// Public Shell
function PublicLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1 }}>{children}</div>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <ToastProvider>
          {import.meta.env.PROD && !isSupabaseConfigured() ? (
            <ProductionConfigurationRequired />
          ) : (
            <BrowserRouter>
              <ScrollToTop />
              <AdminInstallPrompt />
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                {/* Public Website */}
                <Route
                  path="/"
                  element={
                    <PublicLayout>
                      <HomePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/services"
                  element={
                    <PublicLayout>
                      <ServicesPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/services/:slug"
                  element={
                    <PublicLayout>
                      <ServiceDetailPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/catalog"
                  element={
                    <PublicLayout>
                      <CatalogPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/catalog/:slug"
                  element={
                    <PublicLayout>
                      <CatalogDetailPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/projects"
                  element={
                    <PublicLayout>
                      <ProjectsPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/areas"
                  element={
                    <PublicLayout>
                      <ServiceAreaPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/blog"
                  element={
                    <PublicLayout>
                      <BlogPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <PublicLayout>
                      <ContactPage />
                    </PublicLayout>
                  }
                />

                {/* Admin Auth & Dashboard */}
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="dashboard" element={<AdminDashboardPage />} />
                  <Route path="requests" element={<AdminRequestsPage />} />
                  <Route path="catalog" element={<AdminCatalogPage />} />
                  <Route path="projects" element={<AdminProjectsPage />} />
                  <Route path="promotions" element={<AdminPromotionsPage />} />
                  <Route path="reviews" element={<AdminReviewsPage />} />
                  <Route path="settings" element={<AdminSettingsPage />} />
                </Route>

                {/* 404 */}
                <Route
                  path="*"
                  element={
                    <PublicLayout>
                      <NotFoundPage />
                    </PublicLayout>
                  }
                />
                </Routes>
              </Suspense>
            </BrowserRouter>
          )}
        </ToastProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
