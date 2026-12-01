import React, { useState } from 'react';
import { Upload, X, CheckCircle, Image as ImageIcon, Sparkles } from 'lucide-react';
import { compressImage } from '../../lib/imageUtils';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';

/**
 * ImageUploader with Client-Side Compression (Max 1600px, WebP/JPEG ~80%)
 * Supports uploading multiple images from phone camera or gallery, setting cover image, and drag/order.
 */
export default function ImageUploader({ images = [], onChange, bucket = 'catalog' }) {
  const [uploading, setUploading] = useState(false);
  const { showToast } = useToast();

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    const newImageUrls = [];

    for (const file of files) {
      try {
        // Compress client-side
        const compressed = await compressImage(file, 1600, 0.8);

        if (isSupabaseConfigured()) {
          const fileExt = compressed.name.split('.').pop();
          const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

          const { error: uploadError } = await supabase.storage
            .from(bucket)
            .upload(fileName, compressed);

          if (uploadError) throw uploadError;

          const { data: urlData } = supabase.storage
            .from(bucket)
            .getPublicUrl(fileName);

          if (urlData?.publicUrl) {
            newImageUrls.push(urlData.publicUrl);
          }
        } else {
          // Local data URL preview for demo
          const reader = new FileReader();
          await new Promise((resolve) => {
            reader.onload = (event) => {
              newImageUrls.push(event.target.result);
              resolve();
            };
            reader.readAsDataURL(compressed);
          });
        }
      } catch (err) {
        console.error('Upload error:', err);
        showToast(`Erreur d'upload: ${err.message}`, 'error');
      }
    }

    setUploading(false);
    if (newImageUrls.length > 0) {
      onChange([...images, ...newImageUrls]);
      showToast(`${newImageUrls.length} image(s) ajoutée(s) et compressée(s) !`, 'success');
    }
  };

  const removeImage = (index) => {
    const next = images.filter((_, i) => i !== index);
    onChange(next);
  };

  const setCover = (index) => {
    if (index === 0) return;
    const selected = images[index];
    const remaining = images.filter((_, i) => i !== index);
    onChange([selected, ...remaining]);
  };

  return (
    <div>
      {/* Upload trigger button */}
      <label
        style={{
          border: '2px dashed var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.65rem',
          cursor: uploading ? 'not-allowed' : 'pointer',
          background: 'rgba(255, 255, 255, 0.02)',
          transition: 'all 0.2s ease',
          marginBottom: '1.25rem'
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-subtle)')}
      >
        <Upload size={28} color="var(--accent-cyan)" />
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            {uploading ? 'Compression & Envoi en cours...' : 'Prendre une photo ou sélectionner depuis la galerie'}
          </span>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Compression auto WebP &lt; 1600px (~80%) pour économie data mobile
          </p>
        </div>
        <input
          type="file"
          multiple
          accept="image/*"
          disabled={uploading}
          onChange={handleFiles}
          style={{ display: 'none' }}
        />
      </label>

      {/* Uploaded Images List with Set Cover and Delete */}
      {images.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
            gap: '0.75rem'
          }}
        >
          {images.map((url, idx) => (
            <div
              key={idx}
              style={{
                position: 'relative',
                paddingTop: '100%',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: idx === 0 ? '2px solid var(--accent-yellow)' : '1px solid var(--border-subtle)',
                background: '#e2e8f0'
              }}
            >
              <img
                src={url}
                alt="uploaded"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />

              {/* Cover badge */}
              {idx === 0 ? (
                <span
                  style={{
                    position: 'absolute',
                    top: '4px',
                    left: '4px',
                    background: 'var(--accent-yellow)',
                    color: '#ffffff',
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-sm)'
                  }}
                >
                  Couverture
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setCover(idx)}
                  style={{
                    position: 'absolute',
                    bottom: '4px',
                    left: '4px',
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: '#ffffff',
                    fontSize: '0.62rem',
                    padding: '2px 5px',
                    borderRadius: '4px'
                  }}
                >
                  Définir couv.
                </button>
              )}

              {/* Remove button */}
              <button
                type="button"
                onClick={() => removeImage(idx)}
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'rgba(239, 68, 68, 0.9)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
