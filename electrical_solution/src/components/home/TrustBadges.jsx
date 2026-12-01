import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Award, Clock, FileCheck } from 'lucide-react';
import { ScrollReveal } from '../common/MotionPrimitives';

export default function TrustBadges() {
  const { i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');

  const badges = [
    {
      icon: Award,
      title: isFr ? 'Des installations bien pensées' : 'Work planned for your needs',
      sub: isFr ? 'Nous vérifions votre installation avant de proposer une solution.' : 'We check your setup before suggesting a solution.'
    },
    {
      icon: ShieldCheck,
      title: isFr ? 'Des explications claires' : 'Clear explanations',
      sub: isFr ? 'Nous vous présentons les options et le matériel prévu.' : 'We explain the options and equipment proposed.'
    },
    {
      icon: Clock,
      title: isFr ? 'Interventions à Yaoundé et ailleurs' : 'Service in Yaoundé and beyond',
      sub: isFr ? 'Contactez-nous pour vérifier la disponibilité dans votre ville.' : 'Contact us to check availability in your area.'
    },
    {
      icon: FileCheck,
      title: isFr ? 'Un suivi après les travaux' : 'Support after the work',
      sub: isFr ? 'Nous vous expliquons l’installation et les prochaines étapes.' : 'We explain the installation and what to do next.'
    }
  ];

  return (
    <section
      style={{
        padding: '1.85rem 0',
        background: 'var(--site-blue)',
        color: '#ffffff',
        borderBottom: '3px solid var(--site-gold)'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.25rem'
          }}
        >
          {badges.map((b, idx) => {
            const Icon = b.icon;
            return (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.06}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.85rem',
                    padding: '0.5rem 0'
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      background: 'rgba(212, 167, 53, 0.18)',
                      border: '1px solid rgba(212, 167, 53, 0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--site-gold-light)'
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff' }}>
                      {b.title}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.78)', marginTop: '2px' }}>
                      {b.sub}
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
