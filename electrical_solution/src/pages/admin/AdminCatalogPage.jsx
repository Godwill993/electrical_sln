import { useState, useEffect } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Star,
  Check,
  X,
  Search
} from 'lucide-react';
import { CATEGORIES } from '../../lib/constants';
import ImageUploader from '../../components/admin/ImageUploader';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

export default function AdminCatalogPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title_fr: '',
    title_en: '',
    category_id: 'security',
    category_name: 'Vidéosurveillance & Sécurité',
    stock: 1,
    badge: '',
    description_fr: '',
    description_en: '',
    images: [],
    specs: { 'Garantie': '2 ans' },
    featured: false,
    visible: true
  });

  const loadItems = async () => {
    try {
      const { data, error } = await supabase
        .from('catalog_items')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (err) {
      console.error('Catalog load failed:', err);
      setLoadError(`Impossible de charger le catalogue : ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const retryLoadItems = () => {
    setLoading(true);
    setLoadError('');
    loadItems();
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      title_fr: '',
      title_en: '',
      category_id: 'security',
      category_name: 'Vidéosurveillance & Sécurité',
      stock: 5,
      badge: '',
      description_fr: '',
      description_en: '',
      images: [],
      specs: { 'Garantie': '2 ans constructeur' },
      featured: false,
      visible: true
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      title_fr: item.title_fr,
      title_en: item.title_en || '',
      category_id: item.category_id,
      category_name: item.category_name,
      stock: item.stock || 1,
      badge: item.badge || '',
      description_fr: item.description_fr || '',
      description_en: item.description_en || '',
      images: Array.isArray(item.images) ? item.images : (item.image_url ? [item.image_url] : []),
      specs: item.specs || {},
      featured: !!item.featured,
      visible: item.visible !== false
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.title_fr.trim()) {
      showToast('Le titre français est obligatoire', 'error');
      return;
    }

    const slug = editingItem
      ? editingItem.slug
      : formData.title_fr
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '') + `-${Date.now().toString(36)}`;

    const payload = { ...formData, slug, updated_at: new Date().toISOString() };

    setSaving(true);
    try {
      if (editingItem) {
        const { data, error } = await supabase
          .from('catalog_items')
          .update(payload)
          .eq('id', editingItem.id)
          .select()
          .single();
        if (error) throw error;
        setItems((current) => current.map((item) => item.id === editingItem.id ? data : item));
        showToast('Article mis à jour !', 'success');
      } else {
        const { data, error } = await supabase
          .from('catalog_items')
          .insert(payload)
          .select()
          .single();
        if (error) throw error;
        setItems((current) => [data, ...current]);
        showToast('Nouvel article ajouté au catalogue !', 'success');
      }
      setModalOpen(false);
    } catch (err) {
      console.error('Catalog save failed:', err);
      showToast(`Échec de l'enregistrement : ${err.message}`, 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleVisibility = async (item) => {
    const nextVal = !item.visible;
    try {
      const { error } = await supabase.from('catalog_items').update({ visible: nextVal }).eq('id', item.id);
      if (error) throw error;
      setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, visible: nextVal } : entry));
      showToast(nextVal ? 'Article visible en ligne' : 'Article masqué du site', 'info');
    } catch (err) {
      console.error('Catalog visibility update failed:', err);
      showToast(`Échec de la mise à jour : ${err.message}`, 'error');
    }
  };

  const toggleFeatured = async (item) => {
    const nextVal = !item.featured;
    try {
      const { error } = await supabase.from('catalog_items').update({ featured: nextVal }).eq('id', item.id);
      if (error) throw error;
      setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, featured: nextVal } : entry));
    } catch (err) {
      console.error('Catalog featured update failed:', err);
      showToast(`Échec de la mise à jour : ${err.message}`, 'error');
    }
  };

  const handleDelete = async (itemId) => {
    if (!window.confirm('Confirmez-vous la suppression de cet article ?')) return;

    try {
      const { error } = await supabase.from('catalog_items').delete().eq('id', itemId);
      if (error) throw error;
      setItems((current) => current.filter((item) => item.id !== itemId));
      showToast('Article supprimé', 'info');
    } catch (err) {
      console.error('Catalog delete failed:', err);
      showToast(`Échec de la suppression : ${err.message}`, 'error');
    }
  };

  const filteredItems = items.filter((item) =>
    (item.title_fr || '').toLowerCase().includes(search.toLowerCase()) ||
    (item.category_name || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>Gestion du Catalogue Matériel</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Ajoutez et gérez les équipements affichés sur le site.
          </p>
        </div>

        <button disabled={loading || Boolean(loadError)} onClick={openCreateModal} className="btn-primary" style={{ height: '44px', fontSize: '0.88rem' }}>
          <Plus size={18} />
          <span>Ajouter un Article</span>
        </button>
      </div>

      {loadError && (
        <div role="alert" className="glass-card" style={{ padding: '1rem', marginBottom: '1.5rem', color: 'var(--status-danger)' }}>
          {loadError}
          <button type="button" className="btn-glass" onClick={retryLoadItems} style={{ marginLeft: '1rem', minHeight: '36px' }}>Réessayer</button>
        </div>
      )}

      {/* Search */}
      <div style={{ maxWidth: '400px', marginBottom: '1.5rem', position: 'relative' }}>
        <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
        <input
          type="text"
          placeholder="Rechercher par nom..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-input"
          style={{ paddingLeft: '38px', height: '40px', width: '100%', fontSize: '0.88rem' }}
        />
      </div>

      {/* Items Table / Cards */}
      {loading ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Chargement du catalogue...</div>
      ) : loadError ? null : filteredItems.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Aucun article dans le catalogue.
        </div>
      ) : (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {filteredItems.map((item) => {
          const coverImg = item.images?.[0] || item.image_url;

          return (
            <div
              key={item.id}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                opacity: item.visible ? 1 : 0.6,
                border: item.featured ? '1px solid var(--accent-yellow)' : '1px solid var(--border-subtle)'
              }}
            >
              {/* Cover Image & Badges */}
              <div style={{ position: 'relative', paddingTop: '55%', background: '#0a101d' }}>
                {coverImg && (
                  <img
                    src={coverImg}
                    alt={item.title_fr}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )}
                {!coverImg && (
                  <div
                    aria-label="Aucune photo du produit"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'grid',
                      placeItems: 'center',
                      color: 'var(--text-muted)',
                      fontSize: '0.85rem'
                    }}
                  >
                    Photo non disponible
                  </div>
                )}

                <div style={{ position: 'absolute', top: '8px', right: '8px', display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => toggleFeatured(item)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'rgba(7, 11, 20, 0.8)',
                      backdropFilter: 'blur(6px)',
                      color: item.featured ? '#2563eb' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title="Mettre en vedette (Featured)"
                  >
                    <Star size={16} fill={item.featured ? '#2563eb' : 'none'} />
                  </button>
                  <button
                    onClick={() => toggleVisibility(item)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'rgba(7, 11, 20, 0.8)',
                      backdropFilter: 'blur(6px)',
                      color: item.visible ? '#10b981' : '#ef4444',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title={item.visible ? 'Visible en ligne' : 'Masqué du public'}
                  >
                    {item.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: 700, textTransform: 'uppercase' }}>
                    {item.category_name || item.category_id}
                  </div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', margin: '0.35rem 0' }}>
                    {item.title_fr}
                  </h4>
                </div>

                {/* Edit & Delete Action Buttons */}
                <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <button
                    onClick={() => openEditModal(item)}
                    className="btn-glass"
                    style={{ flex: 1, height: '36px', fontSize: '0.82rem', justifyContent: 'center' }}
                  >
                    <Edit size={14} />
                    <span>Modifier</span>
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="btn-glass"
                    style={{ height: '36px', width: '36px', padding: 0, color: 'var(--status-danger)' }}
                    title="Supprimer"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(7, 11, 20, 0.85)',
            backdropFilter: 'blur(16px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
        >
          <div
            className="glass-card"
            style={{
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.35rem' }}>
                {editingItem ? 'Modifier le Produit' : 'Ajouter un Nouvel Équipement'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                style={{ color: 'var(--text-secondary)', padding: '4px' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Images Uploader with client-side compression */}
              <div>
                <label className="form-label" style={{ fontWeight: 700, marginBottom: '0.5rem', display: 'block' }}>
                  Photos du produit (depuis la caméra du téléphone ou fichiers)
                </label>
                <ImageUploader
                  images={formData.images}
                  onChange={(imgs) => setFormData({ ...formData, images: imgs })}
                  bucket="catalog"
                />
              </div>

              {/* Title FR / EN */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Titre (Français) *</label>
                  <input
                    type="text"
                    required
                    value={formData.title_fr}
                    onChange={(e) => setFormData({ ...formData, title_fr: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Titre (Anglais)</label>
                  <input
                    type="text"
                    value={formData.title_en}
                    onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Category & Badge */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Catégorie</label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => {
                      const cat = CATEGORIES.find((c) => c.id === e.target.value);
                      setFormData({
                        ...formData,
                        category_id: e.target.value,
                        category_name: cat ? cat.name_fr : e.target.value
                      });
                    }}
                    className="form-select"
                  >
                    {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name_fr}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Badge commercial (Optionnel)</label>
                  <input
                    type="text"
                    placeholder="Ex: Bestseller, Garantie 5 ans"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Description détaillée (Français)</label>
                <textarea
                  rows="3"
                  value={formData.description_fr}
                  onChange={(e) => setFormData({ ...formData, description_fr: e.target.value })}
                  className="form-textarea"
                />
              </div>

              {/* Toggles: Featured & Visible */}
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--accent-yellow)' }}
                  />
                  <span>Mettre en vedette (Featured Homepage)</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input
                    type="checkbox"
                    checked={formData.visible}
                    onChange={(e) => setFormData({ ...formData, visible: e.target.checked })}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--status-success)' }}
                  />
                  <span>Actif & Visible sur le site public</span>
                </label>
              </div>

              {/* Submit / Cancel */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setModalOpen(false)} className="btn-glass">
                  Annuler
                </button>
                <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '0 2rem' }}>
                  <Check size={18} />
                  <span>{saving ? 'Enregistrement...' : "Enregistrer l'Article"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
