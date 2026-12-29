import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import B2BSolutions from '../components/B2BSolutions';
import EndToEndVideoSection from '../components/EndToEndVideoSection';

const FACILITY_SLIDES = [
  {
    src: '/assets/facility.jpg',
    alt: 'Surya Labs Blending & Manufacturing Plant Bhopal',
  },
  {
    src: '/assets/bottling-line.jpg',
    alt: 'Automated High-Speed Bottling Line',
  },
  {
    src: '/assets/bottling-filling.jpg',
    alt: 'Precision Bottle Filling & Sealing',
  },
  {
    src: '/assets/rnd-quality.jpg',
    alt: 'Analytical Quality Control Laboratory',
  },
];

export default function ServicesPage() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % FACILITY_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="saf-srv-hero">
        {FACILITY_SLIDES.map((s, idx) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`saf-srv-hero-bg saf-srv-kenburns${idx === slideIdx ? ' active' : ''}`}
          />
        ))}

        <div className="saf-srv-hero-scrim" aria-hidden="true" />
        <motion.div
          className="container saf-srv-hero-inner"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="saf-hero-glass-pill">
            <span className="saf-hero-dot" aria-hidden="true" />
            FACILITY SERVICES
          </span>

          <h1 className="saf-srv-hero-title">
            MANUFACTURING <span className="saf-hero-accent">CAPABILITIES</span>
          </h1>

          <p className="saf-srv-lead">
            Our Govindpura, Bhopal plant combines precision formulation, automated filling, and
            analytical quality control for scalable B2B &amp; OEM supply.
          </p>

          <div className="saf-hero-trust-pills" style={{ justifyContent: 'center' }}>
            <span>✦ Custom Formulation</span>
            <span>✓ Automated Bottling</span>
            <span>◈ Pan-India Bulk Dispatch</span>
          </div>
        </motion.div>
      </section>

      <B2BSolutions />
      <EndToEndVideoSection />
    </>
  );
}
