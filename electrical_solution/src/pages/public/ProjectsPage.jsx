import React from 'react';
import RecentProjects from '../../components/home/RecentProjects';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';

export default function ProjectsPage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2rem auto' }}>
        <div className="electric-glow-badge" style={{ marginBottom: '1rem' }}>
          <span>{isFr ? 'Nos réalisations' : 'Our work'}</span>
        </div>
        <h1 style={{ marginBottom: '1rem' }}>{t('projects.title')}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          {t('projects.subtitle')}
        </p>
      </div>

      <RecentProjects showEmptyState />

      <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>
        <div className="glass-card" style={{ padding: '3rem 2rem', maxWidth: '720px', margin: '0 auto' }}>
          <h3 style={{ marginBottom: '1rem' }}>
            {isFr ? 'Un besoin électrique ?' : 'Need electrical work?'}
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.6 }}>
            {isFr
              ? 'Parlez-nous de votre besoin. Notre équipe vous répondra.'
              : 'Tell us what you need. Our team will get back to you.'}
          </p>
          <Link to="/contact" className="btn-primary" style={{ padding: '0 2rem' }}>
            <Zap size={18} />
            <span>{isFr ? 'Nous contacter' : 'Contact us'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
