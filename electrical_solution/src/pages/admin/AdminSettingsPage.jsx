import { useState } from 'react';
import { Save, Phone } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useSettings();
  const { role } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({ ...settings });
  const [saving, setSaving] = useState(false);

  // Restrict to Owner
  if (role !== 'owner') {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--status-danger)' }}>Accès Réservé au Propriétaire (Owner)</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          Seul le propriétaire peut modifier les paramètres de l'entreprise.
        </p>
      </div>
    );
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings(form);
      showToast('Coordonnées mises à jour.', 'success');
    } catch (err) {
      showToast(`Erreur: ${err.message}`, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '860px' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>Coordonnées</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Mettez à jour le téléphone, WhatsApp, l’adresse et l’adresse courriel.
        </p>
      </div>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Contact Numbers Section */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Phone size={20} color="var(--accent-yellow)" />
            <span>Coordonnées Officielles & Boutons Appel / WhatsApp</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Nom de l'entreprise</label>
              <input
                type="text"
                value={form.company_name}
                onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Téléphone standard (Appels)</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Numéro WhatsApp affiché</label>
              <input
                type="text"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">WhatsApp brut (ex: 237670000000)</label>
              <input
                type="text"
                value={form.whatsapp_raw}
                onChange={(e) => setForm({ ...form, whatsapp_raw: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Numéro à contacter pour les dépannages</label>
              <input
                type="text"
                value={form.emergency_phone}
                onChange={(e) => setForm({ ...form, emergency_phone: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Email de contact</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
            <label className="form-label">Adresse physique du siège</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="form-input"
            />
          </div>
        </div>

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" disabled={saving} className="btn-primary" style={{ padding: '0 2.5rem', height: '50px' }}>
            <Save size={18} />
            <span>{saving ? 'Enregistrement...' : 'Enregistrer les Modifications'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
