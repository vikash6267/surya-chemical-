import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function SafricodeAbout() {
  return (
    <section className="saf-about-section" id="about-surya">
      <div className="container saf-about-grid">
        <motion.div
          className="saf-about-copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="saf-hero-kicker">• ABOUT SURYA LABS</span>
          <h2 className="saf-arch-h2">
            PRECISION FORMULATIONS. <span>SINCE 1986.</span>
          </h2>
          <p className="saf-about-text">
            Manufacturing batch-verified hygiene, personal care, and specialty chemical
            solutions across 14 specialized divisions from Govindpura Industrial Area, Bhopal.
          </p>

          <div className="saf-about-pillars">
            <div className="saf-about-pill">
              <strong>ISO-Grade QC</strong>
              <span>Lab-tested every batch</span>
            </div>
            <div className="saf-about-pill">
              <strong>Govindpura Plant</strong>
              <span>Automated Bhopal facility</span>
            </div>
            <div className="saf-about-pill">
              <strong>Pan-India B2B</strong>
              <span>Bulk &amp; OEM supply</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '22px' }}>
            <Link to="/about" className="saf-btn-bronze">
              OUR COMPANY →
            </Link>
            <Link to="/science" className="saf-btn-dark-outline">
              QUALITY &amp; R&amp;D
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="saf-about-visual"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="saf-about-frame saf-about-frame-premium">
            <img src="/assets/facility.jpg" alt="Surya Labs Manufacturing Facility Bhopal" loading="lazy" />
            <div className="saf-about-year">
              <span>EST.</span>
              <strong>1986</strong>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
