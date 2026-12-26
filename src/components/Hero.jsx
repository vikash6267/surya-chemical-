import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';

const B2B_SLIDES = [
  {
    kicker: 'SURYA LABS • GOVINDPURA, BHOPAL',
    title: 'SURYA HYGIENE: FORMULATION EXCELLENCE FOR EVERY SURFACE',
    photo: '/assets/facility.jpg',
    to: '/solutions#catalogue',
  },
  {
    kicker: 'INSTITUTIONAL CONCENTRATES • S1–S9',
    title: 'HIGH-DILUTION SYSTEMS FOR HOSPITALS & HOSPITALITY',
    photo: '/assets/hero-lab.jpg',
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
  },
  {
    kicker: 'ANALYTICAL R&D • CONTRACT MANUFACTURING',
    title: 'TURNKEY OEM & PRIVATE-LABEL PARTNERSHIPS',
    photo: '/assets/rnd-quality.jpg',
    to: '/contact',
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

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
      {/* Full-Bleed Edge-to-Edge 3-Photo Stage */}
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
              <h1 className="saf-vid-h1" style={{ marginBottom: '26px' }}>{current.title}</h1>

              <div className="saf-vid-actions">
                <Link to={current.to} className="saf-vid-explore-btn">
                  Explore Products →
                </Link>
                <Link to="/contact" className="saf-hero-secondary-link">
                  Request Bulk Quote
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Bar: 01 ─── 03 Progress Line + Circular Arrows */}
          <div className="saf-vid-bottom">
            <div className="saf-vid-progress-wrap">
              <span>0{active + 1}</span>
              <div className="saf-vid-progress-track">
                <div className="saf-vid-progress-fill" key={`bar-${active}`} style={{ animationDuration: '5.5s' }} />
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

      {/* Crisp Light Ivory Enterprise B2B Trust Strip */}
      <div className="saf-b2b-trust-strip">
        <div className="container saf-b2b-trust-grid">
          <div className="saf-b2b-stat">
            <strong>1986</strong>
            <span>Surya Group Manufacturing</span>
          </div>
          <div className="saf-b2b-stat">
            <strong>B2B Bulk Supply</strong>
            <span>Direct Factory &amp; Wholesale</span>
          </div>
          <div className="saf-b2b-stat">
            <strong>Lab-Tested Quality</strong>
            <span>Batch-Verified Formulations</span>
          </div>
          <div className="saf-b2b-stat">
            <strong>Pan-India Dispatch</strong>
            <span>Bulk &amp; Institutional Supply</span>
          </div>
        </div>
      </div>
    </section>
  );
}
