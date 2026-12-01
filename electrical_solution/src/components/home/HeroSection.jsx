import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, DoorOpen, ArrowUpDown, Home, PhoneCall, Zap, ShieldCheck } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { getWhatsAppLink } from '../../lib/imageUtils';
import { getServiceImage } from '../../assets';
import { TypingWord } from '../common/MotionPrimitives';

export default function HeroSection() {
  const { i18n } = useTranslation();
  const { settings } = useSettings();
  const isFr = i18n.language.startsWith('fr');

  const whatsappUrl = getWhatsAppLink(
    settings.whatsapp_raw || settings.whatsapp,
    isFr
      ? 'Bonjour, je souhaite parler de travaux électriques.'
      : 'Hello, I would like to ask about electrical work.'
  );

  const typedWordsFr = ['pour votre maison.', 'pour votre commerce.', 'expliqués clairement.'];
  const typedWordsEn = ['for your home.', 'for your business.', 'explained clearly.'];

  const services = [
    { icon: Home, label: isFr ? 'Installations électriques' : 'Electrical installations' },
    { icon: Camera, label: isFr ? 'Caméras de surveillance' : 'Security camera systems' },
    { icon: DoorOpen, label: isFr ? 'Portails électriques' : 'Electric gates' },
    { icon: ArrowUpDown, label: isFr ? 'Ascenseurs & monte-charges' : 'Lifts & elevators' }
  ];

  return (
    <section className="home-hero">
      <div className="container">
        <div className="hero-split-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-location">
              <span className="hero-location-dot" />
              {isFr ? 'Yaoundé, Douala et alentours' : 'Yaoundé, Douala and nearby areas'}
            </div>

            <h1>
              {isFr ? (
                <>
                  Des travaux électriques{' '}
                  <br />
                  <TypingWord words={typedWordsFr} />
                </>
              ) : (
                <>
                  Electrical work{' '}
                  <br />
                  <TypingWord words={typedWordsEn} />
                </>
              )}
            </h1>

            <p className="hero-lede">
              {isFr
                ? 'Travaux et dépannage électriques, caméras de surveillance, portails motorisés et ascenseurs pour les maisons, commerces et entreprises au Cameroun.'
                : 'Electrical installation and repairs, security cameras, electric gates and lifts for homes, businesses and facilities across Cameroon.'}
            </p>

            <div className="hero-actions">
              <Link to="/contact#quote" className="btn-primary">
                <span>{isFr ? 'Demander un devis' : 'Request a quote'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${settings.phone}`}
                className="btn-secondary"
              >
                <PhoneCall size={16} aria-hidden="true" color="var(--site-blue)" />
                <span>{settings.phone}</span>
              </a>
            </div>

            <div className="hero-proof">
              <div>
                <strong style={{ color: 'var(--site-blue)' }}>{isFr ? 'Maison' : 'Home'}</strong>
                <span>{isFr ? 'Électricité' : 'Electrical work'}</span>
              </div>
              <div>
                <strong style={{ color: 'var(--site-blue)' }}>{isFr ? 'Caméras' : 'Cameras'}</strong>
                <span>{isFr ? 'Portails' : 'Gates'}</span>
              </div>
              <div>
                <strong style={{ color: 'var(--site-blue)' }}>{isFr ? 'Ascenseurs' : 'Lifts'}</strong>
                <span>{isFr ? 'Électricité' : 'Electrical work'}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Primary Field Photo */}
            <div className="hero-photo-frame">
              <img
                src={getServiceImage('electrical-repairs')}
                alt={isFr ? 'Technicien réalisant une installation électrique' : 'Technician completing an electrical installation'}
              />
              <div className="hero-photo-caption">
                <span>{isFr ? 'Installation professionnelle' : 'Professional installation'}</span>
                <strong>{isFr ? 'Yaoundé • Cameroun' : 'Yaoundé • Cameroon'}</strong>
              </div>
            </div>

            {/* Secondary Floating Field Inset Photo */}
            <div
              className="hero-inset-photo"
              style={{
                position: 'absolute',
                top: '-14px',
                right: '-10px',
                width: '132px',
                height: '132px',
                borderRadius: '18px',
                overflow: 'hidden',
                border: '4px solid #ffffff',
                boxShadow: '0 16px 36px rgba(17, 37, 74, 0.22)',
                zIndex: 4
              }}
            >
              <img
                src={getServiceImage('house-wiring')}
                alt={isFr ? 'Pose de câbles électriques dans une maison' : 'Electrical wiring being installed in a home'}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '4px 8px',
                  background: 'rgba(0, 46, 138, 0.88)',
                  color: 'var(--site-gold-light)',
                  fontSize: '0.62rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <ShieldCheck size={11} />
                <span>{isFr ? 'Travaux électriques' : 'Electrical work'}</span>
              </div>
            </div>

            {/* Royal Blue & Gold Expertise Card */}
            <div className="hero-service-panel">
              <div className="hero-service-title">
                <span>{isFr ? 'Nos expertises' : 'Our expertise'}</span>
                <Zap size={17} color="var(--site-gold)" />
              </div>
              <div className="hero-service-list">
                {services.map(({ icon: Icon, label }) => (
                  <div key={label}>
                    <Icon size={16} color="var(--site-gold-light)" aria-hidden="true" style={{ flexShrink: 0 }} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (min-width: 900px) {
          .hero-split-grid { grid-template-columns: 1.04fr 0.96fr !important; }
        }
        @media (max-width: 640px) {
          .hero-inset-photo { display: none !important; }
        }
      `}</style>
    </section>
  );
}
