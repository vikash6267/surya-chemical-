import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function EndToEndVideoSection() {
  return (
    <section className="saf-video-split-section" id="manufacturing-video">
      <div className="container">
        <motion.div
          className="saf-video-split-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left: Autoplay Looping Bottle-Filling Manufacturing Video */}
          <div className="saf-video-box">
            <video
              src="/assets/bottling-line-video.mp4"
              poster="/assets/bottling-filling.jpg"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>

          {/* Right: Clean Minimal Copy + Scannable Key Specs */}
          <div className="saf-video-copy">
            <span className="saf-dot-kicker">• AUTOMATED PRODUCTION &amp; OEM</span>
            <h2 className="saf-cond-heading" style={{ marginTop: '10px' }}>
              <span className="saf-gold">FROM LAB FORMULA</span> TO YOUR LABEL.
            </h2>
            <p className="saf-video-p">
              Turnkey private-label and bulk manufacturing at our Govindpura, Bhopal plant —
              built for consistent quality at scale.
            </p>

            <div className="saf-video-specs">
              <div className="saf-video-spec-row">
                <span>01</span>
                <div>
                  <strong>Automated Filling &amp; Capping</strong>
                  <small>500ml retail bottles to 5L–50L institutional cans</small>
                </div>
              </div>
              <div className="saf-video-spec-row">
                <span>02</span>
                <div>
                  <strong>Batch-Verified Quality</strong>
                  <small>pH, viscosity &amp; analytical stability tested</small>
                </div>
              </div>
              <div className="saf-video-spec-row">
                <span>03</span>
                <div>
                  <strong>Custom Formulation &amp; Dispatch</strong>
                  <small>Fragrance matching, labeling &amp; pan-India delivery</small>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '22px' }}>
              <Link to="/contact" className="saf-btn-bronze">
                START PRIVATE LABEL →
              </Link>
              <Link to="/science" className="saf-btn-dark-outline">
                QUALITY &amp; R&amp;D
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
