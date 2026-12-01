import React from 'react';
import { useTranslation } from 'react-i18next';
import { ClipboardCheck, Cpu, Wrench, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '../common/MotionPrimitives';
import { getServiceImage } from '../../assets';

export default function HowItWorks() {
  const { i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');

  const steps = [
    {
      step: '01',
      icon: ClipboardCheck,
      titleFr: "Nous écoutons votre besoin",
      titleEn: "We listen to what you need",
      descFr: "Décrivez le problème ou le projet. Si besoin, nous convenons d’une visite pour voir l’installation.",
      descEn: "Tell us about the problem or project. If needed, we can arrange a visit to look at the installation."
    },
    {
      step: '02',
      icon: Cpu,
      titleFr: "Nous expliquons les options",
      titleEn: "We explain the options",
      descFr: "Nous vous présentons les travaux et le matériel proposés, avec un devis à examiner avant de commencer.",
      descEn: "We explain the proposed work and equipment, and share a quote for you to review before work begins."
    },
    {
      step: '03',
      icon: Wrench,
      titleFr: "Nous réalisons les travaux",
      titleEn: "We carry out the work",
      descFr: "Nous installons ou réparons les équipements convenus et vous tenons au courant de l’avancement.",
      descEn: "We install or repair the agreed equipment and keep you informed as the work progresses."
    },
    {
      step: '04',
      icon: ShieldCheck,
      titleFr: "Nous vérifions le résultat",
      titleEn: "We check the finished work",
      descFr: "Nous vérifions le fonctionnement et vous montrons les points importants à connaître.",
      descEn: "We check that the work operates as expected and show you the important things to know."
    }
  ];

  return (
    <section style={{ padding: '4.5rem 0', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <ScrollReveal direction="up">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
            <div style={{ maxWidth: '680px' }}>
              <div className="badge-status badge-amber" style={{ marginBottom: '0.75rem' }}>
                <span>{isFr ? 'Comment ça se passe' : 'What to expect'}</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.3rem)', marginBottom: '0.5rem' }}>
                {isFr ? 'Les étapes de votre projet' : 'The steps in your project'}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {isFr
                  ? 'Nous commençons par comprendre votre besoin, puis nous vous expliquons le devis et les travaux prévus.'
                  : 'We start by understanding what you need, then explain the quote and planned work.'}
              </p>
            </div>

            {/* Compact field photo preview */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.5rem 0.85rem 0.5rem 0.5rem',
                background: '#ffffff',
                borderRadius: '14px',
                border: '1px solid var(--border-hairline)',
                boxShadow: 'var(--shadow-raised)'
              }}
            >
              <img
                src={getServiceImage('electrical-repairs')}
                alt={isFr ? 'Électricien travaillant sur un tableau électrique' : 'Electrician working on an electrical panel'}
                style={{ width: '52px', height: '52px', borderRadius: '10px', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--site-blue)' }}>
                  {isFr ? 'Un projet expliqué simplement' : 'A project explained clearly'}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {isFr ? 'Du premier contact aux vérifications' : 'From first contact to final checks'}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.08} style={{ display: 'flex' }}>
                <div
                  className="craft-card"
                  style={{
                    width: '100%',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    background: 'var(--bg-surface)'
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: 800,
                      color: 'var(--site-gold)',
                      opacity: 0.45,
                      position: 'absolute',
                      top: '1.25rem',
                      right: '1.25rem'
                    }}
                  >
                    {st.step}
                  </div>

                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'rgba(0, 46, 138, 0.08)',
                      border: '1px solid rgba(0, 46, 138, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--site-blue)',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <Icon size={19} />
                  </div>

                  <h4 style={{ fontSize: '1.05rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                    {isFr ? st.titleFr : st.titleEn}
                  </h4>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    {isFr ? st.descFr : st.descEn}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
