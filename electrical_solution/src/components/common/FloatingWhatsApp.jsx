import React from 'react';
import { useSettings } from '../../context/SettingsContext';
import { getWhatsAppLink } from '../../lib/imageUtils';

/**
 * Floating WhatsApp contact bubble on desktop & tablets
 */
export default function FloatingWhatsApp() {
  const { settings } = useSettings();
  const whatsappUrl = getWhatsAppLink(
    settings.whatsapp_raw || settings.whatsapp,
    "Bonjour Electrical Solutions, je souhaite échanger au sujet de vos prestations électriques ou demander un devis."
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="floating-whatsapp-bubble"
      style={{
        position: 'fixed',
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 24px)',
        right: '24px',
        width: '58px',
        height: '58px',
        borderRadius: '50%',
        background: '#25d366',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 8px 25px rgba(37, 211, 102, 0.45)',
        zIndex: 850,
        transition: 'transform var(--duration-fast) var(--ease-craft), box-shadow var(--duration-fast)',
        textDecoration: 'none'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.08) translateY(-3px)';
        e.currentTarget.style.boxShadow = '0 10px 24px rgba(37, 211, 102, 0.38)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1) translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(37, 211, 102, 0.3)';
      }}
    >
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.4-1.7A12.6 12.6 0 1 0 16 3.2Zm0 22.9a10.2 10.2 0 0 1-5.2-1.4l-.4-.2-3.8 1 1-3.7-.2-.4A10.2 10.2 0 1 1 16 26.1Zm5.6-7.6c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.8-2.1-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5s-.7-1.7-.9-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"
        />
      </svg>
      <style>{`
        @media (max-width: 1023px) {
          .floating-whatsapp-bubble {
            bottom: calc(env(safe-area-inset-bottom, 0px) + 20px) !important;
            right: 16px !important;
            width: 50px !important;
            height: 50px !important;
          }
          .floating-whatsapp-bubble svg {
            width: 26px !important;
            height: 26px !important;
          }
        }
      `}</style>
    </a>
  );
}
