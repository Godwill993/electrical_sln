import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SAMPLE_CATALOG_ITEMS } from '../../lib/constants';
import { formatFCFA, getWhatsAppLink } from '../../lib/imageUtils';
import { useSettings } from '../../context/SettingsContext';
import { ScrollReveal } from '../common/MotionPrimitives';

export default function FeaturedCatalog() {
  const { i18n } = useTranslation();
  const { settings } = useSettings();
  const isFr = i18n.language.startsWith('fr');

  const featuredItems = SAMPLE_CATALOG_ITEMS.filter((item) => item.featured).slice(0, 6);

  return (
    <section style={{ padding: '4.5rem 0', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Header */}
        <ScrollReveal direction="up">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
            <div>
              <div className="badge-status badge-amber" style={{ marginBottom: '0.75rem' }}>
                <span>{isFr ? 'Dépôt & Distribution' : 'Equipment Depot'}</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.3rem)', marginBottom: '0.5rem' }}>
                {isFr ? 'Équipements disponibles sur demande' : 'Equipment available to order'}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '640px' }}>
                {isFr
                  ? 'Contactez-nous pour vérifier la disponibilité et choisir le matériel adapté à votre projet.'
                  : 'Contact us to check availability and choose equipment that suits your project.'}
              </p>
            </div>

            <Link to="/catalog" className="btn-primary" style={{ height: '44px', fontSize: '0.85rem' }}>
              <span>{isFr ? 'Consulter tout le catalogue' : 'Browse full catalog'}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </ScrollReveal>

        {/* 2-Column Mobile, 3-Column Desktop Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {featuredItems.map((item, idx) => {
            const itemTitle = isFr ? item.title_fr : item.title_en;
            const itemImage = item.images?.[0] || item.image_url;
            const waUrl = getWhatsAppLink(
              settings.whatsapp_raw || settings.whatsapp,
              `Bonjour Electrical Solutions, je souhaite commander l'équipement : ${itemTitle} (${window.location.origin}/catalog/${item.slug})`
            );

            return (
              <ScrollReveal key={item.id} direction="up" delay={Math.min(idx * 0.06, 0.3)} style={{ display: 'flex' }}>
                <div
                  className="craft-card"
                  style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    background: 'var(--bg-surface)'
                  }}
                >
                  {/* Photo with Stock Availability Pill */}
                  <div style={{ position: 'relative', paddingTop: '65%', background: '#0b1938', overflow: 'hidden' }}>
                    {itemImage && (
                      <img
                        src={itemImage}
                        alt={itemTitle}
                        loading="lazy"
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    )}
                    {!itemImage && (
                      <div
                        aria-label={isFr ? 'Aucune photo du produit' : 'No product photo available'}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'grid',
                          placeItems: 'center',
                          color: 'var(--text-muted)',
                          fontSize: '0.85rem'
                        }}
                      >
                        {isFr ? 'Photo non disponible' : 'Photo unavailable'}
                      </div>
                    )}

                    {/* Stock pill */}
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'rgba(17, 37, 74, 0.9)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: '#ffffff',
                        padding: '0.22rem 0.6rem',
                        borderRadius: '8px',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <span className="status-led" />
                      <span>{item.stock} {isFr ? 'en stock' : 'in stock'}</span>
                    </span>

                    {item.badge && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          background: 'var(--site-gold)',
                          color: 'var(--text-primary)',
                          padding: '0.22rem 0.6rem',
                          borderRadius: '8px',
                          fontSize: '0.72rem',
                          fontWeight: 800
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Details */}
                  <div
                    style={{
                      padding: '1.35rem',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.35rem', letterSpacing: '0.04em' }}>
                        {item.category_name}
                      </div>

                      <Link
                        to={`/catalog/${item.slug}`}
                        style={{
                          display: 'block',
                          fontSize: '1rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          marginBottom: '0.65rem',
                          lineHeight: 1.35
                        }}
                      >
                        {itemTitle}
                      </Link>

                      {/* Price with tabular digits */}
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '1.22rem',
                          fontWeight: 800,
                          color: 'var(--site-blue)',
                          marginBottom: '1rem'
                        }}
                      >
                        {item.price_type === 'quote' ? (isFr ? 'Sur Devis Technique' : 'Request Quote') : formatFCFA(item.price)}
                      </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '0.5rem' }}>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp"
                        style={{ height: '40px', fontSize: '0.82rem', justifyContent: 'center' }}
                      >
                        <MessageCircle size={15} />
                        <span>{isFr ? 'Commander' : 'Order'}</span>
                      </a>

                      <Link
                        to={`/catalog/${item.slug}`}
                        className="btn-secondary"
                        style={{ height: '40px', fontSize: '0.8rem', justifyContent: 'center', padding: '0 0.75rem' }}
                      >
                        <span>{isFr ? 'Détails' : 'Details'}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
