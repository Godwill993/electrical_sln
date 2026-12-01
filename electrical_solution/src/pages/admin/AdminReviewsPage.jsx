import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, EyeOff, Trash2, Plus, MessageSquare } from 'lucide-react';
import { REVIEWS } from '../../lib/constants';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

export default function AdminReviewsPage() {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (isSupabaseConfigured()) {
      supabase.from('reviews').select('*').order('created_at', { ascending: false }).then(({ data }) => {
        if (data && data.length > 0) setReviews(data);
        else setReviews(REVIEWS);
      });
    } else {
      const saved = JSON.parse(localStorage.getItem('es_reviews') || 'null');
      setReviews(saved || REVIEWS);
    }
  }, []);

  const toggleApproval = async (review) => {
    const nextVal = !review.approved;
    const updated = reviews.map((r) => (r.id === review.id ? { ...r, approved: nextVal } : r));
    setReviews(updated);

    if (isSupabaseConfigured()) {
      await supabase.from('reviews').update({ approved: nextVal }).eq('id', review.id);
    } else {
      localStorage.setItem('es_reviews', JSON.stringify(updated));
    }
    showToast(nextVal ? 'Témoignage approuvé et publié' : 'Témoignage masqué', 'info');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cet avis ?')) return;
    const filtered = reviews.filter((r) => r.id !== id);
    setReviews(filtered);

    if (isSupabaseConfigured()) {
      await supabase.from('reviews').delete().eq('id', id);
    } else {
      localStorage.setItem('es_reviews', JSON.stringify(filtered));
    }
    showToast('Avis supprimé', 'info');
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>Modération des Témoignages & Avis</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Approuvez ou masquez les avis clients affichés sur la page d'accueil
        </p>
      </div>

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
    </div>
  );
}

