import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Home, Phone } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '3rem 1.5rem'
      }}
    >
      <div className="glass-card" style={{ padding: '3.5rem 2rem', maxWidth: '520px', width: '100%' }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '5rem',
            fontWeight: 900,
            color: 'var(--accent-yellow)',
            lineHeight: 1,
            marginBottom: '1rem'
          }}
        >
          404
        </div>
        <h2 style={{ marginBottom: '1rem' }}>Circuit Non Trouvé</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
          La page demandée semble avoir été déconnectée du réseau électrique ou n’existe pas.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/" className="btn-primary">
            <Home size={18} />
            <span>Retour à l’accueil</span>
          </Link>
          <Link to="/contact" className="btn-glass">
            <Phone size={18} />
            <span>Assistance</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

