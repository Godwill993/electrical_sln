import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle2, MessageCircle, AlertCircle, Upload, ShieldCheck, FileText } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { SERVICES, CITIES_SERVED } from '../../lib/constants';
import { getWhatsAppLink, compressImage } from '../../lib/imageUtils';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

export default function QuoteFormSection() {
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const { showToast } = useToast();
  const isFr = i18n.language.startsWith('fr');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service_id: SERVICES[0]?.id || 'house-wiring',
    city: 'Yaoundé',
    message: '',
    honeypot: ''
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError(isFr ? 'Le fichier ne doit pas dépasser 10 Mo.' : 'File must not exceed 10MB.');
      return;
    }

    try {
      const compressed = await compressImage(file, 1600, 0.8);
      setSelectedFile(compressed);
      setError('');
    } catch {
      setSelectedFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.honeypot) {
      setSubmitted(true);
      return;
    }

    if (!formData.name.trim() || formData.name.length < 2) {
      setError(isFr ? 'Veuillez saisir votre nom ou raison sociale.' : 'Please enter your name or company.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 7) {
      setError(isFr ? 'Veuillez renseigner un numéro de téléphone valide.' : 'Please enter a valid phone number.');
      return;
    }
    if (!formData.message.trim() || formData.message.length < 5) {
      setError(isFr ? 'Veuillez décrire brièvement la prestation attendue.' : 'Please describe your requirements.');
      return;
    }

    setSubmitting(true);

    try {
      let photoUrl = null;

      if (selectedFile && isSupabaseConfigured()) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('request-uploads')
          .upload(fileName, selectedFile);

        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from('request-uploads')
            .getPublicUrl(fileName);
          photoUrl = urlData?.publicUrl || null;
        }
      }

      const requestPayload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        service_id: formData.service_id,
        city: formData.city,
        message: formData.message.trim(),
        photo_url: photoUrl,
        status: 'new',
        created_at: new Date().toISOString()
      };

      if (isSupabaseConfigured()) {
        const { error: insertError } = await supabase.from('requests').insert([requestPayload]);
        if (insertError) throw insertError;
      } else {
        const existing = JSON.parse(localStorage.getItem('es_requests') || '[]');
        existing.unshift({ id: `req-${Date.now()}`, ...requestPayload });
        localStorage.setItem('es_requests', JSON.stringify(existing));
      }

      setSubmitted(true);
      showToast(isFr ? 'Votre demande a bien été envoyée.' : 'Your request has been sent.', 'success');
    } catch (err) {
      console.error('Submit error:', err);
      setError(isFr ? "Erreur de transmission. Vous pouvez nous joindre directement via WhatsApp." : "Transmission error. Please contact our dispatch via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappPrefill = getWhatsAppLink(
    settings.whatsapp_raw || settings.whatsapp,
    `Bonjour Electrical Solutions, je suis ${formData.name || 'Client'}. Je souhaite demander un devis pour : ${formData.service_id} à ${formData.city}. Voici mon besoin : ${formData.message || '...'}`
  );

  return (
    <section id="quote" style={{ padding: '4.5rem 0', scrollMarginTop: '80px' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="badge-status badge-amber" style={{ marginBottom: '0.75rem' }}>
              <span>{isFr ? 'Parlons de votre projet' : 'Tell us about your project'}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.3rem)', marginBottom: '0.5rem' }}>
              {t('quote.title')}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
              {t('quote.subtitle')}
            </p>
          </div>

          <div className="glass-card" style={{ padding: '2.5rem 2rem', background: 'var(--bg-surface)' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'var(--signal-green-subtle)',
                    border: '1px solid var(--signal-green)',
                    color: 'var(--signal-green)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.25rem auto'
                  }}
                >
                  <CheckCircle2 size={32} />
                </div>
                <h3 style={{ marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                  {t('quote.successTitle')}
                </h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto 2rem auto', lineHeight: 1.6, fontSize: '0.92rem' }}>
                  {t('quote.successMsg')}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <a href={whatsappPrefill} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                    <MessageCircle size={17} />
                    <span>{isFr ? 'Continuer l’échange sur WhatsApp' : 'Open WhatsApp Chat'}</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        service_id: SERVICES[0]?.id || 'house-wiring',
                        city: 'Yaoundé',
                        message: '',
                        honeypot: ''
                      });
                      setSelectedFile(null);
                    }}
                    className="btn-glass"
                  >
                    <span>{isFr ? 'Transmettre un autre dossier' : 'Submit another request'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="field_verification"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  style={{ display: 'none' }}
                  tabIndex="-1"
                  autoComplete="off"
                />

                {error && (
                  <div
                    style={{
                      background: 'rgba(239, 68, 68, 0.12)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      color: '#ef4444',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      marginBottom: '1.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      fontSize: '0.88rem'
                    }}
                  >
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                )}

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '1.25rem'
                  }}
                >
                  <div className="form-group">
                    <label className="form-label">{t('quote.nameLabel')} *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Ing. Nana Armand (Sarl ABC) ou M. Talla"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t('quote.phoneLabel')} *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Ex: +237 670 00 00 00"
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '1.25rem'
                  }}
                >
                  <div className="form-group">
                    <label className="form-label">{t('quote.serviceLabel')}</label>
                    <select
                      className="form-select"
                      value={formData.service_id}
                      onChange={(e) => setFormData({ ...formData, service_id: e.target.value })}
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {isFr ? s.titleFr : s.titleEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t('quote.cityLabel')}</label>
                    <select
                      className="form-select"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    >
                      {CITIES_SERVED.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name} ({c.region})
                        </option>
                      ))}
                      <option value="Autre Région">{isFr ? 'Autre ville au Cameroun' : 'Other Cameroon locality'}</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{t('quote.messageLabel')} *</label>
                  <textarea
                    required
                    rows="3"
                    placeholder={
                      isFr
                        ? 'Décrivez le problème ou les travaux souhaités. Vous pouvez ajouter les appareils concernés et préciser si le problème revient souvent.'
                        : 'Describe the problem or work you need. You can mention which appliances are involved and whether the problem happens often.'
                    }
                    className="form-textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {/* Upload Section */}
                <div className="form-group" style={{ marginBottom: '1.75rem' }}>
                  <label className="form-label">{t('quote.photoUploadLabel')}</label>
                  <label
                    style={{
                      border: '1px dashed var(--border-strong)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.65rem',
                      cursor: 'pointer',
                      background: 'rgba(255, 255, 255, 0.02)',
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <Upload size={18} color="var(--amber-primary)" />
                    <span>
                      {selectedFile ? selectedFile.name : (isFr ? 'Joindre une photo du tableau existant ou plan (max 10Mo)' : 'Attach existing panel photo or plan (max 10MB)')}
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'center' }}>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary"
                    style={{
                      width: '100%',
                      maxWidth: '380px',
                      height: '48px',
                      fontSize: '0.95rem',
                      opacity: submitting ? 0.7 : 1
                    }}
                  >
                    <Send size={16} />
                    <span>{submitting ? t('quote.sending') : t('quote.submitBtn')}</span>
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <ShieldCheck size={14} color="var(--signal-green)" />
                    <span>{isFr ? 'Vos informations servent à répondre à votre demande.' : 'Your details are used to respond to your request.'}</span>
                  </div>

                  <a
                    href={whatsappPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                    style={{ width: '100%', maxWidth: '380px', height: '44px', justifyContent: 'center' }}
                  >
                    <MessageCircle size={16} />
                    <span>{isFr ? 'Transmettre directement par WhatsApp' : 'Submit Directly via WhatsApp'}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
