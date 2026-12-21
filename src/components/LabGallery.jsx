import { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function LabGallery() {
  const { gallery: LAB_ITEMS } = useStore();
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const slideBy = (dir) => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    const step = Math.min(420, el.clientWidth * 0.8);
    if (dir > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (dir < 0 && el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => slideBy(1), 4200);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="section-pad">
      <div className="container">
        <div className="gallery-header reveal visible">
          <div>
            <div className="galaxy-section-head" style={{ marginBottom: '8px' }}>
              <span className="galaxy-slash" aria-hidden="true">/</span>
              <h2 className="display-heading">
                Laboratory <span className="serif">precision</span> behind every bottle.
              </h2>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <p className="lead-copy" style={{ maxWidth: '380px', fontSize: '0.96rem' }}>
              Auto-sliding showcase of our calibrated glassware, testing, and formulations.
            </p>
            <div className="gallery-slider-btns">
              <button
                type="button"
                className="gallery-nav-btn"
                onClick={() => slideBy(-1)}
                aria-label="Previous lab photo"
              >
                ←
              </button>
              <button
                type="button"
                className="gallery-nav-btn"
                onClick={() => slideBy(1)}
                aria-label="Next lab photo"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div
          className="lab-slider-track"
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {LAB_ITEMS.map((item, idx) => (
            <article
              className="lab-photo-card lab-slide-card reveal visible"
              style={{ animationDelay: `${idx * 0.08}s` }}
              key={item.id || item.title}
            >
              <div className="lab-photo-media">
                <img src={item.image} alt={item.title} />
                <span className="lab-photo-tag">{item.tag}</span>
              </div>
              <div className="lab-photo-body">
                <h3>{item.title}</h3>
                <div className="story-accent-bar" />
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
