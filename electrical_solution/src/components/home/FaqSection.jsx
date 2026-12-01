import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../lib/constants';
import { ScrollReveal } from '../common/MotionPrimitives';

export default function FaqSection() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section style={{ padding: '5rem 0' }}>
      <div className="container">
        <ScrollReveal direction="up">
          <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
            <div className="badge-status badge-amber" style={{ marginBottom: '0.75rem' }}>
              <span>FAQ</span>
            </div>
            <h2 style={{ marginBottom: '0.5rem' }}>{t('faq.title')}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {t('faq.subtitle')}
            </p>
          </div>
        </ScrollReveal>

        <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const q = isFr ? faq.question_fr : faq.question_en;
            const a = isFr ? faq.answer_fr : faq.answer_en;

            return (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.05}>
                <div
                  className="craft-card"
                  style={{
                    borderRadius: '20px',
                    overflow: 'hidden',
                    border: isOpen
                      ? '1px solid var(--border-gold-hover)'
                      : '1px solid var(--border-hairline)'
                  }}
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '1.15rem 1.4rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      gap: '1rem',
                      color: isOpen ? 'var(--site-blue)' : 'var(--text-primary)',
                      fontWeight: 700,
                      fontSize: '0.96rem',
                      background: isOpen ? 'rgba(212, 167, 53, 0.08)' : 'transparent'
                    }}
                  >
                    <span>{q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.22s var(--ease-craft)',
                        color: isOpen ? 'var(--site-gold-hover)' : 'var(--text-muted)',
                        flexShrink: 0
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 1.4rem 1.3rem 1.4rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.9rem',
                        lineHeight: 1.65,
                        borderTop: '1px solid var(--border-hairline)',
                        paddingTop: '1rem'
                      }}
                    >
                      {a}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
