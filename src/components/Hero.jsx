import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const B2B_SLIDES = [
  {
    tag: 'SURYA LABS • GOVINDPURA, BHOPAL • EST. 1986',
    line1: 'INDUSTRIAL-SCALE HYGIENE',
    line2: '& SPECIALTY FORMULATIONS',
    sub: '85+ batch-verified home care, institutional & chemical formulations for wholesale, hospitality & OEM partners.',
    badge: 'ISO-Disciplined Plant • 5L–50L Bulk',
    photo: '/assets/facility.jpg',
    to: '/solutions#catalogue',
  },
  {
    tag: 'INSTITUTIONAL CONCENTRATES • S1–S9',
    line1: 'HIGH-DILUTION SYSTEMS',
    line2: 'FOR HOSPITALS & HOSPITALITY',
    sub: 'Consistent pH, viscosity & analytical batch verification for commercial facilities and pan-India distributors.',
    badge: '5L / 25L / 50L Institutional Supply',
    photo: '/assets/hero-lab.jpg',
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
  },
  {
    tag: 'ANALYTICAL R&D & CONTRACT MANUFACTURING',
    line1: 'TURNKEY OEM &',
    line2: 'PRIVATE-LABEL PARTNERSHIPS',
    sub: 'Custom formulation matching, stability testing, flexible MOQs & compliant packaging backed by Surya Group.',
    badge: 'Custom Formulation R&D Active',
    photo: '/assets/rnd-quality.jpg',
    to: '/contact',
  },
  {
    tag: 'H2O CHLORE & PUBLIC HEALTH SUPPLY',
    line1: 'WATER TREATMENT &',
    line2: 'MUNICIPAL SANITATION',
    sub: 'Bulk Sodium Hypochlorite, TCCA, PAC & vector-control solutions engineered for institutional reliability.',
    badge: 'Pan-India Bulk Dispatch',
    photo: '/assets/real-pool-water.jpg',
    to: '/solutions?brand=H2O%20Chlore#catalogue',
  },
];

export default function Hero() {
  const { categories } = useStore();
  const [active, setActive] = useState(0);

  const totalProducts = useMemo(
    () => categories.reduce((sum, c) => sum + c.items.length, 0),
    [categories]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % B2B_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = B2B_SLIDES[active];
  const prevSlide = () => setActive((prev) => (prev - 1 + B2B_SLIDES.length) % B2B_SLIDES.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % B2B_SLIDES.length);

  return (
    <section className="saf-b2b-hero">
      {/* Full-Bleed Bright Architectural Stage (Safricode Style) */}
      <div className="saf-b2b-stage saf-ed-stage">
        {B2B_SLIDES.map((s, idx) => (
          <img
            key={s.line1}
            src={s.photo}
            alt={`${s.line1} ${s.line2}`}
            className={`saf-b2b-bg-img${idx === active ? ' active' : ''}`}
          />
        ))}
        <div className="saf-ed-scrim" />

        {/* Top-Right Safricode Green-Dot Status Pill */}
        <div className="container saf-ed-top-bar">
          <span className="saf-status-pill saf-ed-pill">
            <span className="saf-status-dot" />
            {current.badge}
          </span>
        </div>

        {/* Bottom Architectural Overlay: Bronze Tag + Crisp White Title Blocks */}
        <div className="container saf-ed-bottom-wrap">
          <div className="saf-ed-hero-stack" key={`ed-${active}`}>
            <span className="saf-proj-loc-tag">{current.tag}</span>

            <div className="saf-ed-title-box">
              <h1>{current.line1}</h1>
            </div>
            <div className="saf-ed-title-box saf-ed-title-box-2">
              <h2>{current.line2}</h2>
            </div>

            <span className="saf-ed-rule" />

            <p className="saf-ed-sub">{current.sub}</p>

            <div className="saf-hero-actions">
              <Link to={current.to} className="saf-btn-bronze">
                EXPLORE {totalProducts}+ FORMULATIONS →
              </Link>
              <Link to="/contact" className="saf-ed-white-btn">
                REQUEST BULK QUOTE
              </Link>
            </div>
          </div>

          <div className="saf-b2b-slide-nav">
            <span className="saf-b2b-counter">0{active + 1} / 0{B2B_SLIDES.length}</span>
            <div className="saf-b2b-arrows">
              <button type="button" onClick={prevSlide} aria-label="Previous slide">←</button>
              <button type="button" onClick={nextSlide} aria-label="Next slide">→</button>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Light Ivory Enterprise Trust Strip */}
      <div className="saf-b2b-trust-strip">
        <div className="container saf-b2b-trust-grid">
          <div className="saf-b2b-stat">
            <strong>1986</strong>
            <span>Surya Group Heritage</span>
          </div>
          <div className="saf-b2b-stat">
            <strong>{totalProducts}+</strong>
            <span>Batch-Verified Formulations</span>
          </div>
          <div className="saf-b2b-stat">
            <strong>5L – 50L</strong>
            <span>Bulk &amp; OEM Packaging</span>
          </div>
          <div className="saf-b2b-stat">
            <strong>14 Divisions</strong>
            <span>7 Specialized Brands</span>
          </div>
        </div>
      </div>
    </section>
  );
}
