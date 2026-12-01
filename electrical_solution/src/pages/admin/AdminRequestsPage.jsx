import { useState, useEffect } from 'react';
import {
  Inbox,
  Search,
  Phone,
  MessageCircle,
  Trash2,
  Download
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { getWhatsAppLink } from '../../lib/imageUtils';
import { useToast } from '../../context/ToastContext';

const STATUS_OPTIONS = [
  { value: 'new', label: 'Nouveau', color: '#2563eb' },
  { value: 'contacted', label: 'Contacté', color: '#00e5ff' },
  { value: 'scheduled', label: 'Visite Programmée', color: '#6366f1' },
  { value: 'in_progress', label: 'En Cours', color: '#2563eb' },
  { value: 'completed', label: 'Terminé / Recetté', color: '#10b981' },
  { value: 'cancelled', label: 'Annulé', color: '#ef4444' }
];

export default function AdminRequestsPage() {
  const { showToast } = useToast();
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [attachmentError, setAttachmentError] = useState('');

  const loadRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setAttachmentError('');
      const withPhotoLinks = await Promise.all((data || []).map(async (request) => {
        const storedPath = request.photo_url;
        const pathMatch = storedPath?.match(/\/object\/(?:public|sign)\/request-uploads\/(.+)$/);
        const path = pathMatch
          ? decodeURIComponent(pathMatch[1].split('?')[0])
          : storedPath && !/^https?:\/\//i.test(storedPath) ? storedPath : null;

        if (!path) {
          if (storedPath) setAttachmentError('Certains fichiers joints ne peuvent pas être ouverts. Vérifiez le dossier de stockage request-uploads.');
          return request;
        }
        try {
          const { data: signedUrl, error: signedUrlError } = await supabase.storage
            .from('request-uploads')
            .createSignedUrl(path, 60 * 60);
          if (signedUrlError) throw signedUrlError;
          if (!signedUrl?.signedUrl) throw new Error('Supabase did not return a signed request attachment URL.');
          return { ...request, photo_display_url: signedUrl.signedUrl };
        } catch (attachmentLoadError) {
          console.error('Request attachment link could not be created:', attachmentLoadError);
          setAttachmentError('Certains fichiers joints ne peuvent pas être ouverts. Vérifiez les règles du dossier request-uploads.');
          return request;
        }
      }));

      setRequests(withPhotoLinks);
    } catch (err) {
      console.error('Requests load failed:', err);
      setLoadError(`Impossible de charger les demandes : ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleStatusChange = async (reqId, newStatus) => {
    try {
      const { error } = await supabase.from('requests').update({ status: newStatus }).eq('id', reqId);
      if (error) throw error;
      setRequests((current) => current.map((request) => request.id === reqId ? { ...request, status: newStatus } : request));
      showToast(`Statut mis à jour : ${newStatus}`, 'success');
    } catch (err) {
      console.error('Request status update failed:', err);
      showToast(`Échec de la mise à jour : ${err.message}`, 'error');
    }
  };

  const handleNotesChange = async (reqId, notes) => {
    try {
      const { error } = await supabase.from('requests').update({ internal_notes: notes }).eq('id', reqId);
      if (error) throw error;
      setRequests((current) => current.map((request) => request.id === reqId ? { ...request, internal_notes: notes } : request));
    } catch (err) {
      console.error('Request notes update failed:', err);
      showToast(`Échec de l'enregistrement des notes : ${err.message}`, 'error');
    }
  };

  // Delete Request
  const handleDelete = async (reqId) => {
    if (!window.confirm('Confirmez-vous la suppression définitive de cette demande ?')) return;

    try {
      const { error } = await supabase.from('requests').delete().eq('id', reqId);
      if (error) throw error;
      setRequests((current) => current.filter((request) => request.id !== reqId));
      showToast('Demande supprimée', 'info');
    } catch (err) {
      console.error('Request delete failed:', err);
      showToast(`Échec de la suppression : ${err.message}`, 'error');
    }
  };

  const exportCSV = () => {
    const headers = ['ID', 'Nom', 'Téléphone', 'Ville', 'Service', 'Message', 'Statut', 'Date'];
    const escapeCell = (value) => {
      const safeValue = String(value ?? '').replace(/^[\s]*([=+\-@])/, "'$1");
      return `"${safeValue.replace(/"/g, '""')}"`;
    };
    const rows = filteredRequests.map((request) => [
      request.id, request.name, request.phone, request.city, request.service_id,
      request.message, request.status, request.created_at
    ].map(escapeCell).join(','));
    const csvContent = [headers.map(escapeCell).join(','), ...rows].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csvContent], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `demandes_electrical_solutions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      (request.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (request.phone || '').includes(search) ||
      request.city?.toLowerCase().includes(search.toLowerCase()) ||
      request.message?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem'
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.35rem' }}>Demandes & Devis Clients</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Suivez le cycle de vie de chaque demande de l'appel initial à la signature
          </p>
        </div>

        <button onClick={exportCSV} disabled={loading || Boolean(loadError)} className="btn-glass" style={{ height: '42px', fontSize: '0.85rem' }}>
          <Download size={16} />
          <span>Exporter CSV</span>
        </button>
      </div>

      {loadError && <div role="alert" className="glass-card" style={{ padding: '1rem', marginBottom: '1.5rem', color: 'var(--status-danger)' }}>{loadError}</div>}
      {attachmentError && <div role="alert" className="glass-card" style={{ padding: '1rem', marginBottom: '1.5rem', color: 'var(--status-warning)' }}>{attachmentError}</div>}

      {/* Filter and Search Bar */}
      <div
        className="glass-card"
        style={{
          padding: '1.25rem',
          marginBottom: '1.75rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center'
        }}
      >
        <div style={{ flex: 1, minWidth: '220px', position: 'relative' }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Rechercher nom, téléphone, ville..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '38px', height: '40px', width: '100%', fontSize: '0.88rem' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
          <button
            onClick={() => setStatusFilter('all')}
            className={statusFilter === 'all' ? 'btn-primary' : 'btn-glass'}
            style={{ height: '38px', fontSize: '0.8rem', padding: '0 1rem' }}
          >
            Tous ({requests.length})
          </button>
          {STATUS_OPTIONS.map((st) => (
            <button
              key={st.value}
              onClick={() => setStatusFilter(st.value)}
              className={statusFilter === st.value ? 'btn-primary' : 'btn-glass'}
              style={{ height: '38px', fontSize: '0.8rem', padding: '0 0.85rem', whiteSpace: 'nowrap' }}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Requests List */}
      {loading ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Chargement des demandes...</div>
      ) : loadError ? null : filteredRequests.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Inbox size={42} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
          <p>Aucune demande ne correspond à ce filtre.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredRequests.map((req) => {
            const currentStatusObj = STATUS_OPTIONS.find((s) => s.value === req.status) || STATUS_OPTIONS[0];
            const waCustomerLink = getWhatsAppLink(
              req.phone,
              `Bonjour ${req.name}, je suis le chargé d'affaires Electrical Solutions au sujet de votre demande de devis :`
            );

            return (
              <div
                key={req.id}
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  borderLeft: `4px solid ${currentStatusObj.color}`
                }}
              >
                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.35rem' }}>
                      <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)' }}>{req.name}</h3>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-pill)',
                          background: `${currentStatusObj.color}20`,
                          color: currentStatusObj.color,
                          border: `1px solid ${currentStatusObj.color}50`
                        }}
                      >
                        {currentStatusObj.label}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
                      <span>Ville : <strong>{req.city || 'Non précisée'}</strong></span>
                      <span>Service : <strong>{req.service_id}</strong></span>
                      <span>Date : {new Date(req.created_at).toLocaleDateString('fr-FR')}</span>
                    </div>
                  </div>

                  {/* 1-Tap Customer Actions: Call & WhatsApp */}
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <a
                      href={`tel:${req.phone}`}
                      className="btn-glass"
                      style={{ height: '38px', padding: '0 0.85rem', fontSize: '0.82rem', color: 'var(--accent-amber)', borderColor: 'rgba(37, 99, 235, 0.3)' }}
                    >
                      <Phone size={15} />
                      <span>{req.phone}</span>
                    </a>

                    <a
                      href={waCustomerLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp"
                      style={{ height: '38px', padding: '0 0.85rem', fontSize: '0.82rem' }}
                    >
                      <MessageCircle size={15} />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      onClick={() => handleDelete(req.id)}
                      className="btn-glass"
                      style={{ height: '38px', width: '38px', padding: 0, color: 'var(--status-danger)' }}
                      title="Supprimer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Message Body */}
                <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {req.message}
                </div>

                {/* Optional Attached Photo */}
                {req.photo_display_url && (
                  <div>
                    <a href={req.photo_display_url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', color: 'var(--accent-cyan)', textDecoration: 'underline' }}>
                      Voir la photo jointe par le client →
                    </a>
                  </div>
                )}

                {/* Status Change & Internal Notes */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                      Changer l'état :
                    </label>
                    <select
                      value={req.status}
                      onChange={(e) => handleStatusChange(req.id, e.target.value)}
                      className="form-select"
                      style={{ height: '38px', fontSize: '0.85rem', width: '100%' }}
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st.value} value={st.value}>
                          {st.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                      Notes internes & suivi technique :
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Devis 1.2M envoyé le 24/11, relance prévue demain"
                      defaultValue={req.internal_notes || ''}
                      onBlur={(e) => handleNotesChange(req.id, e.target.value)}
                      className="form-input"
                      style={{ height: '38px', fontSize: '0.85rem', width: '100%' }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
