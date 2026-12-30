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
              preload="metadata"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>

          {/* Right: Clean Premium B2B Copy + Glass Feature Cards */}
          <div className="saf-video-copy">
            <span className="saf-dot-kicker">• PRECISION MANUFACTURING</span>
            <h2 className="saf-cond-heading" style={{ marginTop: '10px' }}>
              <span className="saf-gold">PURE SCIENCE.</span>
              <br />
              TRUSTED SUPPLY.
            </h2>
            <p className="saf-video-p">
              Formulated and filled in Bhopal — Surya Labs operates on 100% Green Energy for dependable pan-India supply.
            </p>

            <div className="saf-video-specs saf-video-specs-cards">
              <div className="saf-video-spec-row saf-video-spec-card">
                <span className="saf-spec-pill">01</span>
                <div>
                  <strong>Automated Filling &amp; Sealing</strong>
                  <small>Precision volume &amp; leak-proof sealing</small>
                </div>
              </div>
              <div className="saf-video-spec-row saf-video-spec-card">
                <span className="saf-spec-pill">02</span>
                <div>
                  <strong>Eco-Safe, High-Strength Formulas</strong>
                  <small>High-strength, surface-safe formulas</small>
                </div>
              </div>
              <div className="saf-video-spec-row saf-video-spec-card">
                <span className="saf-spec-pill">03</span>
                <div>
                  <strong>Pan-India B2B &amp; Bulk Supply</strong>
                  <small>Direct B2B, retail &amp; OEM dispatch</small>
                </div>
              </div>
              <div className="saf-video-spec-row saf-video-spec-card">
                <span className="saf-spec-pill" style={{ color: '#15803d', borderColor: 'rgba(21, 128, 61, 0.35)', background: 'rgba(21, 128, 61, 0.08)' }}>04</span>
                <div>
                  <strong>100% Green Energy Operations</strong>
                  <small>Surya Labs runs completely on 100% clean, renewable green energy</small>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '22px' }}>
              <Link to="/contact" className="saf-btn-bronze">
                REQUEST BULK QUOTE →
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
