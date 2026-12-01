import React, { useState, useEffect, useMemo } from 'react';
import {
  Inbox,
  Search,
  Filter,
  Phone,
  MessageCircle,
  Trash2,
  Download,
  Calendar,
  User,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { getWhatsAppLink } from '../../lib/imageUtils';
import { useToast } from '../../context/ToastContext';
import { SERVICES } from '../../lib/constants';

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
  const [selectedReq, setSelectedReq] = useState(null);

  // Load requests
  const loadRequests = async () => {
    setLoading(true);
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('requests')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setRequests(data || []);
      } catch (err) {
        console.warn('Requests load note:', err);
      } finally {
        setLoading(false);
      }
    } else {
      const local = JSON.parse(localStorage.getItem('es_requests') || '[]');
      setRequests(Array.isArray(local) ? local : []);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  // Update Status
  const handleStatusChange = async (reqId, newStatus) => {
    const updated = requests.map((r) => (r.id === reqId ? { ...r, status: newStatus } : r));
    setRequests(updated);

    if (isSupabaseConfigured()) {
      await supabase.from('requests').update({ status: newStatus }).eq('id', reqId);
    } else {
      localStorage.setItem('es_requests', JSON.stringify(updated));
    }
    showToast(`Statut mis à jour : ${newStatus}`, 'success');
  };

  // Update Notes
  const handleNotesChange = async (reqId, notes) => {
    const updated = requests.map((r) => (r.id === reqId ? { ...r, internal_notes: notes } : r));
    setRequests(updated);

    if (isSupabaseConfigured()) {
      await supabase.from('requests').update({ internal_notes: notes }).eq('id', reqId);
    } else {
      localStorage.setItem('es_requests', JSON.stringify(updated));
    }
  };

  // Delete Request
  const handleDelete = async (reqId) => {
    if (!window.confirm('Confirmez-vous la suppression définitive de cette demande ?')) return;

    const filtered = requests.filter((r) => r.id !== reqId);
    setRequests(filtered);

    if (isSupabaseConfigured()) {
      await supabase.from('requests').delete().eq('id', reqId);
    } else {
      localStorage.setItem('es_requests', JSON.stringify(filtered));
    }
    showToast('Demande supprimée', 'info');
  };

  // Export to CSV
  const exportCSV = () => {
    const headers = ['ID', 'Nom', 'Téléphone', 'Ville', 'Service', 'Message', 'Statut', 'Date'];
    const rows = filteredRequests.map((r) => [
      r.id,
      `"${r.name}"`,
      `"${r.phone}"`,
      `"${r.city}"`,
      `"${r.service_id}"`,
      `"${r.message.replace(/"/g, '""')}"`,
      r.status,
      r.created_at
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `demandes_electrical_solutions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const matchesSearch =
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.phone.includes(search) ||
        r.city?.toLowerCase().includes(search.toLowerCase()) ||
        r.message?.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [requests, search, statusFilter]);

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

        <button onClick={exportCSV} className="btn-glass" style={{ height: '42px', fontSize: '0.85rem' }}>
          <Download size={16} />
          <span>Exporter CSV</span>
        </button>
      </div>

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
      {filteredRequests.length === 0 ? (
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
                {req.photo_url && (
                  <div>
                    <a href={req.photo_url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', color: 'var(--accent-cyan)', textDecoration: 'underline' }}>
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
