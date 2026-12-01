import { useState, useEffect } from 'react';
import { Star, CheckCircle, EyeOff, Trash2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

export default function AdminReviewsPage() {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        setReviews(data || []);
      } catch (err) {
        console.error('Reviews load failed:', err);
        setLoadError(`Impossible de charger les avis : ${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    loadReviews();
  }, []);

  const toggleApproval = async (review) => {
    const nextVal = !review.approved;
    try {
      const { error } = await supabase.from('reviews').update({ approved: nextVal }).eq('id', review.id);
      if (error) throw error;
      setReviews((current) => current.map((entry) => entry.id === review.id ? { ...entry, approved: nextVal } : entry));
      showToast(nextVal ? 'Témoignage approuvé et publié' : 'Témoignage masqué', 'info');
    } catch (err) {
      console.error('Review approval update failed:', err);
      showToast(`Échec de la mise à jour : ${err.message}`, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cet avis ?')) return;
    try {
      const { error } = await supabase.from('reviews').delete().eq('id', id);
      if (error) throw error;
      setReviews((current) => current.filter((review) => review.id !== id));
      showToast('Avis supprimé', 'info');
    } catch (err) {
      console.error('Review delete failed:', err);
      showToast(`Échec de la suppression : ${err.message}`, 'error');
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>Modération des Témoignages & Avis</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Approuvez ou masquez les avis clients affichés sur la page d'accueil
        </p>
      </div>

      {loadError && <div role="alert" className="glass-card" style={{ padding: '1rem', marginBottom: '1.5rem', color: 'var(--status-danger)' }}>{loadError}</div>}

      {loading ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Chargement des avis...</div>
      ) : loadError ? null : reviews.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Aucun avis enregistré.</div>
      ) : (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="glass-card"
            style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: rev.approved ? 1 : 0.6,
              border: rev.approved ? '1px solid var(--border-subtle)' : '1px solid rgba(239, 68, 68, 0.4)'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '3px' }}>
                  {[...Array(rev.rating || 5)].map((_, i) => (
                    <Star key={i} size={15} fill="var(--accent-amber)" color="var(--accent-amber)" />
                  ))}
                </div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-pill)',
                    background: rev.approved ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    color: rev.approved ? '#10b981' : '#ef4444'
                  }}
                >
                  {rev.approved ? 'Publié en ligne' : 'En attente / Masqué'}
                </span>
              </div>

              <p style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                "{rev.text_fr}"
              </p>

              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{rev.author}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{rev.role_fr}</div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', marginTop: '1.25rem' }}>
              <button
                onClick={() => toggleApproval(rev)}
                className="btn-glass"
                style={{ flex: 1, height: '36px', fontSize: '0.8rem', justifyContent: 'center', color: rev.approved ? 'var(--status-warning)' : 'var(--status-success)' }}
              >
                {rev.approved ? <EyeOff size={14} /> : <CheckCircle size={14} />}
                <span>{rev.approved ? 'Masquer' : 'Approuver'}</span>
              </button>

              <button
                onClick={() => handleDelete(rev.id)}
                className="btn-glass"
                style={{ height: '36px', width: '36px', padding: 0, color: 'var(--status-danger)' }}
                title="Supprimer"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
