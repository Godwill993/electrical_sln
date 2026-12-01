import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle, Clock, Inbox, Package, PhoneCall, Settings, Star, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

const EMPTY_STATS = { newCount: 0, inProgress: 0, completed: 0 };

function getStats(requests) {
  return {
    newCount: requests.filter((request) => request.status === 'new').length,
    inProgress: requests.filter((request) => ['contacted', 'scheduled', 'in_progress'].includes(request.status)).length,
    completed: requests.filter((request) => request.status === 'completed').length
  };
}

export default function AdminDashboardPage() {
  const { profile } = useAuth();
  const [stats, setStats] = useState(EMPTY_STATS);
  const [recentRequests, setRecentRequests] = useState([]);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;

    const loadRequests = async () => {
      try {
        let requests = [];
        if (isSupabaseConfigured()) {
          const [allRequests, latestRequests] = await Promise.all([
            supabase.from('requests').select('status'),
            supabase.from('requests').select('*').order('created_at', { ascending: false }).limit(5)
          ]);
          if (allRequests.error) throw allRequests.error;
          if (latestRequests.error) throw latestRequests.error;
          requests = allRequests.data || [];
          if (active) setRecentRequests(latestRequests.data || []);
        } else {
          const saved = JSON.parse(localStorage.getItem('es_requests') || '[]');
          requests = Array.isArray(saved) ? saved : [];
          if (active) setRecentRequests(requests.slice(0, 5));
        }

        if (active) setStats(getStats(requests));
      } catch (error) {
        console.error('Could not load dashboard requests:', error);
        if (active) setLoadError('Impossible de charger les demandes. Réessayez plus tard.');
      }
    };

    loadRequests();

    if (isSupabaseConfigured()) {
      const channel = supabase
        .channel('admin-dashboard-realtime')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'requests' }, (payload) => {
          const request = payload.new;
          if (!active) return;
          setRecentRequests((previous) => [request, ...previous].slice(0, 5));
          setStats((previous) => ({
            ...previous,
            newCount: previous.newCount + (request.status === 'new' ? 1 : 0)
          }));
        })
        .subscribe();

      return () => {
        active = false;
        supabase.removeChannel(channel);
      };
    }

    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { title: 'À traiter', value: stats.newCount, detail: 'Nouvelles demandes', icon: Clock },
    { title: 'En cours', value: stats.inProgress, detail: 'Demandes en traitement', icon: Inbox },
    { title: 'Terminées', value: stats.completed, detail: 'Demandes clôturées', icon: CheckCircle }
  ];
  const shortcuts = [
    { title: 'Gérer les demandes', detail: 'Répondre aux clients et suivre les devis', to: '/admin/requests', icon: Inbox },
    { title: 'Modifier le catalogue', detail: 'Mettre à jour les équipements', to: '/admin/catalog', icon: Package },
    { title: 'Mettre à jour les coordonnées', detail: 'Téléphone, WhatsApp et adresse', to: '/admin/settings', icon: Settings },
    { title: 'Voir les réalisations', detail: 'Ajouter des photos de chantiers', to: '/admin/projects', icon: ImageIcon },
    { title: 'Gérer les avis', detail: 'Consulter et publier les avis clients', to: '/admin/reviews', icon: Star }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', marginBottom: '0.35rem' }}>
            Bonjour{profile?.name ? `, ${profile.name}` : ''}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Voici l’essentiel pour gérer votre entreprise aujourd’hui.
          </p>
        </div>
        <Link
          to="/admin/requests"
          className="btn-primary"
          style={{ minHeight: '44px', padding: '0.7rem 1rem' }}
        >
          <Inbox size={17} aria-hidden="true" />
          <span>{stats.newCount ? `Traiter ${stats.newCount} nouvelle(s) demande(s)` : 'Voir les demandes'}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {loadError && (
        <p role="alert" style={{ marginBottom: '1.25rem', color: 'var(--status-danger)' }}>
          {loadError}
        </p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {cards.map(({ title, value, detail, icon: Icon }) => (
          <div key={title} className="craft-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                {title}
              </span>
              <span
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  background: 'var(--accent-blue-soft)',
                  color: 'var(--accent-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Icon size={17} aria-hidden="true" />
              </span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>{value}</div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.35rem', display: 'block' }}>
              {detail}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <section className="craft-card" style={{ padding: '1.5rem' }} aria-labelledby="requests-title">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
            <h2 id="requests-title" style={{ fontSize: '1.1rem' }}>Dernières demandes</h2>
            <Link to="/admin/requests" style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: 600 }}>
              Tout voir →
            </Link>
          </div>

          {recentRequests.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Aucune demande enregistrée.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {recentRequests.map((request) => (
                <div
                  key={request.id}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem'
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                      {request.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {[request.city, request.service_id].filter(Boolean).join(' · ')}
                    </div>
                  </div>
                  {request.phone && (
                    <a
                      href={`tel:${request.phone}`}
                      className="btn-glass"
                      style={{ height: '36px', width: '36px', flexShrink: 0, borderRadius: '50%', padding: 0 }}
                      aria-label={`Appeler ${request.name}`}
                    >
                      <PhoneCall size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="craft-card" style={{ padding: '1.5rem' }} aria-labelledby="shortcuts-title">
          <h2 id="shortcuts-title" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Accès rapides</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {shortcuts.map(({ title, detail, to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.8rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
              >
                <Icon size={19} color="var(--accent-blue)" aria-hidden="true" />
                <span style={{ flex: 1 }}>
                  <strong style={{ display: 'block', fontSize: '0.88rem' }}>{title}</strong>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>{detail}</span>
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
