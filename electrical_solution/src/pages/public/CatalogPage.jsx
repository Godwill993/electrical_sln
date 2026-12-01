import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import { SAMPLE_CATALOG_ITEMS, CATEGORIES } from '../../lib/constants';
import { getWhatsAppLink } from '../../lib/imageUtils';
import { useSettings } from '../../context/SettingsContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

export default function CatalogPage() {
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const isFr = i18n.language.startsWith('fr');

  const [items, setItems] = useState(SAMPLE_CATALOG_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      // Check localStorage for any items added via admin
      const local = localStorage.getItem('es_catalog_items');
      if (local) {
        try {
          const parsed = JSON.parse(local);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setItems(parsed);
          }
        } catch (error) {
          console.error('Could not load saved catalog items:', error);
        }
      }
      return;
    }

    async function loadCatalog() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('catalog_items')
          .select('*')
          .eq('visible', true)
          .order('featured', { ascending: false });

        if (error) throw error;
        setItems(data || []);
      } catch (err) {
        console.warn('Catalog load note:', err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCatalog();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const title = (isFr ? item.title_fr : item.title_en) || '';
      const matchesSearch =
        title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category_id?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'all' || item.category_id === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [items, searchQuery, selectedCategory, isFr]);

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
          <div className="electric-glow-badge" style={{ marginBottom: '1rem' }}>
            <ShoppingBag size={14} color="#2563eb" />
            <span>{isFr ? 'Équipements pour vos projets' : 'Equipment for your project'}</span>
          </div>
          <h1 style={{ marginBottom: '1rem' }}>{t('catalog.title')}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            {t('catalog.subtitle')}
          </p>
        </div>

        {/* Search Bar */}
        <div style={{ maxWidth: '560px', margin: '0 auto 2rem auto', position: 'relative' }}>
          <Search
            size={18}
            color="var(--accent-cyan)"
            style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            placeholder={t('catalog.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{
              paddingLeft: '48px',
              height: '50px',
              borderRadius: 'var(--radius-pill)',
              width: '100%',
              fontSize: '0.95rem'
            }}
          />
        </div>

        {/* Category Chips */}
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            overflowX: 'auto',
            paddingBottom: '1rem',
            marginBottom: '2.5rem',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={selectedCategory === cat.id ? 'btn-primary' : 'btn-glass'}
              style={{
                height: '40px',
                fontSize: '0.85rem',
                whiteSpace: 'nowrap',
                padding: '0 1.25rem'
              }}
            >
              {isFr ? cat.name_fr : cat.name_en}
            </button>
          ))}
        </div>

        {/* 2-Column Mobile Image Grid */}
        {filteredItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-secondary)' }}>
            <p style={{ fontSize: '1.1rem' }}>
              {loading
                ? (isFr ? 'Chargement du catalogue…' : 'Loading the catalog…')
                : items.length === 0
                  ? (isFr ? 'Aucun article disponible pour le moment.' : 'No items are available yet.')
                  : (isFr ? 'Aucun article ne correspond à votre recherche.' : 'No items match your search.')}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="btn-glass"
              style={{ marginTop: '1rem' }}
            >
              <span>{isFr ? 'Réinitialiser les filtres' : 'Reset filters'}</span>
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem'
            }}
            className="catalog-page-grid"
          >
            {filteredItems.map((item) => {
              const title = isFr ? item.title_fr : item.title_en;
              const waUrl = getWhatsAppLink(
                settings.whatsapp_raw || settings.whatsapp,
                `Bonjour Electrical Solutions, je suis intéressé par : ${title} (${window.location.origin}/catalog/${item.slug})`
              );
              const coverImg = item.images?.[0] || item.image_url;

              return (
                <div
                  key={item.id}
                  className="glass-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-lg)'
                  }}
                >
                  {/* Image */}
                  <div style={{ position: 'relative', paddingTop: '75%', background: '#0a101d', overflow: 'hidden' }}>
                    {coverImg ? (
                      <img
                        src={coverImg}
                        alt={title}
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
                    ) : (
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
                    {item.badge && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '8px',
                          left: '8px',
                          background: 'rgba(7, 11, 20, 0.85)',
                          backdropFilter: 'blur(6px)',
                          color: 'var(--accent-yellow)',
                          border: '1px solid rgba(37, 99, 235, 0.3)',
                          padding: '0.2rem 0.5rem',
                          borderRadius: 'var(--radius-pill)',
                          fontSize: '0.7rem',
                          fontWeight: 700
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div
                    style={{
                      padding: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-cyan)', textTransform: 'uppercase' }}>
                        {item.category_name || item.category_id}
                      </span>
                      <Link
                        to={`/catalog/${item.slug}`}
                        style={{
                          display: 'block',
                          fontSize: '0.98rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          marginTop: '0.35rem',
                          marginBottom: '0.5rem',
                          lineHeight: 1.35
                        }}
                      >
                        {title}
                      </Link>

                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp"
                        style={{ height: '40px', fontSize: '0.82rem', justifyContent: 'center' }}
                      >
                        <MessageCircle size={15} />
                        <span>WhatsApp</span>
                      </a>
                      <Link
                        to={`/catalog/${item.slug}`}
                        className="btn-glass"
                        style={{ height: '38px', fontSize: '0.8rem', justifyContent: 'center' }}
                      >
                        <span>{t('catalog.viewDetails')}</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .catalog-page-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}
