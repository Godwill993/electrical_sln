import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Clock, MessageCircle, AlertTriangle } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { getWhatsAppLink } from '../../lib/imageUtils';
import QuoteFormSection from '../../components/home/QuoteFormSection';
import { getLocalAsset } from '../../assets';
import { ScrollReveal } from '../../components/common/MotionPrimitives';

export default function ContactPage() {
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const isFr = i18n.language.startsWith('fr');

  const waUrl = getWhatsAppLink(
    settings.whatsapp_raw || settings.whatsapp,
    isFr
      ? "Bonjour Electrical Solutions, j'aimerais vous parler de travaux électriques."
      : "Hello Electrical Solutions, I would like to ask about electrical work."
  );

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <div className="container">
        {/* Header with Workshop Photo */}
        <ScrollReveal direction="up">
          <div
            className="craft-card"
            style={{
              padding: '2.25rem 2rem',
              marginBottom: '2.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '2rem',
              alignItems: 'center',
              background: 'linear-gradient(135deg, #ffffff 0%, #f5f7fa 100%)'
            }}
          >
            <div>
              <div className="badge-status badge-amber" style={{ marginBottom: '1rem' }}>
                <Phone size={14} color="var(--site-blue)" />
                <span>{isFr ? 'Contact & Disponibilité' : 'Get In Touch'}</span>
              </div>
              <h1 style={{ marginBottom: '0.85rem' }}>{t('nav.contact')}</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                {isFr
                  ? 'Vous avez un problème électrique ou un projet d’installation ? Décrivez-nous votre besoin. Nous sommes basés à Yaoundé et intervenons aussi à Douala.'
                  : 'Need electrical repairs or a new installation? Tell us what you need. We are based in Yaoundé and also serve Douala.'}
              </p>
            </div>
            <div style={{ height: '210px', borderRadius: '18px', overflow: 'hidden', border: '3px solid #ffffff', boxShadow: 'var(--shadow-raised)' }}>
              <img
                src={getLocalAsset(2)}
                alt={isFr ? 'Atelier Electrical Solutions à Yaoundé' : 'Electrical Solutions workshop in Yaoundé'}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Contact Info Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
            marginBottom: '4rem'
          }}
        >
          {/* Phone */}
          <div className="glass-card" style={{ padding: '1.75rem', textAlign: 'center' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'rgba(37, 99, 235, 0.15)',
                color: 'var(--accent-yellow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <Phone size={24} />
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>{isFr ? 'Appel Direct' : 'Phone Call'}</h4>
            <a href={`tel:${settings.phone}`} style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.1rem' }}>
              {settings.phone}
            </a>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              {isFr ? 'Appelez-nous pour parler de votre besoin.' : 'Call us to talk about what you need.'}
            </p>
          </div>

          {/* WhatsApp */}
          <div className="glass-card" style={{ padding: '1.75rem', textAlign: 'center' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'rgba(37, 211, 102, 0.15)',
                color: '#25d366',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <MessageCircle size={24} />
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>WhatsApp Direct</h4>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#25d366', fontWeight: 700, fontSize: '1.1rem' }}>
              {settings.whatsapp}
            </a>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Réponse instantanée & partage photos
            </p>
          </div>

          {/* Email */}
          <div className="glass-card" style={{ padding: '1.75rem', textAlign: 'center' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'rgba(0, 229, 255, 0.15)',
                color: 'var(--accent-cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <Mail size={24} />
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>Email Technique</h4>
            <a href={`mailto:${settings.email}`} style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.95rem' }}>
              {settings.email}
            </a>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Plans architectes & appels d'offres
            </p>
          </div>

          {/* Electrical problem contact */}
          <div className="glass-card" style={{ padding: '1.75rem', textAlign: 'center', border: '1px solid rgba(239, 68, 68, 0.4)' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'rgba(239, 68, 68, 0.15)',
                color: '#ef4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <AlertTriangle size={24} />
            </div>
            <h4 style={{ marginBottom: '0.5rem', color: '#ef4444' }}>{isFr ? 'Problème électrique ?' : 'Electrical problem?'}</h4>
            <a href={`tel:${settings.emergency_phone || settings.phone}`} style={{ color: 'var(--accent-yellow)', fontWeight: 800, fontSize: '1.1rem' }}>
              {settings.emergency_phone || settings.phone}
            </a>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              {isFr ? 'Coupure, odeur de brûlé ou étincelles ?' : 'Power cut, burning smell or sparks?'}
            </p>
          </div>
        </div>

        {/* Map Embed and Address */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '4rem', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <MapPin size={22} color="#00e5ff" />
            <div>
              <h3 style={{ fontSize: '1.2rem' }}>{settings.address}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {settings.working_hours}
              </p>
            </div>
          </div>

          {/* Responsive Map Embed (Yaoundé, Cameroon) */}
          <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '320px', border: '1px solid var(--border-subtle)' }}>
            <iframe
              title="Electrical Solutions Location"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              loading="lazy"
              allowFullScreen
              src="https://maps.google.com/maps?q=Yaound%C3%A9%2C%20Cameroon&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>

        {/* Form */}
        <QuoteFormSection />
      </div>
    </div>
  );
}
