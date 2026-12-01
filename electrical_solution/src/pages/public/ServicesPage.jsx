import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { SERVICES, SERVICE_CATEGORIES } from '../../lib/constants';
import { getServiceImage } from '../../assets';
import { ScrollReveal } from '../../components/common/MotionPrimitives';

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

export default function ServicesPage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredServices =
    selectedCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 3rem auto' }}>
          <div className="electric-glow-badge" style={{ marginBottom: '1rem' }}>
            <span>{isFr ? 'Des services expliqués simplement' : 'Services explained simply'}</span>
          </div>
          <h1 style={{ marginBottom: '1rem' }}>{t('services.sectionTitle')}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            {t('services.sectionSubtitle')}
          </p>

          {/* Grouping Filters: Homes / Businesses / Emergency */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '0.65rem',
              flexWrap: 'wrap',
              marginTop: '2rem'
            }}
          >
            <button
              onClick={() => setSelectedCategory('all')}
              className={selectedCategory === 'all' ? 'btn-primary' : 'btn-glass'}
              style={{ height: '42px', fontSize: '0.88rem' }}
            >
              {isFr ? 'Tous nos services' : 'All Services'}
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={selectedCategory === cat.id ? 'btn-primary' : 'btn-glass'}
                style={{ height: '42px', fontSize: '0.88rem' }}
              >
                {isFr ? cat.labelFr : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}
        >
          {filteredServices.map((srv, idx) => {
            const Icon = iconMap[srv.icon] || Zap;
            const title = isFr ? srv.titleFr : srv.titleEn;
            const desc = isFr ? srv.shortDescFr : srv.shortDescEn;
            const serviceImage = getServiceImage(srv.id);

            return (
              <ScrollReveal key={srv.slug} direction="up" delay={Math.min(idx * 0.05, 0.25)} style={{ display: 'flex' }}>
                <div
                  className="craft-card"
                  style={{
                    width: '100%',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ height: '165px', position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--border-hairline)' }}>
                      {serviceImage ? (
                        <img
                          src={serviceImage}
                          alt={title}
                          loading="lazy"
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
                          <Icon size={48} />
                        </div>
                      )}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(180deg, transparent 35%, rgba(17, 37, 74, 0.72) 100%)'
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '0.85rem',
                          left: '1.25rem',
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          background: 'var(--site-blue)',
                          border: '1px solid rgba(212, 167, 53, 0.55)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--site-gold-light)'
                        }}
                      >
                        <Icon size={21} />
                      </div>
                    </div>

                    <div style={{ padding: '1.65rem 1.75rem 0 1.75rem' }}>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.65rem', color: 'var(--text-primary)' }}>
                        {title}
                      </h3>

                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                        {desc}
                      </p>

                      {/* Highlights list */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        {srv.highlights.slice(0, 3).map((hl, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            <CheckCircle2 size={15} color="var(--site-gold-hover)" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', padding: '0 1.75rem 1.75rem 1.75rem' }}>
                    <Link
                      to={`/services/${srv.slug}`}
                      className="btn-secondary"
                      style={{ flex: 1, justifyContent: 'center', height: '44px', fontSize: '0.88rem' }}
                    >
                      <span>{t('services.exploreDetails')}</span>
                      <ArrowRight size={15} />
                    </Link>
                    <Link
                      to={`/contact?service=${srv.id}#quote`}
                      className="btn-primary"
                      style={{ height: '44px', fontSize: '0.88rem' }}
                    >
                      <span>Devis</span>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
