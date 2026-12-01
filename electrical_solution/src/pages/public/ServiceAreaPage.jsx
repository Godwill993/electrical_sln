import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, CheckCircle, Phone, ArrowRight } from 'lucide-react';
import { CITIES_SERVED } from '../../lib/constants';
import { useSettings } from '../../context/SettingsContext';
import { Link } from 'react-router-dom';
import { getServiceImage } from '../../assets';
import { ScrollReveal } from '../../components/common/MotionPrimitives';

export default function ServiceAreaPage() {
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const isFr = i18n.language.startsWith('fr');

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container">
        <ScrollReveal direction="up">
          <div
            className="craft-card"
            style={{
              padding: '2.25rem 2rem',
              marginBottom: '3rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '2rem',
              alignItems: 'center'
            }}
          >
            <div>
              <div className="badge-status badge-amber" style={{ marginBottom: '1rem' }}>
                <MapPin size={14} color="var(--site-blue)" />
                <span>{isFr ? 'Villes desservies' : 'Areas we serve'}</span>
              </div>
              <h1 style={{ marginBottom: '0.85rem' }}>{t('nav.areas')}</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                {isFr
                  ? 'Nous intervenons dans plusieurs villes du Cameroun. Contactez-nous pour vérifier si nous pouvons nous déplacer dans votre secteur.'
                  : 'We work in several towns across Cameroon. Contact us to check whether we can visit your area.'}
              </p>
            </div>
            <div style={{ height: '210px', borderRadius: '18px', overflow: 'hidden', border: '3px solid #ffffff', boxShadow: 'var(--shadow-raised)' }}>
              <img
                src={getServiceImage('electrical-repairs')}
                alt={isFr ? 'Intervention sur un tableau électrique' : 'Electrical panel repair work'}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Cities Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.75rem',
            marginBottom: '4rem'
          }}
        >
          {CITIES_SERVED.map((city) => (
            <div
              key={city.name}
              className="glass-card"
              style={{
                padding: '2rem 1.75rem',
                border: city.headquarters ? '1px solid rgba(37, 99, 235, 0.4)' : '1px solid var(--border-subtle)',
                position: 'relative'
              }}
            >
              {city.headquarters && (
                <span
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(37, 99, 235, 0.15)',
                    color: 'var(--accent-yellow)',
                    border: '1px solid rgba(37, 99, 235, 0.35)',
                    padding: '0.2rem 0.65rem',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.72rem',
                    fontWeight: 700
                  }}
                >
                  {isFr ? 'Notre base' : 'Our base'}
                </span>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(0, 229, 255, 0.12)',
                    color: 'var(--accent-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.3rem' }}>{city.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {isFr ? `Région : ${city.region}` : `Region: ${city.region}`}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-yellow)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  {isFr ? 'Quartiers :' : 'Areas:'}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {city.areas.map((area, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-pill)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        fontSize: '0.8rem',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle size={14} />
                  <span>{isFr ? 'Vérifiez notre disponibilité' : 'Check our availability'}</span>
                </span>
                <Link to="/contact#quote" style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                  {isFr ? 'Nous contacter →' : 'Contact us →'}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Ask about travel outside the listed areas */}
        <div className="glass-card" style={{ padding: '2.5rem', textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
          <h3 style={{ marginBottom: '0.75rem' }}>
            {isFr ? 'Votre ville n’est pas listée ?' : 'Your locality is not listed?'}
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
            {isFr
              ? 'Pour un chantier dans une autre région, envoyez-nous votre ville et une description des travaux. Nous vous confirmerons si un déplacement est possible.'
              : 'Tell us where you are and what work you need. We will confirm whether a visit to your area is possible.'}
          </p>
          <a href={`tel:${settings.phone}`} className="btn-primary" style={{ padding: '0 2rem' }}>
            <Phone size={18} />
            <span>{isFr ? `Appeler (${settings.phone})` : `Call (${settings.phone})`}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
