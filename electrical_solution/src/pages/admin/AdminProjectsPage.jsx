import { useState, useEffect } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import ImageUploader from '../../components/admin/ImageUploader';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

export default function AdminProjectsPage() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title_fr: '',
    title_en: '',
    location: 'Yaoundé, Cameroun',
    before_img: '',
    after_img: '',
    description_fr: '',
    description_en: ''
  });

  const loadProjects = async () => {
    try {
      const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setProjects(data || []);
    } catch (err) {
      console.error('Projects load failed:', err);
      setLoadError(`Impossible de charger les réalisations : ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const retryLoadProjects = () => {
    setLoading(true);
    setLoadError('');
    loadProjects();
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.before_img || !formData.after_img) {
      showToast('Veuillez fournir la photo Avant ET la photo Après', 'error');
      return;
    }

    setSaving(true);
    try {
      const { data, error } = await supabase.from('projects').insert(formData).select().single();
      if (error) throw error;
      setProjects((current) => [data, ...current]);
      showToast('Chantier Avant/Après ajouté avec succès !', 'success');
      setModalOpen(false);
    } catch (err) {
      console.error('Project save failed:', err);
      showToast(`Échec de l'enregistrement : ${err.message}`, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette réalisation ?')) return;
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      setProjects((current) => current.filter((project) => project.id !== id));
      showToast('Réalisation supprimée', 'info');
    } catch (err) {
      console.error('Project delete failed:', err);
      showToast(`Échec de la suppression : ${err.message}`, 'error');
    }
  };

  const openNewProject = () => {
    setFormData({
      title_fr: '',
      title_en: '',
      location: 'Yaoundé, Cameroun',
      before_img: '',
      after_img: '',
      description_fr: '',
      description_en: ''
    });
    setModalOpen(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>Gestion des Réalisations Avant / Après</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Montrez la qualité de vos finitions aux clients avec le comparateur interactif
          </p>
        </div>

        <button disabled={loading || Boolean(loadError)} onClick={openNewProject} className="btn-primary" style={{ height: '44px', fontSize: '0.88rem' }}>
          <Plus size={18} />
          <span>Ajouter un Chantier</span>
        </button>
      </div>

      {loadError && (
        <div role="alert" className="glass-card" style={{ padding: '1rem', marginBottom: '1.5rem', color: 'var(--status-danger)' }}>
          {loadError}
          <button type="button" className="btn-glass" onClick={retryLoadProjects} style={{ marginLeft: '1rem', minHeight: '36px' }}>Réessayer</button>
        </div>
      )}
      {loading ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Chargement des réalisations...</div>
      ) : loadError ? null : projects.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Aucune réalisation enregistrée.</div>
      ) : (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {projects.map((proj) => (
          <div key={proj.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', height: '160px' }}>
              <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <img src={proj.before_img} alt="before" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', bottom: '6px', left: '6px', background: 'rgba(239, 68, 68, 0.85)', color: '#fff', fontSize: '0.65rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                  AVANT
                </span>
              </div>
              <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <img src={proj.after_img} alt="after" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', bottom: '6px', left: '6px', background: 'rgba(16, 185, 129, 0.85)', color: '#fff', fontSize: '0.65rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                  APRÈS
                </span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>{proj.location}</div>
              <h4 style={{ fontSize: '1.05rem', margin: '0.35rem 0' }}>{proj.title_fr}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {proj.description_fr}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
              <button onClick={() => handleDelete(proj.id)} className="btn-glass" style={{ height: '34px', color: 'var(--status-danger)' }}>
                <Trash2 size={15} />
                <span>Supprimer</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      )}

      {modalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(7, 11, 20, 0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ maxWidth: '600px', width: '100%', maxHeight: '90vh', overflowY: 'auto', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.3rem' }}>Nouveau Chantier Avant / Après</h2>
              <button onClick={() => setModalOpen(false)}><X size={20} /></button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Titre du chantier *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Rénovation Armoire Électrique Villa Bastos"
                  value={formData.title_fr}
                  onChange={(e) => setFormData({ ...formData, title_fr: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Titre en anglais *</label>
                <input
                  type="text"
                  required
                  value={formData.title_en}
                  onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Localisation (Ville, Quartier)</label>
                <input
                  type="text"
                  placeholder="Ex: Yaoundé, Bastos"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Photo AVANT (URL ou Upload)</label>
                <input
                  type="text"
                  required
                  placeholder="URL photo avant travaux"
                  value={formData.before_img}
                  onChange={(e) => setFormData({ ...formData, before_img: e.target.value })}
                  className="form-input"
                  style={{ marginBottom: '0.5rem' }}
                />
                <ImageUploader
                  images={formData.before_img ? [formData.before_img] : []}
                  onChange={(imgs) => setFormData({ ...formData, before_img: imgs[0] || '' })}
                  bucket="projects"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Photo APRÈS (URL ou Upload)</label>
                <input
                  type="text"
                  required
                  placeholder="URL photo finitions après travaux"
                  value={formData.after_img}
                  onChange={(e) => setFormData({ ...formData, after_img: e.target.value })}
                  className="form-input"
                  style={{ marginBottom: '0.5rem' }}
                />
                <ImageUploader
                  images={formData.after_img ? [formData.after_img] : []}
                  onChange={(imgs) => setFormData({ ...formData, after_img: imgs[0] || '' })}
                  bucket="projects"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Description des travaux réalisés</label>
                <textarea
                  rows="3"
                  value={formData.description_fr}
                  onChange={(e) => setFormData({ ...formData, description_fr: e.target.value })}
                  className="form-textarea"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setModalOpen(false)} className="btn-glass">Annuler</button>
                <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Enregistrement...' : 'Enregistrer le Chantier'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
