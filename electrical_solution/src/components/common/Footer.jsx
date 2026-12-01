import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { SERVICES } from '../../lib/constants';
import { LOGO_URL } from '../../assets';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const isFr = i18n.language.startsWith('fr');

  return (
    <footer
      style={{
        background: 'linear-gradient(160deg, #002e8a 0%, #091d4a 100%)',
        color: '#ffffff',
        borderTop: '3px solid var(--site-gold)',
        paddingTop: '3.75rem',
        paddingBottom: '2.5rem',
        marginTop: '4rem',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2.5rem',
            marginBottom: '3rem'
          }}
        >
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <img
                src={LOGO_URL}
                alt="Electrical Solutions"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid var(--site-gold)',
                  flexShrink: 0
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  letterSpacing: '-0.02em',
                  color: '#ffffff'
                }}
              >
                ELECTRICAL <span style={{ color: 'var(--site-gold-light)' }}>SOLUTIONS</span>
              </span>
            </div>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
              {isFr
                ? 'Travaux et installations électriques, vidéosurveillance, portails motorisés et équipements de levage au Cameroun.'
                : 'Electrical installation and repairs, security cameras, electric gates and lift electrical services in Cameroon.'}
            </p>
          </div>

          {/* Key Services */}
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--site-gold-light)', marginBottom: '1.25rem' }}>
              {t('footer.services')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {SERVICES.slice(0, 6).map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '0.85rem',
                    transition: 'color 0.15s ease'
                  }}
                >
                  {isFr ? service.titleFr : service.titleEn}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--site-gold-light)', marginBottom: '1.25rem' }}>
              {t('footer.quickLinks')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Link to="/catalog" style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.85rem' }}>
                {t('nav.catalog')}
              </Link>
              <Link to="/projects" style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.85rem' }}>
                {t('nav.projects')}
              </Link>
              <Link to="/areas" style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.85rem' }}>
                {t('nav.areas')}
              </Link>
              <Link to="/blog" style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.85rem' }}>
                Guides Techniques & Sécurité
              </Link>
              <Link to="/contact#quote" style={{ color: 'var(--site-gold-light)', fontSize: '0.85rem', fontWeight: 700 }}>
                {t('nav.getQuote')} →
              </Link>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--site-gold-light)', marginBottom: '1.25rem' }}>
              {t('footer.contact')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.82)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={16} color="var(--site-gold-light)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{settings.address}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={16} color="var(--site-gold-light)" style={{ flexShrink: 0 }} />
                <a href={`tel:${settings.phone}`} className="font-mono" style={{ color: '#ffffff', fontWeight: 700 }}>
                  {settings.phone}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={16} color="var(--site-gold-light)" style={{ flexShrink: 0 }} />
                <a href={`mailto:${settings.email}`} style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                  {settings.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Clock size={16} color="#34d399" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{settings.working_hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            paddingTop: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8rem',
            color: 'rgba(255, 255, 255, 0.68)'
          }}
        >
          <div>
            © {new Date().getFullYear()} {settings.company_name}. Siège principal à Yaoundé, Cameroun.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Link to="/admin/login" style={{ color: 'rgba(255, 255, 255, 0.78)', textDecoration: 'underline' }}>
              {t('nav.admin')}
            </Link>
            <span>Yaoundé • Douala • Bafoussam • Kribi • Limbe</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
