import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const B2B_SLIDES = [
  {
    kicker: 'SURYA LABS • GOVINDPURA, BHOPAL',
    title: 'SURYA HYGIENE: FORMULATION EXCELLENCE FOR EVERY SURFACE',
    subkicker: 'AN ISO-DISCIPLINED MANUFACTURING PLANT SINCE 1986',
    desc: '85+ batch-verified home care, institutional, and specialty chemical formulations crafted for wholesale distributors and OEM partners.',
    photo: '/assets/facility.jpg',
    productPrimary: {
      src: '/assets/indian-floor-care.jpg',
      tag: 'SURYA HYGIENE • #046',
      name: 'Premium Floor Cleaner',
    },
    productSecondary: {
      src: '/assets/lab-glassware.jpg',
      tag: 'QUALITY ASSURED',
    },
    to: '/solutions#catalogue',
  },
  {
    kicker: 'INSTITUTIONAL CONCENTRATES • S1–S9',
    title: 'HIGH-DILUTION SYSTEMS FOR HOSPITALS & HOSPITALITY',
    subkicker: 'CONSISTENT PH, VISCOSITY & ANALYTICAL QUALITY CONTROL',
    desc: 'Commercial 5L, 25L, and 50L concentrated hygiene solutions engineered for hotels, healthcare facilities, and corporate campuses.',
    photo: '/assets/hero-lab.jpg',
    productPrimary: {
      src: '/assets/real-deep-phenyl.jpg',
      tag: 'PROFESSIONAL • #022',
      name: 'S1–S9 Institutional Range',
    },
    productSecondary: {
      src: '/assets/real-dishwash-kitchen.jpg',
      tag: '5L–50L BULK',
    },
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
  },
  {
    kicker: 'ANALYTICAL R&D • CONTRACT MANUFACTURING',
    title: 'TURNKEY OEM & PRIVATE-LABEL PARTNERSHIPS',
    subkicker: 'CUSTOM FORMULATION MATCHING & STABILITY VERIFICATION',
    desc: 'Flexible MOQs, custom fragrance profiles, and compliant bulk packaging backed by our Bhopal R&D laboratory.',
    photo: '/assets/rnd-quality.jpg',
    productPrimary: {
      src: '/assets/real-hand-wash.jpg',
      tag: 'SURYA LUXURY • #058',
      name: 'Hand & Personal Care',
    },
    productSecondary: {
      src: '/assets/indian-laundry-care.jpg',
      tag: 'CUSTOM OEM',
    },
    to: '/contact',
  },
  {
    kicker: 'WATER TREATMENT • H2O CHLORE',
    title: 'WATER SANITATION & MUNICIPAL CHEMICAL SUPPLY',
    subkicker: 'BULK SODIUM HYPOCHLORITE, TCCA, PAC & VECTOR CONTROL',
    desc: 'Reliable pan-India dispatch for swimming pools, water treatment plants, and public health sanitation.',
    photo: '/assets/real-pool-water.jpg',
    productPrimary: {
      src: '/assets/mosaic-water-purity.jpg',
      tag: 'H2O CHLORE • #070',
      name: 'TCCA & Pool Sanitation',
    },
    productSecondary: {
      src: '/assets/cat-chemicals-lab.jpg',
      tag: 'PAN-INDIA DISPATCH',
    },
    to: '/solutions?brand=H2O%20Chlore#catalogue',
  },
];

export default function Hero() {
  const { categories } = useStore();
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const totalProducts = useMemo(
    () => categories.reduce((sum, c) => sum + c.items.length, 0),
    [categories]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % B2B_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = B2B_SLIDES[active];
  const prevSlide = () => setActive((prev) => (prev - 1 + B2B_SLIDES.length) % B2B_SLIDES.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % B2B_SLIDES.length);

  return (
    <section className="saf-vid-hero">
      {/* Full-Bleed Edge-to-Edge Cinematic Stage */}
      <div className="saf-vid-stage" ref={stageRef}>
        <motion.div className="saf-hero-parallax-layer" style={{ y: bgParallaxY }}>
          {B2B_SLIDES.map((s, idx) => (
            <img
              key={s.title}
              src={s.photo}
              alt={s.title}
              className={`saf-vid-bg${idx === active ? ' active' : ''}`}
            />
          ))}
        </motion.div>
        <div className="saf-vid-scrim" />

        <div className="container saf-vid-inner">
          {/* Crisp Editorial Typography */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`vid-${active}`}
              className="saf-vid-copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="saf-vid-kicker">
                <i /> {current.kicker}
              </span>
              <h1 className="saf-vid-h1">{current.title}</h1>
              <p className="saf-vid-subkicker">{current.subkicker}</p>
              <p className="saf-vid-desc">{current.desc}</p>

              <div className="saf-vid-actions">
                <Link to={current.to} className="saf-vid-explore-btn">
                  Explore {totalProducts}+ Formulations →
                </Link>
                <Link to="/contact" className="saf-hero-secondary-link">
                  Request Bulk Quote
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Bar: Progress Line + Slide Controls */}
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
