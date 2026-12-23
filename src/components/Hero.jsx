import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const B2B_SLIDES = [
  {
    kicker: 'SURYA LABS • GOVINDPURA, BHOPAL',
    title: 'SURYA HYGIENE: FORMULATION EXCELLENCE FOR EVERY SURFACE',
    subkicker: 'AN ISO-DISCIPLINED MANUFACTURING PLANT SINCE 1986',
    desc: '85+ batch-verified home care, institutional, and specialty chemical formulations crafted for wholesale distributors and OEM partners.',
    photo: '/assets/facility.jpg',
    to: '/solutions#catalogue',
  },
  {
    kicker: 'INSTITUTIONAL CONCENTRATES • S1–S9',
    title: 'HIGH-DILUTION SYSTEMS FOR HOSPITALS & HOSPITALITY',
    subkicker: 'CONSISTENT PH, VISCOSITY & ANALYTICAL QUALITY CONTROL',
    desc: 'Commercial 5L, 25L, and 50L concentrated hygiene solutions engineered for hotels, healthcare facilities, and corporate campuses.',
    photo: '/assets/hero-lab.jpg',
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
  },
  {
    kicker: 'ANALYTICAL R&D • CONTRACT MANUFACTURING',
    title: 'TURNKEY OEM & PRIVATE-LABEL PARTNERSHIPS',
    subkicker: 'CUSTOM FORMULATION MATCHING & STABILITY VERIFICATION',
    desc: 'Flexible MOQs, custom fragrance profiles, and compliant bulk packaging backed by our Bhopal R&D laboratory.',
    photo: '/assets/rnd-quality.jpg',
    to: '/contact',
  },
  {
    kicker: 'WATER TREATMENT • H2O CHLORE',
    title: 'WATER SANITATION & MUNICIPAL CHEMICAL SUPPLY',
    subkicker: 'BULK SODIUM HYPOCHLORITE, TCCA, PAC & VECTOR CONTROL',
    desc: 'Reliable pan-India dispatch for swimming pools, water treatment plants, and public health sanitation.',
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
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = B2B_SLIDES[active];
  const prevSlide = () => setActive((prev) => (prev - 1 + B2B_SLIDES.length) % B2B_SLIDES.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % B2B_SLIDES.length);

  return (
    <section className="saf-vid-hero">
      {/* Full-Bleed Edge-to-Edge Sliding Photo Stage */}
      <div className="saf-vid-stage">
        {B2B_SLIDES.map((s, idx) => (
          <img
            key={s.title}
            src={s.photo}
            alt={s.title}
            className={`saf-vid-bg${idx === active ? ' active' : ''}`}
          />
        ))}
        <div className="saf-vid-scrim" />

        {/* Direct Clean Editorial Typography (No Box) */}
        <div className="container saf-vid-inner">
          <div className="saf-vid-copy" key={`vid-${active}`}>
            <span className="saf-vid-kicker">
              <i /> {current.kicker}
            </span>
            <h1 className="saf-vid-h1">{current.title}</h1>
            <p className="saf-vid-subkicker">{current.subkicker}</p>
            <p className="saf-vid-desc">{current.desc}</p>

            <div className="saf-vid-actions">
              <Link to={current.to} className="saf-vid-explore-btn">
                Explore {totalProducts}+ Formulations
              </Link>
            </div>
          </div>

          {/* Bottom Bar: 01 ─── 04 Progress Line + Circular Arrows */}
          <div className="saf-vid-bottom">
            <div className="saf-vid-progress-wrap">
              <span>0{active + 1}</span>
              <div className="saf-vid-progress-track">
                <div className="saf-vid-progress-fill" key={`bar-${active}`} />
              </div>
              <span>0{B2B_SLIDES.length}</span>
            </div>

            <div className="saf-vid-arrows">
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
            <strong>14 Categories</strong>
            <span>7 Specialized Brands</span>
          </div>
        </div>
      </div>
    </section>
  );
}
