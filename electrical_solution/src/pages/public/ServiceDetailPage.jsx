import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home,
  DoorOpen,
  ArrowUpDown,
  Zap,
  ShieldAlert,
  Wind,
  Wifi,
  Cpu,
  CloudLightning,
  AlertOctagon,
  Phone,
  MessageCircle,
  CheckCircle,
  ArrowRight,
  Shield,
  FileText
} from 'lucide-react';
import { SERVICES, SAMPLE_CATALOG_ITEMS } from '../../lib/constants';
import { useSettings } from '../../context/SettingsContext';
import { getWhatsAppLink } from '../../lib/imageUtils';
import { getServiceImage } from '../../assets';

const iconMap = {
  Home,
  DoorOpen,
  ArrowUpDown,
  Zap,
  ShieldAlert,
  Wind,
  Wifi,
  Cpu,
  CloudLightning,
  AlertOctagon
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const isFr = i18n.language.startsWith('fr');

  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = iconMap[service.icon] || Zap;
  const title = isFr ? service.titleFr : service.titleEn;
  const fullDesc = isFr ? service.fullDescFr : service.fullDescEn;
  const serviceImage = getServiceImage(service.id);

  // Related catalog items
  const relatedItems = SAMPLE_CATALOG_ITEMS.slice(0, 3);

  const whatsappUrl = getWhatsAppLink(
    settings.whatsapp_raw || settings.whatsapp,
    `Bonjour Electrical Solutions, je souhaite obtenir un devis pour le service : ${title}.`
  );

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          <Link to="/" style={{ color: 'var(--text-secondary)' }}>{t('nav.home')}</Link>
          <span>/</span>
          <Link to="/services" style={{ color: 'var(--text-secondary)' }}>{t('nav.services')}</Link>
          <span>/</span>
          <span style={{ color: 'var(--accent-yellow)', fontWeight: 600 }}>{title}</span>
        </div>

        {/* Hero Card with Field Photo */}
        <div
          className="craft-card"
          style={{
            padding: '2.5rem 2rem',
            marginBottom: '3rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            alignItems: 'center'
          }}
        >
          <div>
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '16px',
                background: 'rgba(37, 99, 235, 0.15)',
                border: '1px solid rgba(37, 99, 235, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-yellow)',
                marginBottom: '1.5rem'
              }}
            >
              <Icon size={32} />
            </div>

            <div className="electric-glow-badge" style={{ marginBottom: '1rem' }}>
              <span>Catégorie : {service.category}</span>
            </div>

            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.25rem' }}>{title}</h1>

            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2.5rem' }}>
              {fullDesc}
            </p>

            {/* CTAs with phone & WhatsApp from admin settings */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link
                to={`/contact?service=${service.id}#quote`}
                className="btn-primary"
                style={{ height: '50px', padding: '0 2rem' }}
              >
                <FileText size={18} />
                <span>{t('services.requestService')}</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                style={{ height: '50px', padding: '0 1.75rem' }}
              >
                <MessageCircle size={18} />
                <span>WhatsApp ({settings.whatsapp})</span>
              </a>

              <a
                href={`tel:${settings.phone}`}
                className="btn-secondary"
                style={{ height: '50px', padding: '0 1.5rem' }}
              >
                <Phone size={18} color="var(--site-blue)" />
                <span>{settings.phone}</span>
              </a>
            </div>
          </div>

          <div
            style={{
              height: '320px',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '4px solid #ffffff',
              boxShadow: 'var(--shadow-floating)'
            }}
          >
            {serviceImage ? (
              <img
                src={serviceImage}
                alt={title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div
                aria-hidden="true"
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--accent-yellow)',
                  background: 'linear-gradient(135deg, var(--navy-900), var(--site-blue))'
                }}
              >
                <Icon size={80} />
              </div>
            )}
          </div>
        </div>

        {/* What's Included */}
        <div className="glass-card" style={{ padding: '2.5rem 2rem', marginBottom: '3.5rem' }}>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            {t('services.includedTitle')}
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {service.highlights.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <CheckCircle size={20} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Related catalog items */}
        {relatedItems.length > 0 && (
          <div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            {t('services.relatedItems')}
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {relatedItems.map((item) => {
              const itemTitle = isFr ? item.title_fr : item.title_en;
              const waItemUrl = getWhatsAppLink(
                settings.whatsapp_raw || settings.whatsapp,
                `Bonjour Electrical Solutions, je souhaite commander : ${itemTitle} (${window.location.origin}/catalog/${item.slug})`
              );

              return (
                <div key={item.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                  <div style={{ position: 'relative', paddingTop: '65%', background: '#0a101d' }}>
                    {(item.images?.[0] || item.image_url) && (
                      <img
                        src={item.images?.[0] || item.image_url}
                        alt={itemTitle}
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    )}
                  </div>
                  <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                    <div>
                      <Link to={`/catalog/${item.slug}`} style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', display: 'block', marginBottom: '0.5rem' }}>
                        {itemTitle}
                      </Link>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link to={`/catalog/${item.slug}`} className="btn-glass" style={{ flex: 1, height: '38px', fontSize: '0.8rem', justifyContent: 'center' }}>
                        {t('catalog.viewDetails')}
                      </Link>
                      <a href={waItemUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ height: '38px', padding: '0 0.85rem' }}>
                        <MessageCircle size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        )}
      </div>
    </div>
  );
}
