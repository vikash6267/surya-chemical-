import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    type: 'video',
    src: '/assets/hero-lab-video.webm',
    poster: '/assets/hero-lab.jpg',
    tag: 'Govindpura Industrial Area, Bhopal 462023',
    titleLead: 'Crafted by ',
    titleAccent: 'science',
    titleEnd: ', trusted in every home.',
    sub: '85+ batch-verified hygiene, personal care, water treatment & institutional formulations. Surya Group (Est. 1986).',
  },
  {
    id: 'slide-2',
    type: 'image',
    src: '/assets/lab-glassware.jpg',
    tag: 'Analytical R&D — Precision Glassware',
    titleLead: 'Engineered for ',
    titleAccent: 'purity',
    titleEnd: ' & consistency.',
    sub: 'Calibrated bench trials, pH verification, and accelerated stability testing for every production batch.',
  },
  {
    id: 'slide-3',
    type: 'image',
    src: '/assets/products-care.jpg',
    tag: 'Home, Personal & Institutional Care',
    titleLead: '7 specialized ',
    titleAccent: 'brands',
    titleEnd: ', 85+ formulations.',
    sub: 'Surya Hygiene, Surya Luxury, H2O Chlore & Hygiene Professional — retail, hospitality & private-label ready.',
  },
  {
    id: 'slide-4',
    type: 'image',
    src: '/assets/facility.jpg',
    tag: 'Modern Manufacturing — Bhopal Hub',
    titleLead: 'Scalable ',
    titleAccent: 'quality',
    titleEnd: ' in every batch.',
    sub: 'Hygienic stainless-steel blending vessels and precision packaging lines in Bhopal.',
  },
];

const MARQUEE_ITEMS = [
  'Surya Hygiene',
  'Surya Luxury',
  'Surya Hygiene Professional',
  'H2O Chlore',
  'Surya Public Health',
  'Surya Essentials',
  '85+ Formulations • 14 Categories',
  'Under Surya Group (Since 1986)',
  'Govindpura Industrial Area, Bhopal',
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  const current = HERO_SLIDES[active];

  return (
    <section className="hero-fullbleed">
      {/* Horizontal Sliding Media Track (Video + Laboratory Photo Slides) */}
      <div className="hero-fullbleed-bg">
        <div
          className="hero-slider-track"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <div className="hero-slide-item" key={slide.id}>
              {slide.type === 'video' ? (
                <video
                  className="hero-slide-media"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={slide.poster}
                >
                  <source src={slide.src} type="video/webm" />
                </video>
              ) : (
                <img
                  src={slide.src}
                  alt={slide.tag}
                  className="hero-slide-media"
                />
              )}
            </div>
          ))}
        </div>
        <div className="hero-fullbleed-scrim" />
      </div>

      {/* Left / Right Slider Controls */}
      <button
        type="button"
        className="hero-slider-arrow prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        type="button"
        className="hero-slider-arrow next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="container hero-fullbleed-content">
        <div className="hero-fullbleed-inner hero-slide-text-anim" key={current.id}>
          <div className="hero-tag-row hero-tag-glass">
            <span className="hero-pulse-dot" />
            <span>{current.tag}</span>
          </div>

          <h1 className="hero-arch-title" style={{ color: '#ffffff' }}>
            {current.titleLead}
            <span className="serif" style={{ color: '#5eead4', WebkitTextFillColor: '#5eead4' }}>
              {current.titleAccent}
            </span>
            {current.titleEnd}
          </h1>

          <p className="hero-arch-sub" style={{ color: 'rgba(255, 255, 255, 0.88)' }}>
            {current.sub}
          </p>

          <div className="hero-corp-actions">
            <Link to="/solutions" className="pill-btn pill-btn-primary">
              Explore Our Products →
            </Link>
            <Link to="/contact" className="hero-ghost-dark-btn">
              Request a Quote
            </Link>
          </div>
        </div>

        <div className="hero-bottom-controls unilever-hero-bar">
          <div className="unilever-hero-tabs" role="tablist" aria-label="Hero showcase topics">
            {[
              '01. Science & R&D',
              '02. Analytical Purity',
              '03. 7 Specialized Brands',
              '04. Bhopal Manufacturing',
            ].map((label, idx) => (
              <button
                key={label}
                type="button"
                className={`unilever-hero-tab${idx === active ? ' active' : ''}`}
                onClick={() => setActive(idx)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="hero-slide-dots" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`hero-dot-btn${idx === active ? ' active' : ''}`}
                onClick={() => setActive(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
