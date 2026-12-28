import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Purpose from '../components/Purpose';
import Leadership from '../components/Leadership';

export default function AboutPage() {
  return (
    <>
      <section className="saf-about-hero">
        <div className="saf-container saf-about-hero-split">
          <motion.div
            className="saf-about-hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="saf-eyebrow">• ABOUT SURYA LABS</span>
            <h1 className="saf-about-hero-title">
              Science-Led Manufacturing. <span>Trusted Since 1986.</span>
            </h1>
            <p className="saf-about-hero-lead">
              Headquartered at Plot No. 19, FH Sector, Govindpura Industrial Area, Bhopal 462023,
              Surya Labs combines rigorous analytical laboratory standards with scalable B2B
              manufacturing and hands-on leadership.
            </p>

            <div className="saf-about-stats-row">
              <div className="saf-about-stat-box">
                <strong>1986</strong>
                <span>Surya Group Heritage</span>
              </div>
              <div className="saf-about-stat-box">
                <strong>14 Divisions</strong>
                <span>Specialized Formulations</span>
              </div>
              <div className="saf-about-stat-box">
                <strong>Pan-India</strong>
                <span>B2B &amp; Institutional Supply</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
              <Link to="/solutions" className="saf-btn-bronze">
                EXPLORE PRODUCTS →
              </Link>
              <Link to="/contact" className="saf-btn-dark-outline">
                PARTNER WITH US
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="saf-about-hero-media"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="saf-about-hero-frame">
              <img src="/assets/facility.jpg" alt="Surya Labs Manufacturing Plant Bhopal" />
              <div className="saf-about-hero-badge">
                <span>SURYA GROUP</span>
                <strong>Govindpura Plant • Bhopal</strong>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: '28px', paddingBottom: '28px' }}>
        <div className="container">
          <div className="parent-enterprise-card saf-parent-premium reveal visible">
            <div className="parent-logo-frame">
              <img src="/assets/surya-group-logo.png" alt="Surya Group Since 1986" />
            </div>
            <div className="parent-enterprise-body">
              <span className="kicker" style={{ marginBottom: '6px' }}>Parent Enterprise</span>
              <h3>Under Surya Group</h3>
              <p>
                <strong>Surya Labs</strong> operates under <strong>Surya Group</strong> (Since 1986)
                as a dedicated formulation and manufacturing enterprise specializing in Hygiene,
                Personal Care, Water Treatment, and Specialty Chemicals.
              </p>
            </div>
            <div className="saf-parent-badges">
              <span>Est. 1986 Heritage</span>
              <span>Batch-Verified QC</span>
              <span>Bhopal Plant</span>
            </div>
          </div>
        </div>
      </section>

      <Purpose />
      <Leadership />
    </>
  );
}
