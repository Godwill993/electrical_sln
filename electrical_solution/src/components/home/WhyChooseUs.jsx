import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldAlert, Zap, Cpu, Wrench } from 'lucide-react';
import { ScrollReveal } from '../common/MotionPrimitives';
import { getLocalAsset } from '../../assets';

export default function WhyChooseUs() {
  const { i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');

  const points = [
    {
      icon: Zap,
      title: isFr ? "Aider à protéger vos appareils" : "Help protect your appliances",
      desc: isFr
        ? "La tension du réseau peut parfois varier. Un électricien peut vérifier votre installation et vous conseiller sur les protections adaptées à vos appareils."
        : "Mains voltage can sometimes vary. An electrician can check your setup and explain which protection may suit your appliances."
    },
    {
      icon: ShieldAlert,
      title: isFr ? "Prendre les problèmes au sérieux" : "Take electrical problems seriously",
      desc: isFr
        ? "Une prise qui chauffe, une odeur de brûlé ou un disjoncteur qui saute souvent mérite une vérification. Nous cherchons la cause avant de proposer une réparation."
        : "A hot socket, burning smell or breaker that trips often should be checked. We look for the cause before suggesting a repair."
    },
    {
      icon: Cpu,
      title: isFr ? "Prévoir une solution de secours" : "Plan for backup power",
      desc: isFr
        ? "Un groupe ou un onduleur peut alimenter certains appareils pendant une coupure. Le bon choix dépend de ce que vous souhaitez faire fonctionner."
        : "A generator or inverter can power selected appliances during an outage. The right option depends on what you need to keep running."
    },
    {
      icon: Wrench,
      title: isFr ? "Un diagnostic avant la réparation" : "Check the fault before repairing",
      desc: isFr
        ? "Quand un moteur, une pompe ou un appareil électrique ne fonctionne plus, nous pouvons vérifier l’alimentation et rechercher l’origine du problème."
        : "If a motor, pump or electrical device stops working, we can check its power supply and look for the source of the problem."
    }
  ];

  return (
    <section style={{ padding: '4.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <ScrollReveal direction="up">
          <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
            <div className="badge-status badge-amber" style={{ marginBottom: '0.75rem' }}>
              <span>{isFr ? 'Conseils pratiques' : 'Practical guidance'}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.3rem)', marginBottom: '0.5rem' }}>
              {isFr ? 'Des explications simples, des solutions adaptées' : 'Clear explanations, practical solutions'}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {isFr
                ? 'Nous prenons le temps de comprendre le problème et de vous expliquer les options avant les travaux.'
                : 'We take time to understand the problem and explain your options before work begins.'}
            </p>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2rem'
          }}
        >
          {points.map((p, idx) => {
            const Icon = p.icon;
            return (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.07} style={{ display: 'flex' }}>
                <div
                  className="craft-card"
                  style={{
                    width: '100%',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'var(--bg-surface)'
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: 'rgba(212, 167, 53, 0.14)',
                      border: '1px solid rgba(212, 167, 53, 0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--site-blue)',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <Icon size={19} />
                  </div>
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '0.5rem' }}>{p.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Visual Engineering Strip using real photos */}
        <ScrollReveal direction="up" delay={0.15}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              padding: '1rem',
              borderRadius: '22px',
              background: 'linear-gradient(135deg, #002e8a 0%, #0e2659 100%)',
              border: '1px solid rgba(212, 167, 53, 0.35)',
              boxShadow: 'var(--shadow-floating)'
            }}
          >
            {[13, 14, 15, 16].map((assetIdx, i) => (
              <div
                key={assetIdx}
                style={{
                  position: 'relative',
                  height: '150px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.16)'
                }}
              >
                <img
                  src={getLocalAsset(assetIdx)}
                  alt={isFr ? `Intervention technique ${i + 1}` : `Technical work ${i + 1}`}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
