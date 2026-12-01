import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Menu, X, ShieldAlert, Globe, ArrowRight } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { LOGO_URL } from '../../assets';

function BrandLogo() {
  return (
    <img
      src={LOGO_URL}
      alt="Electrical Solutions"
      style={{
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        objectFit: 'cover',
        flexShrink: 0,
        boxShadow: 'var(--shadow-inset-top)'
      }}
    />
  );
}

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isFr = i18n.language?.startsWith('fr');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleLanguage = () => {
    const nextLang = isFr ? 'en' : 'fr';
    i18n.changeLanguage(nextLang);
  };

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/services', label: t('nav.services') },
    { to: '/catalog', label: t('nav.catalog') },
    { to: '/projects', label: t('nav.projects') },
    { to: '/areas', label: t('nav.areas') },
    { to: '/contact', label: t('nav.contact') }
  ];

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          height: 'var(--nav-height)',
          background: scrolled ? 'rgba(255, 255, 255, 0.96)' : 'var(--navy-950)',
          borderBottom: '1px solid var(--border-hairline)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'background var(--duration-norm) ease',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Brand Logo & Name */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              textDecoration: 'none'
            }}
          >
            <BrandLogo />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  lineHeight: 1.15
                }}
              >
                ELECTRICAL <span style={{ color: 'var(--accent-amber)' }}>SOLUTIONS</span>
              </div>
              <div
                style={{
                  fontSize: '0.62rem',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  fontWeight: 600
                }}
              >
                Génie Électrique • Cameroun
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '1.5rem'
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: active ? 700 : 500,
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                    position: 'relative',
                    transition: 'color var(--duration-fast) ease',
                    padding: '0.35rem 0'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-blue)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = active ? 'var(--text-primary)' : 'var(--text-secondary)')}
                >
                  {link.label}
                  {active && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        height: '2px',
                        background: 'var(--accent-amber)',
                        borderRadius: '1px'
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            {/* Desktop Direct Call */}
            <a
              href={`tel:${settings.phone}`}
              className="desktop-call-btn"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '0.4rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-hairline)'
              }}
            >
              <Phone size={14} color="var(--accent-amber)" />
              <span className="font-mono">{settings.phone}</span>
            </a>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              aria-label="Toggle language"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '0.35rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--text-primary)',
                fontWeight: 700,
                fontSize: '0.78rem',
                minHeight: '38px'
              }}
            >
              <Globe size={13} color="var(--text-muted)" />
              <span>{isFr ? 'FR' : 'EN'}</span>
            </button>

            {/* Desktop Quote Button */}
            <Link
              to="/contact#quote"
              className="btn-primary desktop-quote-btn"
              style={{
                display: 'none',
                height: '38px',
                padding: '0 1.15rem',
                fontSize: '0.85rem'
              }}
            >
              <span>{t('nav.getQuote')}</span>
            </Link>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
              className="mobile-menu-trigger"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--text-primary)'
              }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 'var(--nav-height)',
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999,
            background: 'var(--navy-950)',
            borderTop: '1px solid var(--border-hairline)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflowY: 'auto'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                    background: active ? 'var(--navy-850)' : 'transparent',
                    borderLeft: active ? '3px solid var(--accent-amber)' : '3px solid transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{link.label}</span>
                  <ArrowRight size={14} color="var(--text-muted)" />
                </Link>
              );
            })}

            <div style={{ height: '1px', background: 'var(--border-hairline)', margin: '0.85rem 0' }} />

            <Link
              to="/admin/login"
              style={{
                padding: '0.65rem 1rem',
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <ShieldAlert size={15} />
              <span>{t('nav.admin')}</span>
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '1.5rem' }}>
            <Link
              to="/contact#quote"
              className="btn-primary"
              style={{ width: '100%', height: '46px', justifyContent: 'center' }}
            >
              {t('nav.getQuote')}
            </Link>
            <a
              href={`tel:${settings.emergency_phone || settings.phone}`}
              className="btn-secondary"
              style={{ width: '100%', height: '46px', justifyContent: 'center' }}
            >
              <Phone size={15} color="var(--accent-amber)" />
              <span>{isFr ? 'Appeler' : 'Call'} : {settings.phone}</span>
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav { display: flex !important; }
          .desktop-call-btn { display: inline-flex !important; }
          .desktop-quote-btn { display: inline-flex !important; }
          .mobile-menu-trigger { display: none !important; }
        }
      `}</style>
    </>
  );
}
