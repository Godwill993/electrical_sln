import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star } from 'lucide-react';
import { REVIEWS } from '../../lib/constants';
import { ScrollReveal } from '../common/MotionPrimitives';

export default function ReviewsSection() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');

  return (
    <section
      style={{
        padding: '5rem 0',
        background: 'var(--navy-900)',
        borderTop: '1px solid var(--border-hairline)',
        borderBottom: '1px solid var(--border-hairline)'
      }}
    >
      <div className="container">
        <ScrollReveal direction="up">
          <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
            <div className="badge-status badge-amber" style={{ marginBottom: '0.75rem' }}>
              <span>{isFr ? 'Témoignages clients' : 'Client feedback'}</span>
            </div>
            <h2 style={{ marginBottom: '0.5rem' }}>{t('reviews.title')}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {t('reviews.subtitle')}
            </p>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {REVIEWS.map((rev, idx) => (
            <ScrollReveal key={rev.id} direction="up" delay={idx * 0.08} style={{ display: 'flex' }}>
              <div
                className="craft-card"
                style={{
                  width: '100%',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={15} fill="var(--site-gold)" color="var(--site-gold)" />
                    ))}
                  </div>

                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.92rem',
                      lineHeight: 1.65,
                      marginBottom: '1.5rem',
                      maxWidth: 'none'
                    }}
                  >
                    {isFr ? rev.text_fr : rev.text_en}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-hairline)'
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--site-blue)',
                      border: '2px solid var(--site-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      flexShrink: 0
                    }}
                  >
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                      {rev.author}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '1px' }}>
                      {isFr ? rev.role_fr : rev.role_en}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
