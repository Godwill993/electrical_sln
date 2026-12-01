import { useEffect, useState } from 'react';
import { Megaphone, Plus, Trash2, X } from 'lucide-react';
import ImageUploader from '../../components/admin/ImageUploader';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

const emptyForm = {
  title_fr: '',
  title_en: '',
  description_fr: '',
  description_en: '',
  image_url: '',
  link_url: '',
  active: true
};

const fetchPromotions = async () => {
  const { data, error } = await supabase
    .from('promotions')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
};

export default function AdminPromotionsPage() {
  const { showToast } = useToast();
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    let cancelled = false;
    fetchPromotions()
      .then((data) => {
        if (!cancelled) setPromotions(data);
      })
      .catch((error) => {
        console.error('Promotions load failed:', error);
        if (!cancelled) setLoadError(`Impossible de charger les promotions : ${error.message}`);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const retryLoad = async () => {
    setLoading(true);
    setLoadError('');
    try {
      setPromotions(await fetchPromotions());
    } catch (error) {
      setLoadError(`Impossible de charger les promotions : ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!formData.image_url) {
      showToast('Veuillez ajouter l’image du flyer.', 'error');
      return;
    }

    setSaving(true);
    try {
      const { data, error } = await supabase.from('promotions').insert(formData).select().single();
      if (error) throw error;
      setPromotions((current) => [data, ...current]);
      setModalOpen(false);
      showToast('Flyer publié avec succès.', 'success');
    } catch (error) {
      console.error('Promotion save failed:', error);
      showToast(`Échec de l’enregistrement : ${error.message}`, 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (promotion) => {
    try {
      const { data, error } = await supabase
        .from('promotions')
        .update({ active: !promotion.active })
        .eq('id', promotion.id)
        .select()
        .single();
      if (error) throw error;
      setPromotions((current) => current.map((item) => item.id === data.id ? data : item));
    } catch (error) {
      showToast(`Impossible de modifier la visibilité : ${error.message}`, 'error');
    }
  };

  const handleDelete = async (promotion) => {
    if (!window.confirm(`Supprimer le flyer « ${promotion.title_fr} » ?`)) return;
    try {
      const { error } = await supabase.from('promotions').delete().eq('id', promotion.id);
      if (error) throw error;
      setPromotions((current) => current.filter((item) => item.id !== promotion.id));
      showToast('Flyer supprimé.', 'info');
    } catch (error) {
      showToast(`Échec de la suppression : ${error.message}`, 'error');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>Flyers promotionnels</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Publiez les offres qui défilent automatiquement sur la page d’accueil.
          </p>
        </div>
        <button disabled={loading || Boolean(loadError)} onClick={() => { setFormData(emptyForm); setModalOpen(true); }} className="btn-primary" style={{ height: '44px', fontSize: '0.88rem' }}>
          <Plus size={18} />
          <span>Ajouter un flyer</span>
        </button>
      </div>

      {loadError && (
        <div role="alert" className="glass-card" style={{ padding: '1rem', marginBottom: '1.5rem', color: 'var(--status-danger)' }}>
          {loadError}
          <button type="button" className="btn-glass" onClick={retryLoad} style={{ marginLeft: '1rem', minHeight: '36px' }}>Réessayer</button>
        </div>
      )}

      {loading ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Chargement des flyers...</div>
      ) : loadError ? null : promotions.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Megaphone size={28} style={{ marginBottom: '0.6rem', color: 'var(--site-gold)' }} />
          <div>Aucun flyer publié pour le moment.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1rem' }}>
          {promotions.map((promotion) => (
            <article key={promotion.id} className="glass-card" style={{ overflow: 'hidden' }}>
              <div style={{ height: '210px', padding: '0.75rem', background: '#e9eef4' }}>
                <img src={promotion.image_url} alt={promotion.title_fr} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <div style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div>
                    <h2 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{promotion.title_fr}</h2>
                    <p style={{ fontSize: '0.78rem' }}>{promotion.title_en}</p>
                  </div>
                  <span style={{ flexShrink: 0, color: promotion.active ? 'var(--status-success)' : 'var(--text-muted)', fontSize: '0.72rem', fontWeight: 700 }}>
                    {promotion.active ? 'En ligne' : 'Masqué'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <input type="checkbox" checked={promotion.active} onChange={() => toggleActive(promotion)} />
                    Visible sur le site
                  </label>
                  <button type="button" onClick={() => handleDelete(promotion)} className="btn-glass" aria-label={`Supprimer ${promotion.title_fr}`} title="Supprimer" style={{ minWidth: '38px', width: '38px', height: '38px', color: 'var(--status-danger)' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(7, 11, 20, 0.78)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ maxWidth: '650px', width: '100%', maxHeight: '90vh', overflowY: 'auto', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.25rem' }}>Publier un flyer</h2>
              <button type="button" onClick={() => setModalOpen(false)} aria-label="Fermer"><X size={20} /></button>
            </div>
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label className="form-group" style={{ margin: 0 }}>
                <span className="form-label">Titre en français *</span>
                <input required className="form-input" value={formData.title_fr} onChange={(event) => setFormData({ ...formData, title_fr: event.target.value })} />
              </label>
              <label className="form-group" style={{ margin: 0 }}>
                <span className="form-label">Titre en anglais *</span>
                <input required className="form-input" value={formData.title_en} onChange={(event) => setFormData({ ...formData, title_en: event.target.value })} />
              </label>
              <label className="form-group" style={{ margin: 0 }}>
                <span className="form-label">Description en français</span>
                <textarea rows="2" className="form-textarea" value={formData.description_fr} onChange={(event) => setFormData({ ...formData, description_fr: event.target.value })} />
              </label>
              <label className="form-group" style={{ margin: 0 }}>
                <span className="form-label">Description en anglais</span>
                <textarea rows="2" className="form-textarea" value={formData.description_en} onChange={(event) => setFormData({ ...formData, description_en: event.target.value })} />
              </label>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" htmlFor="promotion-image-url">Image du flyer *</label>
                <input id="promotion-image-url" required className="form-input" value={formData.image_url} onChange={(event) => setFormData({ ...formData, image_url: event.target.value })} placeholder="URL de l’image ou utilisez le téléversement" style={{ marginBottom: '0.5rem' }} />
                <ImageUploader images={formData.image_url ? [formData.image_url] : []} onChange={(images) => setFormData({ ...formData, image_url: images[0] || '' })} bucket="promotions" />
              </div>
              <label className="form-group" style={{ margin: 0 }}>
                <span className="form-label">Lien de destination (facultatif)</span>
                <input type="url" className="form-input" value={formData.link_url} onChange={(event) => setFormData({ ...formData, link_url: event.target.value })} placeholder="https://..." />
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                <input type="checkbox" checked={formData.active} onChange={(event) => setFormData({ ...formData, active: event.target.checked })} />
                Afficher dès la publication
              </label>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.25rem' }}>
                <button type="button" onClick={() => setModalOpen(false)} className="btn-glass">Annuler</button>
                <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Publication...' : 'Publier le flyer'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}