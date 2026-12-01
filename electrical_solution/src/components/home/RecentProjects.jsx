import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeftRight, CheckCircle2, MapPin, Wrench } from 'lucide-react';
import { BEFORE_AFTER_PROJECTS } from '../../lib/constants';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { getLocalAsset, LOCAL_ASSET_URLS } from '../../assets';
import { ScrollReveal } from '../common/MotionPrimitives';

export default function RecentProjects({ showEmptyState = false }) {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language.startsWith('fr');
  const [projects, setProjects] = useState(BEFORE_AFTER_PROJECTS);

  useEffect(() => {
    let active = true;

    const loadProjects = async () => {
      if (!isSupabaseConfigured()) {
        try {
          const saved = JSON.parse(localStorage.getItem('es_projects') || '[]');
          if (active) setProjects(Array.isArray(saved) ? saved : []);
        } catch (error) {
          console.error('Could not load saved projects:', error);
          if (active) setProjects([]);
        }
        return;
      }

      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });
        if (error) throw error;
        if (active) setProjects(data || []);
      } catch (error) {
        console.error('Could not load projects:', error);
        if (active) setProjects([]);
      }
    };

    loadProjects();
    return () => {
      active = false;
    };
  }, []);

  const [sliderPos, setSliderPos] = useState({});

  const handleSliderMove = (id, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPos((prev) => ({ ...prev, [id]: percent }));
  };

  const projectsWithPhotos = projects.filter((project) => project.before_img && project.after_img);

  if (projectsWithPhotos.length === 0) {
    return showEmptyState ? (
      <div className="container">
        <div className="craft-card" style={{ padding: '2rem', color: 'var(--text-secondary)' }}>
          {isFr ? 'Les photos de nos réalisations seront ajoutées ici.' : 'Photos of our work will appear here.'}
        </div>
      </div>
    ) : null;
  }

  return (
    <section style={{ padding: '4.5rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
          <div className="badge-status badge-amber" style={{ marginBottom: '0.75rem' }}>
            <span>{isFr ? 'Photos de nos travaux' : 'Photos of our work'}</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.3rem)', marginBottom: '0.5rem' }}>
            {t('projects.title')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            {t('projects.subtitle')}
          </p>
        </div>

        {/* Projects Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {projectsWithPhotos.map((proj) => {
            const pos = sliderPos[proj.id] ?? 50;
            const title = isFr ? proj.title_fr : proj.title_en;
            const desc = isFr ? proj.description_fr : proj.description_en;

            return (
              <div
                key={proj.id}
                className="glass-card project-row-grid"
                style={{
                  padding: '1.75rem',
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  gap: '2rem',
                  alignItems: 'center'
                }}
              >
                {/* Before / After Slider */}
                <div
                  onMouseMove={(e) => handleSliderMove(proj.id, e)}
                  onTouchMove={(e) => handleSliderMove(proj.id, e)}
                  role="slider"
                  tabIndex={0}
                  aria-label={isFr ? `Comparer les photos de ${title}` : `Compare photos for ${title}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={pos}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                    e.preventDefault();
                    setSliderPos((prev) => ({
                      ...prev,
                      [proj.id]: Math.max(0, Math.min(100, (prev[proj.id] ?? 50) + (e.key === 'ArrowRight' ? 5 : -5)))
                    }));
                  }}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '300px',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    cursor: 'ew-resize',
                    touchAction: 'none',
                    userSelect: 'none',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  {/* After Image */}
                  <img
                    src={proj.after_img}
                    alt={isFr ? 'Après les travaux' : 'After the work'}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      background: 'rgba(16, 185, 129, 0.9)',
                      color: '#ffffff',
                      padding: '0.2rem 0.65rem',
                      borderRadius: '4px',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      zIndex: 2
                    }}
                  >
                    {isFr ? 'APRÈS' : 'AFTER'}
                  </span>

                  {/* Before Image Clipped */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: `${pos}%`,
                      height: '100%',
                      overflow: 'hidden',
                      zIndex: 3
                    }}
                  >
                    <img
                      src={proj.before_img}
                      alt={isFr ? 'Avant les travaux' : 'Before the work'}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        maxWidth: 'none',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        left: '12px',
                        background: 'rgba(239, 68, 68, 0.9)',
                        color: '#ffffff',
                        padding: '0.2rem 0.65rem',
                        borderRadius: '4px',
                        fontSize: '0.72rem',
                        fontWeight: 700
                      }}
                    >
                      {isFr ? 'AVANT' : 'BEFORE'}
                    </span>
                  </div>

                  {/* Divider line & handle */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: `${pos}%`,
                      width: '2px',
                      background: 'var(--amber-primary)',
                      zIndex: 4,
                      transform: 'translateX(-50%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: 'var(--amber-primary)',
                        color: '#000000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.5)'
                      }}
                    >
                      <ArrowLeftRight size={13} />
                    </div>
                  </div>
                </div>

                {/* Technical Report Details */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--amber-primary)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                    <MapPin size={14} />
                    <span>{proj.location}</span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                    {title}
                  </h3>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {desc}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', fontSize: '0.78rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.25rem 0.65rem', borderRadius: '4px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)' }}>
                      <CheckCircle2 size={13} color="var(--signal-green)" />
                      <span>{isFr ? 'Travaux terminés' : 'Work completed'}</span>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '0.25rem 0.65rem', borderRadius: '6px', background: 'var(--navy-950)', border: '1px solid var(--border-subtle)' }}>
                      <CheckCircle2 size={13} color="var(--signal-green)" />
                      <span>{isFr ? 'Photos avant et après' : 'Before and after photos'}</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Field Photo Gallery Strip */}
        <ScrollReveal direction="up" delay={0.12}>
          <div style={{ marginTop: '3.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--site-blue)' }}>
                {isFr ? 'Galerie de Chantiers au Cameroun' : 'Cameroon Field Gallery'}
              </h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {isFr ? 'Photos réelles de nos interventions' : 'Real photos from our installations'}
              </span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                gap: '0.9rem'
              }}
            >
              {LOCAL_ASSET_URLS.slice(0, 8).map((_, idx) => (
                <div
                  key={idx}
                  className="craft-card"
                  style={{
                    height: '150px',
                    overflow: 'hidden',
                    borderRadius: '16px',
                    padding: 0
                  }}
                >
                  <img
                    src={getLocalAsset(idx)}
                    alt={isFr ? `Chantier Electrical Solutions ${idx + 1}` : `Electrical Solutions project ${idx + 1}`}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .project-row-grid {
            grid-template-columns: 1.2fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
