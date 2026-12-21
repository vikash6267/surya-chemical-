import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const FILTERS = [
  { id: 'all', label: 'All Divisions' },
  { id: 'home', label: 'Home & Hygiene' },
  { id: 'personal', label: 'Personal Care' },
  { id: 'b2b', label: 'Institutional & B2B' },
];

const EXTRA_PHOTOS = {
  'home-hygiene': ['/assets/home-hygiene.jpg', '/assets/cat-laundry.jpg', '/assets/pg-lifestyle.jpg'],
  'personal-care': ['/assets/products-care.jpg', '/assets/private-label.jpg', '/assets/rnd-quality.jpg'],
  'institutional-care': ['/assets/institutional-care.jpg', '/assets/facility.jpg', '/assets/lab-testing.jpg'],
  'private-label': ['/assets/private-label.jpg', '/assets/lab-glassware.jpg', '/assets/cat-chemicals-lab.jpg'],
};

export default function Solutions() {
  const { services: DIVISIONS } = useStore();
  const [activeFilter, setActiveFilter] = useState('all');
  const [slideTick, setSlideTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSlideTick((t) => t + 1), 4200);
    return () => clearInterval(timer);
  }, []);

  const visible =
    activeFilter === 'all'
      ? DIVISIONS
      : DIVISIONS.filter((d) => d.category === activeFilter);

  return (
    <section className="section-pad" id="solutions">
      <div className="container">
        <div className="gallery-header reveal visible">
          <div className="galaxy-section-head" style={{ marginBottom: 0 }}>
            <span className="galaxy-slash" aria-hidden="true">/</span>
            <h2 className="display-heading">
              Formulations for <span className="serif">modern</span> living.
            </h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter product divisions">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-tab${activeFilter === f.id ? ' active' : ''}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-grid" key={activeFilter}>
          {visible.map((item, idx) => {
            const slides = EXTRA_PHOTOS[item.id]
              ? [item.image, ...EXTRA_PHOTOS[item.id].filter((s) => s !== item.image)]
              : [item.image];
            const activePhoto = (slideTick + idx) % slides.length;

            return (
              <article
                className="story-card story-card-animated"
                style={{ animationDelay: `${idx * 0.04}s` }}
                key={item.id}
              >
                <div className="story-card-media">
                  <div
                    className="galaxy-tile-slider"
                    style={{ transform: `translateX(-${activePhoto * 100}%)` }}
                  >
                    {slides.map((src) => (
                      <img key={src} src={src} alt={item.title} />
                    ))}
                  </div>
                  <span className="story-tag">{item.tag}</span>
                  <div className="galaxy-mini-dots" aria-hidden="true">
                    {slides.map((_, i) => (
                      <span key={i} className={i === activePhoto ? 'active' : ''} />
                    ))}
                  </div>
                </div>
                <div className="story-card-content">
                  <div>
                    <h3>{item.title}</h3>
                    <div className="story-accent-bar" />
                    <p>{item.desc}</p>
                  </div>
                  <div className="story-card-footer">
                    <div className="story-meta">
                      {item.meta.map((m) => (
                        <span key={m}>• {m}</span>
                      ))}
                    </div>
                    <Link to="/solutions#catalogue" className="story-explore-btn">
                      READ MORE <span>→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
