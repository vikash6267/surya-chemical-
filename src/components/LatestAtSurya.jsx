import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HERO_STATS = [
  {
    eyebrow: 'SURYA GROUP — SINCE 1986',
    value: '85+',
    label: 'FORMULATIONS ACROSS 14 CATEGORIES.',
    bg: '/assets/mosaic-editorial-lab.jpg',
  },
  {
    eyebrow: 'BRAND ARCHITECTURE',
    value: '07',
    label: 'SPECIALIZED HYGIENE & CARE BRANDS.',
    bg: '/assets/mosaic-formulation-craft.jpg',
  },
  {
    eyebrow: 'GOVINDPURA, BHOPAL',
    value: '100%',
    label: 'BATCH-VERIFIED LAB QUALITY.',
    bg: '/assets/mosaic-water-purity.jpg',
  },
];

const TILE_1_PHOTOS = [
  { src: '/assets/mosaic-water-purity.jpg', title: 'Precision pH, viscosity & stability testing for every batch.' },
  { src: '/assets/mosaic-editorial-lab.jpg', title: 'Analytical quality checks for consistent formulation purity.' },
  { src: '/assets/lab-glassware.jpg', title: 'Calibrated R&D glassware & active-ingredient dosing.' },
];

const TILE_2_PHOTOS = [
  { src: '/assets/mosaic-home-luxury.jpg', title: 'High-efficacy home & fabric care built for daily trust.' },
  { src: '/assets/home-hygiene.jpg', title: 'Surface & kitchen sanitizers with botanical freshness.' },
  { src: '/assets/pg-lifestyle.jpg', title: 'Spotless living spaces powered by Surya Hygiene.' },
];

const TILE_3_PHOTOS = [
  { src: '/assets/mosaic-formulation-craft.jpg', title: 'Co-create custom hygiene, personal care & private-label formulations in Bhopal.' },
  { src: '/assets/products-care.jpg', title: 'pH-balanced personal wellness & luxury bath formulations.' },
  { src: '/assets/institutional-care.jpg', title: 'Concentrated 5L–50L institutional systems for hospitality & campuses.' },
];

const COL2_PHOTOS = [
  {
    src: '/assets/mosaic-formulation-craft.jpg',
    tag: 'SURYA GROUP — EST. 1986',
    title: '40+ years of Surya Group trust & Bhopal R&D.',
    body: 'Calibrated Bhopal R&D across home hygiene, personal care, and institutional formulations.',
    to: '/about',
    cta: 'Explore Our Company →',
  },
  {
    src: '/assets/mosaic-home-luxury.jpg',
    tag: '7 BRANDS • 14 CATEGORIES',
    title: '85+ batch-verified retail & institutional formulations.',
    body: 'Surya Hygiene, Surya Luxury, H2O Chlore & Surya Hygiene Professional.',
    to: '/solutions#catalogue',
    cta: 'Explore All 85+ Products →',
  },
  {
    src: '/assets/facility.jpg',
    tag: 'GOVINDPURA, BHOPAL',
    title: 'Stainless-steel blending & batch QA at scale.',
    body: 'pH, viscosity, and stability verification at our Govindpura facility.',
    to: '/science',
    cta: 'Explore Science & R&D →',
  },
];

export default function LatestAtSurya() {
  const [tick, setTick] = useState(0);
  const [activeStory, setActiveStory] = useState(null);

  useEffect(() => {
    if (activeStory) return;
    const timer = setInterval(() => setTick((t) => (t + 1) % 3), 3000);
    return () => clearInterval(timer);
  }, [activeStory]);

  const prev = () => setTick((t) => (t - 1 + 3) % 3);
  const next = () => setTick((t) => (t + 1) % 3);

  const heroCurrent = HERO_STATS[tick];
  const col2Current = COL2_PHOTOS[tick % COL2_PHOTOS.length];
  const c2Idx = tick % COL2_PHOTOS.length;
  const t1Idx = tick % TILE_1_PHOTOS.length;
  const t2Idx = tick % TILE_2_PHOTOS.length;
  const t3Idx = tick % TILE_3_PHOTOS.length;

  return (
    <section
      className="section-pad latest-surya-section"
      id="latest"
    >
      <div className="container">
        <div className="galaxy-head-row reveal visible">
          <div className="galaxy-section-head" style={{ marginBottom: 0 }}>
            <span className="galaxy-slash" aria-hidden="true">/</span>
            <h2 className="display-heading">Latest at Surya Labs</h2>
          </div>

          <div className="galaxy-controls">
            <span className="galaxy-counter">0{tick + 1} / 03</span>
            <button type="button" className="gallery-nav-btn" onClick={prev} aria-label="Previous mosaic slide">
              ←
            </button>
            <button type="button" className="gallery-nav-btn" onClick={next} aria-label="Next mosaic slide">
              →
            </button>
          </div>
        </div>
      </div>

      <div className="galaxy-mosaic galaxy-mosaic-3col reveal visible">
          {/* Column 1: Full-Photo Sliding Feature Tile */}
          <Link to="/about" className="galaxy-tile galaxy-tile-hero">
            <div
              className="galaxy-tile-slider galaxy-hero-bg-slider"
              style={{ transform: `translateX(-${tick * 100}%)` }}
            >
              {HERO_STATS.map((item) => (
                <img key={item.value} src={item.bg} alt={item.label} />
              ))}
            </div>
            <div className="galaxy-hero-overlay" />
            <div className="galaxy-mini-dots" aria-hidden="true">
              {HERO_STATS.map((_, i) => (
                <span key={i} className={i === tick ? 'active' : ''} />
              ))}
            </div>
            <div className="galaxy-hero-content" key={heroCurrent.value}>
              <span className="galaxy-eyebrow">{heroCurrent.eyebrow}</span>
              <h3>{heroCurrent.value}</h3>
              <div className="galaxy-divider" />
              <p>{heroCurrent.label}</p>
            </div>
            <span className="galaxy-read-more">
              READ MORE <span>→</span>
            </span>
          </Link>

          {/* Column 2: Full-Bleed Auto-Sliding Photo Feature Card */}
          <div
            role="button"
            tabIndex={0}
            className="galaxy-tile galaxy-photo-tile"
            onClick={() => setActiveStory(col2Current)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveStory(col2Current);
              }
            }}
          >
            <div
              className="galaxy-tile-slider"
              style={{ transform: `translateX(-${c2Idx * 100}%)` }}
            >
              {COL2_PHOTOS.map((item) => (
                <img key={item.src} src={item.src} alt={item.title} />
              ))}
            </div>
            <div className="galaxy-tile-scrim" />
            <div className="galaxy-mini-dots" aria-hidden="true">
              {COL2_PHOTOS.map((_, i) => (
                <span key={i} className={i === c2Idx ? 'active' : ''} />
              ))}
            </div>
            <div className="galaxy-tile-body" key={`col2-${c2Idx}`}>
              <span className="galaxy-eyebrow" style={{ marginBottom: '2px' }}>
                {col2Current.tag}
              </span>
              <h4 style={{ fontSize: '1.28rem', lineHeight: 1.35 }}>{col2Current.title}</h4>
              <span className="galaxy-read-more">
                READ MORE <span>→</span>
              </span>
            </div>
          </div>

          {/* Column 3: 2 Auto-Sliding Top Tiles + 1 Auto-Sliding Wide Bottom Tile */}
          <div className="galaxy-right-stack">
            <div className="galaxy-top-pair">
              <div
                role="button"
                tabIndex={0}
                className="galaxy-tile galaxy-photo-tile"
                onClick={() =>
                  setActiveStory({
                    tag: 'R&D & QUALITY',
                    title: TILE_1_PHOTOS[t1Idx].title,
                    image: TILE_1_PHOTOS[t1Idx].src,
                    body: 'Every batch manufactured at our Govindpura Industrial Area facility undergoes calibrated analytical verification—including pH balancing, viscosity profiling, and accelerated stability trials—ensuring consistent efficacy across households and institutions.',
                    to: '/science',
                    cta: 'Explore Science & Quality →',
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStory({
                      tag: 'R&D & QUALITY',
                      title: TILE_1_PHOTOS[t1Idx].title,
                      image: TILE_1_PHOTOS[t1Idx].src,
                      body: 'Every batch manufactured at our Govindpura Industrial Area facility undergoes calibrated analytical verification—including pH balancing, viscosity profiling, and accelerated stability trials—ensuring consistent efficacy across households and institutions.',
                      to: '/science',
                      cta: 'Explore Science & Quality →',
                    });
                  }
                }}
              >
                <div
                  className="galaxy-tile-slider"
                  style={{ transform: `translateX(-${t1Idx * 100}%)` }}
                >
                  {TILE_1_PHOTOS.map((item) => (
                    <img key={item.src} src={item.src} alt={item.title} />
                  ))}
                </div>
                <div className="galaxy-tile-scrim" />
                <div className="galaxy-mini-dots" aria-hidden="true">
                  {TILE_1_PHOTOS.map((_, i) => (
                    <span key={i} className={i === t1Idx ? 'active' : ''} />
                  ))}
                </div>
                <div className="galaxy-tile-body" key={`t1-${t1Idx}`}>
                  <h4>{TILE_1_PHOTOS[t1Idx].title}</h4>
                  <span className="galaxy-read-more">
                    READ MORE <span>→</span>
                  </span>
                </div>
              </div>

              <div
                role="button"
                tabIndex={0}
                className="galaxy-tile galaxy-photo-tile"
                onClick={() =>
                  setActiveStory({
                    tag: 'HOME & FABRIC CARE',
                    title: TILE_2_PHOTOS[t2Idx].title,
                    image: TILE_2_PHOTOS[t2Idx].src,
                    body: 'Our Surya Hygiene division combines high-efficacy surfactants with gentle botanical fragrances for floor cleaners, glass care, kitchen degreasers, and fabric detergents designed for everyday Indian homes.',
                    to: '/solutions?brand=Surya%20Hygiene#catalogue',
                    cta: 'View Surya Hygiene Products →',
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStory({
                      tag: 'HOME & FABRIC CARE',
                      title: TILE_2_PHOTOS[t2Idx].title,
                      image: TILE_2_PHOTOS[t2Idx].src,
                      body: 'Our Surya Hygiene division combines high-efficacy surfactants with gentle botanical fragrances for floor cleaners, glass care, kitchen degreasers, and fabric detergents designed for everyday Indian homes.',
                      to: '/solutions?brand=Surya%20Hygiene#catalogue',
                      cta: 'View Surya Hygiene Products →',
                    });
                  }
                }}
              >
                <div
                  className="galaxy-tile-slider"
                  style={{ transform: `translateX(-${t2Idx * 100}%)` }}
                >
                  {TILE_2_PHOTOS.map((item) => (
                    <img key={item.src} src={item.src} alt={item.title} />
                  ))}
                </div>
                <div className="galaxy-tile-scrim" />
                <div className="galaxy-mini-dots" aria-hidden="true">
                  {TILE_2_PHOTOS.map((_, i) => (
                    <span key={i} className={i === t2Idx ? 'active' : ''} />
                  ))}
                </div>
                <div className="galaxy-tile-body" key={`t2-${t2Idx}`}>
                  <h4>{TILE_2_PHOTOS[t2Idx].title}</h4>
                  <span className="galaxy-read-more">
                    READ MORE <span>→</span>
                  </span>
                </div>
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              className="galaxy-tile galaxy-photo-tile galaxy-wide-tile"
              onClick={() =>
                setActiveStory({
                  tag: 'PARTNERSHIPS & PRIVATE LABEL',
                  title: TILE_3_PHOTOS[t3Idx].title,
                  image: TILE_3_PHOTOS[t3Idx].src,
                  body: 'Partner with Surya Labs for turnkey private-label formulation, 5L–50L bulk institutional supply, and regional distributorships backed by Surya Group (Since 1986) in Bhopal.',
                  to: '/contact',
                  cta: 'Connect With Our Team →',
                })
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveStory({
                    tag: 'PARTNERSHIPS & PRIVATE LABEL',
                    title: TILE_3_PHOTOS[t3Idx].title,
                    image: TILE_3_PHOTOS[t3Idx].src,
                    body: 'Partner with Surya Labs for turnkey private-label formulation, 5L–50L bulk institutional supply, and regional distributorships backed by Surya Group (Since 1986) in Bhopal.',
                    to: '/contact',
                    cta: 'Connect With Our Team →',
                  });
                }
              }}
            >
              <div
                className="galaxy-tile-slider"
                style={{ transform: `translateX(-${t3Idx * 100}%)` }}
              >
                {TILE_3_PHOTOS.map((item) => (
                  <img key={item.src} src={item.src} alt={item.title} />
                ))}
              </div>
              <div className="galaxy-tile-scrim" />
              <div className="galaxy-mini-dots" aria-hidden="true">
                {TILE_3_PHOTOS.map((_, i) => (
                  <span key={i} className={i === t3Idx ? 'active' : ''} />
                ))}
              </div>
              <div className="galaxy-tile-body" key={`t3-${t3Idx}`}>
                <h4>{TILE_3_PHOTOS[t3Idx].title}</h4>
                <span className="galaxy-read-more">
                  READ MORE <span>→</span>
                </span>
              </div>
            </div>
          </div>
      </div>

      {activeStory && (
        <div
          className="unilever-story-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveStory(null)}
        >
          <div className="unilever-story-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="unilever-story-close"
              onClick={() => setActiveStory(null)}
              aria-label="Close story"
            >
              ✕
            </button>
            <img src={activeStory.image} alt={activeStory.title} />
            <div className="unilever-story-modal-body">
              <span className="kicker" style={{ marginBottom: '8px' }}>{activeStory.tag}</span>
              <h3>{activeStory.title}</h3>
              <p>{activeStory.body}</p>
              <Link
                to={activeStory.to}
                className="pill-btn pill-btn-primary"
                onClick={() => setActiveStory(null)}
              >
                {activeStory.cta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
