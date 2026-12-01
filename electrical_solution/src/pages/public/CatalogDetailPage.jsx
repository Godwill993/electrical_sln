import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle, ArrowLeft, Shield, CheckCircle2, ZoomIn, X } from 'lucide-react';
import { SAMPLE_CATALOG_ITEMS } from '../../lib/constants';
import { useSettings } from '../../context/SettingsContext';
import { getWhatsAppLink } from '../../lib/imageUtils';
import { trackItemView, supabase, isSupabaseConfigured } from '../../lib/supabase';

export default function CatalogDetailPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const isFr = i18n.language.startsWith('fr');

  const [item, setItem] = useState(() => {
    return SAMPLE_CATALOG_ITEMS.find((i) => i.slug === slug);
  });
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    // If not found in sample or configured in Supabase, load dynamically
    if (isSupabaseConfigured()) {
      supabase
        .from('catalog_items')
        .select('*')
        .eq('slug', slug)
        .maybeSingle()
        .then(({ data }) => {
          if (data) setItem(data);
        });
    }

    if (item) {
      trackItemView(item.id, item.slug);
    }
  }, [slug]);

  if (!item) {
    return <Navigate to="/catalog" replace />;
  }

  const title = isFr ? item.title_fr : item.title_en;
  const desc = isFr ? item.description_fr : item.description_en;
  const images = [
    ...(Array.isArray(item.images) ? item.images : []),
    ...(item.image_url ? [item.image_url] : [])
  ].filter(Boolean);

  const waOrderUrl = getWhatsAppLink(
    settings.whatsapp_raw || settings.whatsapp,
    `Bonjour Electrical Solutions, je suis intéressé par : ${title} (${window.location.href}). Quel est le délai de livraison et les modalités d'installation ?`
  );

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container">
        {/* Back Link */}
        <Link
          to="/catalog"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            marginBottom: '2rem'
          }}
        >
          <ArrowLeft size={16} />
          <span>{t('catalog.backToCatalog')}</span>
        </Link>

        {/* Product Details Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'flex-start'
          }}
        >
          {/* Gallery View */}
          <div>
            {/* Main Active Image with Zoom Trigger */}
            <div
              style={{
                position: 'relative',
                paddingTop: '80%',
                background: '#0a101d',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                marginBottom: '1rem',
                cursor: images.length ? 'zoom-in' : 'default'
              }}
              onClick={() => images.length && setZoomOpen(true)}
            >
              {images.length > 0 ? (
                <img
                  src={images[activeImgIndex]}
                  alt={title}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <div
                  aria-label={isFr ? 'Aucune photo du produit' : 'No product photo available'}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem'
                  }}
                >
                  {isFr ? 'Photo non disponible' : 'Photo unavailable'}
                </div>
              )}
              {images.length > 0 && <button
                type="button"
                aria-label="Zoom image"
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(7, 11, 20, 0.75)',
                  backdropFilter: 'blur(8px)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ZoomIn size={18} />
              </button>}
            </div>

            {/* Thumbnail Row */}
            {images.length > 1 && (
              <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto' }}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImgIndex(i)}
                    style={{
                      width: '70px',
                      height: '70px',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: activeImgIndex === i ? '2px solid var(--accent-yellow)' : '1px solid var(--border-subtle)',
                      opacity: activeImgIndex === i ? 1 : 0.6,
                      flexShrink: 0,
                      cursor: 'pointer'
                    }}
                  >
                    <img src={img} alt="thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Specs */}
          <div className="glass-card" style={{ padding: '2.5rem 2rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-cyan)', textTransform: 'uppercase' }}>
              {item.category_name || item.category_id}
            </span>

            <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', margin: '0.5rem 0 1rem 0' }}>
              {title}
            </h1>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '2rem' }}>
              {desc}
            </p>

            {/* Order Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2.5rem' }}>
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                style={{ height: '50px', fontSize: '1rem', justifyContent: 'center' }}
              >
                <MessageCircle size={20} />
                <span>{t('catalog.chatWhatsApp')}</span>
              </a>

              <a
                href={`tel:${settings.phone}`}
                className="btn-glass"
                style={{ height: '48px', fontSize: '0.95rem', justifyContent: 'center' }}
              >
                <Phone size={18} color="#2563eb" />
                <span>{t('catalog.callToOrder')} ({settings.phone})</span>
              </a>
            </div>

            {/* Technical Specs Table */}
            {item.specs && (
              <div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                  {t('catalog.specs')}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'rgba(255, 255, 255, 0.02)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                  {Object.entries(item.specs).map(([key, value]) => (
                    <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', padding: '0.4rem 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{key}</span>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-Screen Zoom Modal */}
      {zoomOpen && images.length > 0 && (
        <div
          onClick={() => setZoomOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(7, 11, 20, 0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <button
            onClick={() => setZoomOpen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              color: '#ffffff',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={24} />
          </button>
          <img
            src={images[activeImgIndex]}
            alt="zoom view"
            style={{
              maxWidth: '90vw',
              maxHeight: '90vh',
              objectFit: 'contain',
              borderRadius: 'var(--radius-lg)'
            }}
          />
        </div>
      )}
    </div>
  );
}
