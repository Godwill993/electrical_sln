import React from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getServiceImage } from '../../assets';
import { ScrollReveal } from '../../components/common/MotionPrimitives';

const ARTICLES = [
  {
    id: 'art-1',
    slug: 'eviter-incendies-electriques-cameroun',
    title_fr: 'Quelques problèmes électriques à surveiller chez soi',
    title_en: 'Electrical problems to watch for at home',
    category: 'Conseils pratiques',
    readTime: '4 min',
    date: 'Novembre 2026',
    imageService: 'electrical-repairs',
    excerpt_fr: 'Une prise chaude, une odeur de brûlé ou un disjoncteur qui saute peut signaler un problème. Voici les premiers gestes prudents à connaître.',
    excerpt_en: 'A hot socket, burning smell or breaker that trips may signal a problem. Here are some sensible first steps.'
  },
  {
    id: 'art-3',
    slug: 'cameras-colorvu-nuit-securite',
    title_fr: 'Choisir des caméras de surveillance pour sa maison',
    title_en: 'Choosing security cameras for your home',
    category: 'Caméras de surveillance',
    readTime: '3 min',
    date: 'Octobre 2026',
    imageService: 'cctv-surveillance',
    excerpt_fr: 'Pensez aux endroits à surveiller, à la vision de nuit et à la façon de revoir les images avant de choisir votre système.',
    excerpt_en: 'Think about which areas to cover, night vision and how you will review footage before choosing a system.'
  }
];

export default function BlogPage() {
  const { i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container">
        <ScrollReveal direction="up">
          <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
            <div className="badge-status badge-amber" style={{ marginBottom: '1rem' }}>
              <BookOpen size={14} color="var(--site-blue)" />
              <span>{isFr ? 'Conseils pratiques' : 'Practical tips'}</span>
            </div>
            <h1 style={{ marginBottom: '0.85rem' }}>
              {isFr ? 'Quelques conseils pour vos installations' : 'A few tips for your installation'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {isFr
                ? 'Des informations faciles à comprendre sur les questions électriques et de sécurité courantes.'
                : 'Plain-language information to help you understand common electrical and security questions.'}
            </p>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}
        >
          {ARTICLES.map((art, idx) => {
            const title = isFr ? art.title_fr : art.title_en;
            const excerpt = isFr ? art.excerpt_fr : art.excerpt_en;

            return (
              <ScrollReveal key={art.id} direction="up" delay={idx * 0.1} style={{ display: 'flex' }}>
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
                    <div style={{ height: '200px', overflow: 'hidden', position: 'relative', borderBottom: '1px solid var(--border-hairline)' }}>
                      <img
                        src={getServiceImage(art.imageService)}
                        alt={title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ padding: '1.75rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--site-blue)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                          {art.category}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {art.readTime} • {art.date}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.22rem', marginBottom: '0.85rem', color: 'var(--text-primary)' }}>
                        {title}
                      </h3>

                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                        {excerpt}
                      </p>
                    </div>
                  </div>

                  <div style={{ padding: '0 1.75rem 1.75rem 1.75rem' }}>
                    <Link
                      to="/contact#quote"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--site-blue)',
                        fontWeight: 700,
                        fontSize: '0.88rem'
                      }}
                    >
                      <span>{isFr ? 'Demander un devis' : 'Ask for a quote'}</span>
                      <ArrowRight size={15} color="var(--site-gold)" />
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
