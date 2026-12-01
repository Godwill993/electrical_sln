import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home,
  DoorOpen,
  ArrowUpDown,
  Sun,
  Zap,
  ShieldAlert,
  Wind,
  Wifi,
  Cpu,
  CloudLightning,
  AlertOctagon,
  ArrowRight,
  Check
} from 'lucide-react';
import { SERVICES } from '../../lib/constants';
import { getServiceImage } from '../../assets';
import { ScrollReveal } from '../common/MotionPrimitives';

const iconMap = {
  Home,
  DoorOpen,
  ArrowUpDown,
  Sun,
  Zap,
  ShieldAlert,
  Wind,
  Wifi,
  Cpu,
  CloudLightning,
  AlertOctagon
};

const SERVICE_META = {
  'house-wiring': { standard: 'LIGHTS • SOCKETS • WIRING', rating: 'Homes • Renovations', brands: 'Installation • Repairs' },
  'generator-power': { standard: 'BACKUP GENERATORS', rating: 'Power during outages', brands: 'Connections • Changeover' },
  'cctv-surveillance': { standard: 'SECURITY CAMERAS', rating: 'Live view • Recordings', brands: 'Home • Business' },
  'electric-gates': { standard: 'ELECTRIC GATES', rating: 'Motors • Safety sensors', brands: 'Installation • Repairs' },
  'lifts-elevators': { standard: 'LIFTS & ELEVATORS', rating: 'Power • Electrical controls', brands: 'Connections • Fault checks' },
  'air-conditioning': { standard: 'AIR CONDITIONING', rating: 'Home • Business', brands: 'Installation • Repairs' },
  'networking-structured-cabling': { standard: 'INTERNET & WI-FI', rating: 'Homes • Offices', brands: 'Cables • Routers' },
  'industrial-board-appliance-repair': { standard: 'MOTORS & PUMPS', rating: 'Electrical fault checks', brands: 'Repairs • Maintenance' },
  'lightning-surge-protection': { standard: 'LIGHTNING PROTECTION', rating: 'Building • Electrical panel', brands: 'Advice • Installation' },
  'emergency-troubleshooting': { standard: 'ELECTRICAL PROBLEMS', rating: 'Fault checks • Repairs', brands: 'Contact us for help' }
};

export default function ServicesBento() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');

  return (
    <section style={{ padding: '4.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
            <div className="badge-status badge-amber" style={{ marginBottom: '0.85rem' }}>
              <span>{isFr ? 'Électricité, sécurité & accès' : 'Electrical, security & access systems'}</span>
            </div>
            <h2 style={{ marginBottom: '0.75rem', fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}>
              {isFr ? 'Électricité, caméras, portails & ascenseurs' : 'Electrical work, cameras, gates & lifts'}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
              {isFr
                ? 'Installations et dépannages électriques, vidéosurveillance, portails motorisés et travaux électriques pour ascenseurs et monte-charges.'
                : 'Electrical installations and repairs, security cameras, electric gates and electrical work for lifts and elevators.'}
            </p>
          </div>
        </ScrollReveal>

        {/* Bento Grid Layout */}
        <div className="bento-grid">
          {SERVICES.map((srv, index) => {
            const Icon = iconMap[srv.icon] || Zap;
            const meta = SERVICE_META[srv.slug] || {
              standard: isFr ? 'INSTALLATION ÉLECTRIQUE' : 'ELECTRICAL WORK',
              rating: isFr ? 'Maisons • Entreprises' : 'Homes • Businesses',
              brands: isFr ? 'Conseils • Installation' : 'Advice • Installation'
            };
            const isLarge = ['house-wiring', 'cctv-surveillance', 'electric-gates', 'lifts-elevators'].includes(srv.id);
            const serviceImage = getServiceImage(srv.id);

            return (
              <ScrollReveal
                key={srv.slug}
                direction="up"
                delay={Math.min(index * 0.05, 0.3)}
                className={isLarge ? 'bento-span-2' : ''}
                style={{ display: 'flex' }}
              >
                <div
                  className="craft-card"
                  style={{
                    width: '100%',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: 'var(--bg-surface)'
                  }}
                >
                  {/* Visual Header Strip using real field photos */}
                  <div
                    style={{
                      position: 'relative',
                      height: isLarge ? '170px' : '130px',
                      overflow: 'hidden',
                      borderBottom: '1px solid var(--border-hairline)',
                      background: 'var(--navy-900)'
                    }}
                  >
                    {serviceImage ? (
                      <img
                        src={serviceImage}
                        alt={isFr ? srv.titleFr : srv.titleEn}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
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
                        background: 'linear-gradient(180deg, rgba(17, 37, 74, 0.1) 0%, rgba(17, 37, 74, 0.72) 100%)'
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '0.85rem',
                        left: '1.25rem',
                        right: '1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem'
                      }}
                    >
                      <div
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '10px',
                          background: 'var(--site-blue)',
                          border: '1px solid rgba(212, 167, 53, 0.55)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--site-gold-light)'
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '0.25rem 0.6rem',
                          borderRadius: '6px',
                          background: 'rgba(17, 37, 74, 0.85)',
                          border: '1px solid rgba(212, 167, 53, 0.5)',
                          color: 'var(--site-gold-light)'
                        }}
                      >
                        {meta.standard}
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: '1.65rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: isLarge ? '1.3rem' : '1.12rem', marginBottom: '0.4rem', color: 'var(--text-primary)' }}>
                        {isFr ? srv.titleFr : srv.titleEn}
                      </h3>

                      <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--site-blue)', fontWeight: 700, marginBottom: '0.75rem' }}>
                        {meta.rating} • {meta.brands}
                      </div>

                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                        {isFr ? srv.shortDescFr : srv.shortDescEn}
                      </p>

                      {isLarge && (
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '0.5rem',
                            marginBottom: '1.35rem',
                            padding: '0.75rem',
                            borderRadius: '12px',
                            background: 'var(--navy-950)',
                            border: '1px solid var(--border-subtle)'
                          }}
                        >
                          {srv.highlights.slice(0, 3).map((hl, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                              <Check size={13} color="var(--signal-green)" style={{ flexShrink: 0 }} />
                              <span>{hl}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Footer action link */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '0.95rem',
                        borderTop: '1px solid var(--border-subtle)'
                      }}
                    >
                      <Link
                        to={`/services/${srv.slug}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--site-blue)',
                          fontSize: '0.85rem',
                          fontWeight: 700
                        }}
                      >
                        <span>{t('services.exploreDetails')}</span>
                        <ArrowRight size={14} color="var(--site-gold)" />
                      </Link>

                      <Link
                        to={`/contact?service=${srv.id}#quote`}
                        style={{
                          fontSize: '0.78rem',
                          color: 'var(--site-gold-hover)',
                          fontWeight: 700,
                          textDecoration: 'underline'
                        }}
                      >
                        {isFr ? 'Devis direct' : 'Quick quote'}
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
