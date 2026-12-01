import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import './FlyerCarousel.css';

const ROTATION_DURATION = 6000;

export default function FlyerCarousel() {
  const { t, i18n } = useTranslation();
  const [promotions, setPromotions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const isFr = i18n.language.startsWith('fr');

  useEffect(() => {
    let active = true;

    const loadPromotions = async () => {
      const { data, error } = await supabase
        .from('promotions')
        .select('*')
        .eq('active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Promotions could not be loaded:', error.message);
        return;
      }

      if (active) setPromotions(data || []);
    };

    loadPromotions();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (promotions.length < 2 || isPaused) return undefined;
    const timer = window.setTimeout(() => {
      setCurrentIndex((index) => (index + 1) % promotions.length);
    }, ROTATION_DURATION);
    return () => window.clearTimeout(timer);
  }, [currentIndex, isPaused, promotions.length]);

  if (promotions.length === 0) return null;

  const promotion = promotions[currentIndex % promotions.length];
  const title = isFr ? promotion.title_fr : promotion.title_en;
  const description = isFr ? promotion.description_fr : promotion.description_en;
  const move = (direction) => {
    setCurrentIndex((index) => (index + direction + promotions.length) % promotions.length);
    setIsPaused(false);
  };

  return (
    <section className="promo-rail" aria-label={t('promotions.title')}>
      <div className="promo-rail__inner">
        <header className="promo-rail__header">
          <div>
            <span className="promo-rail__eyebrow">{t('promotions.eyebrow')}</span>
            <h2 className="promo-rail__heading">{t('promotions.title')}</h2>
          </div>
          <div className="promo-rail__controls" aria-label={t('promotions.title')}>
            <span className="promo-rail__count" aria-live="polite">
              {String(currentIndex + 1).padStart(2, '0')} / {String(promotions.length).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => move(-1)} aria-label={t('promotions.previous')} title={t('promotions.previous')}>
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? t('promotions.resume') : t('promotions.pause')}
              title={isPaused ? t('promotions.resume') : t('promotions.pause')}
            >
              {isPaused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => move(1)} aria-label={t('promotions.next')} title={t('promotions.next')}>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div
          className="promo-rail__slide"
          key={promotion.id}
          onPointerDown={(event) => {
            touchStartX.current = event.clientX;
          }}
          onPointerUp={(event) => {
            if (touchStartX.current !== null) {
              const distance = event.clientX - touchStartX.current;
              if (Math.abs(distance) > 55) move(distance > 0 ? -1 : 1);
            }
            touchStartX.current = null;
          }}
          onPointerCancel={() => {
            touchStartX.current = null;
          }}
        >
          <div className="promo-rail__copy">
            <div className="promo-rail__progress" aria-label={t('promotions.title')}>
              <span className={isPaused ? 'is-paused' : ''} style={{ '--rotation-duration': `${ROTATION_DURATION}ms` }} />
            </div>
            <span className="promo-rail__active-label">{t('promotions.eyebrow')}</span>
            <h3>{title}</h3>
            {description && <p>{description}</p>}
            {promotion.link_url && (
              <a className="promo-rail__link" href={promotion.link_url} target="_blank" rel="noopener noreferrer">
                {t('promotions.learnMore')}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="promo-rail__art">
            <img src={promotion.image_url} alt={title || t('promotions.title')} />
          </div>
        </div>
      </div>
    </section>
  );
}