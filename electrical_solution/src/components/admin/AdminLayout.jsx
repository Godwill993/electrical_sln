import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  ShoppingBag,
  Megaphone,
  Sliders,
  Image as ImageIcon,
  Star,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LOGO_URL } from '../../assets';

export default function AdminLayout() {
  const { user, profile, role, loading, logout } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--accent-yellow)', fontSize: '1.1rem', fontWeight: 700 }}>
          Chargement de l'Espace Pro...
        </div>
      </div>
    );
  }

  if (!user || role !== 'owner') {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  const menuItems = [
    { to: '/admin/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { to: '/admin/requests', label: 'Demandes', icon: Inbox },
    { to: '/admin/catalog', label: 'Catalogue', icon: ShoppingBag },
    { to: '/admin/projects', label: 'Réalisations', icon: ImageIcon },
    { to: '/admin/promotions', label: 'Promotions', icon: Megaphone },
    { to: '/admin/reviews', label: 'Avis', icon: Star },
    { to: '/admin/settings', label: 'Paramètres', icon: Sliders }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg-primary)' }}>
      {/* Desktop Sidebar */}
      <aside
        style={{
          width: '260px',
          background: 'var(--bg-secondary)',
          borderRight: '1px solid var(--border-subtle)',
          display: 'none',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          height: '100vh',
          padding: '1.5rem',
          zIndex: 100
        }}
        className="admin-desktop-sidebar"
      >
        <div>
          {/* Brand */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '2.5rem' }}>
            <img src={LOGO_URL} alt="Electrical Solutions" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
                ELECTRICAL <span style={{ color: 'var(--amber-primary)' }}>SOLUTIONS</span>
              </div>
              <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                Console de Gestion
              </div>
            </div>
          </Link>

          {/* Navigation Items */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: active ? '#000000' : 'var(--text-secondary)',
                    background: active ? 'var(--amber-primary)' : 'transparent',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(37, 99, 235, 0.2)',
                color: 'var(--accent-yellow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.9rem'
              }}
            >
              {profile?.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {profile?.name || user.email}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--accent-yellow)', fontWeight: 600 }}>
                Propriétaire (Owner)
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link to="/" className="btn-glass" style={{ flex: 1, height: '36px', fontSize: '0.78rem', justifyContent: 'center' }}>
              Voir site
            </Link>
            <button
              onClick={logout}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(239, 68, 68, 0.15)',
                color: '#ef4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="Déconnexion"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main
        style={{
          flex: 1,
          minWidth: 0,
          padding: '1.5rem',
          paddingBottom: 'calc(var(--bottom-bar-height) + 2rem)'
        }}
        className="admin-main-container"
      >
        <Outlet />
      </main>

      {/* Mobile-First Bottom Tab Bar for Admin */}
      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: 'var(--bottom-bar-height)',
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 950,
          paddingBottom: 'env(safe-area-inset-bottom, 0px)'
        }}
        className="admin-mobile-tab-bar"
      >
        <Link
          to="/admin/dashboard"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.72rem',
            color: location.pathname === '/admin/dashboard' ? 'var(--site-blue)' : 'var(--text-secondary)'
          }}
        >
          <LayoutDashboard size={20} />
          <span>Tableau</span>
        </Link>

        <Link
          to="/admin/requests"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.72rem',
            color: location.pathname === '/admin/requests' ? 'var(--site-blue)' : 'var(--text-secondary)'
          }}
        >
          <Inbox size={20} />
          <span>Devis</span>
        </Link>

        <Link
          to="/admin/catalog"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.72rem',
            color: location.pathname === '/admin/catalog' ? 'var(--accent-yellow)' : 'var(--text-secondary)'
          }}
        >
          <ShoppingBag size={20} />
          <span>Catalogue</span>
        </Link>

        <Link
          to="/admin/promotions"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.72rem',
            color: location.pathname === '/admin/promotions' ? 'var(--accent-yellow)' : 'var(--text-secondary)'
          }}
        >
          <Megaphone size={20} />
          <span>Promos</span>
        </Link>

        <Link
          to="/admin/settings"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.72rem',
            color: location.pathname === '/admin/settings' ? 'var(--accent-yellow)' : 'var(--text-secondary)'
          }}
        >
          <Sliders size={20} />
          <span>Réglages</span>
        </Link>

        <button
          onClick={logout}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.72rem',
            color: '#ef4444'
          }}
        >
          <LogOut size={20} />
          <span>Sortir</span>
        </button>
      </nav>

      <style>{`
        @media (min-width: 1024px) {
          .admin-desktop-sidebar { display: flex !important; }
          .admin-mobile-tab-bar { display: none !important; }
          .admin-main-container {
            padding: 2.5rem !important;
            padding-bottom: 2.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
