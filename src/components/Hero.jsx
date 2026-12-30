import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';

const B2B_SLIDES = [
  {
    badge: 'SURYA GROUP (EST. 1986) • GOVINDPURA, BHOPAL',
    titleLead: 'PRECISION FORMULATIONS &',
    titleAccent: 'AUTOMATED HYGIENE',
    titleTail: 'MANUFACTURING',
    sub: 'Batch-verified household, institutional, and specialty chemical solutions engineered at our Bhopal manufacturing plant.',
    photo: '/assets/facility.jpg',
    to: '/solutions#catalogue',
  },
  {
    badge: 'ANALYTICAL R&D • QUALITY ASSURANCE',
    titleLead: 'CALIBRATED LAB TESTING',
    titleAccent: 'FOR EVERY SINGLE',
    titleTail: 'PRODUCTION BATCH',
    sub: 'Strict pH, viscosity, active-strength, and stability verification across all 14 specialized formulation divisions.',
    photo: '/assets/hero-lab.jpg',
    to: '/science',
  },
  {
    badge: 'OEM & BULK SUPPLY • PAN-INDIA DISPATCH',
    titleLead: 'TRUSTED PRIVATE-LABEL &',
    titleAccent: 'BULK INSTITUTIONAL',
    titleTail: 'PARTNERSHIPS',
    sub: 'Direct factory supply in retail packs and 5L–50L commercial drums for distributors, hospitals, and hospitality.',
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

  return (
    <section className="saf-vid-hero">
      <div className="saf-vid-stage" ref={stageRef}>
        <motion.div className="saf-hero-parallax-layer" style={{ y: bgParallaxY }}>
          {B2B_SLIDES.map((s, idx) => (
            <img
              key={s.photo}
              src={s.photo}
              alt={`${s.titleLead} ${s.titleAccent}`}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              className={`saf-vid-bg${idx === active ? ' active' : ''}`}
            />
          ))}
        </motion.div>
        <div className="saf-vid-scrim" />

        <div className="container saf-vid-inner">
          <AnimatePresence mode="wait">
            <motion.div
              className="saf-vid-copy saf-hero-min-copy"
              key={`slide-${active}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="saf-hero-glass-pill">
                <span className="saf-hero-dot" aria-hidden="true" />
                {current.badge}
              </span>

              <h1 className="saf-vid-h1 saf-hero-2tone">
                {current.titleLead}{' '}
                <span className="saf-hero-accent">{current.titleAccent}</span>{' '}
                {current.titleTail}
              </h1>

              <p className="saf-hero-min-sub">{current.sub}</p>

              <div className="saf-vid-actions">
                <Link to={current.to} className="saf-vid-explore-btn">
                  Explore Products →
                </Link>
                <Link to="/contact" className="saf-hero-secondary-link">
                  Request Bulk Quote
                </Link>
              </div>

              <div className="saf-hero-trust-pills">
                <span>✦ Est. 1986 Heritage</span>
                <span>✓ Batch-Verified QC</span>
                <span>◈ 14 Product Divisions</span>
                <span>☀ 100% Green Energy</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <a href="#about-surya" className="saf-hero-scroll-cue" aria-label="Scroll to explore">
            <span>EXPLORE</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
