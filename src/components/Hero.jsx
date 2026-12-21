import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const CATEGORY_PHOTOS = {
  '01': '/assets/real-laundry-wash.jpg',
  '02': '/assets/real-marble-shine.jpg',
  '03': '/assets/real-toilet-care.jpg',
  '04': '/assets/real-dishwash-kitchen.jpg',
  '05': '/assets/real-hand-wash.jpg',
  '06': '/assets/mosaic-home-luxury.jpg',
  '07': '/assets/real-deep-phenyl.jpg',
  '08': '/assets/real-pool-water.jpg',
  '09': '/assets/rnd-quality.jpg',
  '10': '/assets/lab-glassware.jpg',
  '11': '/assets/cat-auto-care.jpg',
  '12': '/assets/cat-chemicals-lab.jpg',
  '13': '/assets/mosaic-water-purity.jpg',
  '14': '/assets/products-care.jpg',
};

export default function Hero() {
  const { categories } = useStore();
  const [active, setActive] = useState(0);
  const videoRef = useRef(null);

  const slides = useMemo(() => {
    return categories.map((cat, idx) => {
      const topNames = cat.items
        .slice(0, 4)
        .map((i) => i.name)
        .join(' · ');
      return {
        id: cat.id,
        badge: `Category ${cat.id} of ${categories.length} · ${cat.items.length} Formulations`,
        title: cat.title,
        sub: `${topNames}${cat.items.length > 4 ? ` & ${cat.items.length - 4} more batch-verified formulations.` : '.'}`,
        caption: `${cat.id} — ${cat.title}`,
        type: idx === 0 ? 'video' : 'image',
        src: idx === 0 ? '/assets/hero-lab-video.webm' : CATEGORY_PHOTOS[cat.id] || cat.image,
        poster: CATEGORY_PHOTOS[cat.id] || cat.image,
      };
    });
  }, [categories]);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid && active === 0) {
      vid.playbackRate = 0.85;
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  }, [active]);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[active] || slides[0];
  const prevSlide = () => setActive((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % slides.length);

  if (!current) return null;

  return (
    <section className="radsann-split-hero">
      <div className="container radsann-split-grid">
        {/* Left 7 Columns: All 14 Categories Auto-Playing Editorial Showcase */}
        <div className="radsann-split-left" key={current.id}>
          <div className="radsann-gold-pill">
            <span className="radsann-gold-dot" />
            <span>{current.badge}</span>
          </div>

          <h1 className="radsann-split-h1">{current.title}</h1>

          <p className="radsann-split-sub">{current.sub}</p>

          <div className="radsann-split-actions">
            <Link to="/solutions#catalogue" className="radsann-pill-ink">
              <span>Explore All 85 Products</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/contact" className="radsann-pill-outline">
              B2B Wholesale Quote
            </Link>
          </div>

          <div className="radsann-split-controls">
            <div className="radsann-hero-dots radsann-dots-14" role="tablist" aria-label="All 14 category slides">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`radsann-dot radsann-dot-light${idx === active ? ' active' : ''}`}
                  onClick={() => setActive(idx)}
                  aria-label={`Category ${s.id}: ${s.title}`}
                  title={`${s.id} — ${s.title}`}
                />
              ))}
            </div>
            <div className="radsann-arrow-pair">
              <button type="button" onClick={prevSlide} aria-label="Previous category">←</button>
              <button type="button" onClick={nextSlide} aria-label="Next category">→</button>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Auto-Sliding Framed Visual Showcase for All 14 Categories */}
        <div className="radsann-split-right">
          <div className="radsann-media-frame">
            <div
              className="radsann-media-track"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {slides.map((slide) => (
                <div className="radsann-media-slide" key={slide.id}>
                  {slide.type === 'video' ? (
                    <video
                      ref={videoRef}
                      className="botanical-hero-video-stable"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      poster={slide.poster}
                      onCanPlay={() => {
                        if (videoRef.current) videoRef.current.playbackRate = 0.85;
                      }}
                    >
                      <source src={slide.src} type="video/webm" />
                    </video>
                  ) : (
                    <img src={slide.src} alt={slide.title} className="radsann-media-img" />
                  )}
                </div>
              ))}
            </div>

            <div className="radsann-media-badge">
              <span>{String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
              <strong>{current.caption}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
