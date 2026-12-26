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

          {/* Right: Clean Premium B2B Copy + Glass Feature Cards */}
          <div className="saf-video-copy">
            <span className="saf-dot-kicker">• PRECISION MANUFACTURING</span>
            <h2 className="saf-cond-heading" style={{ marginTop: '10px' }}>
              <span className="saf-gold">PURE SCIENCE.</span>
              <br />
              TRUSTED SUPPLY.
            </h2>
            <p className="saf-video-p">
              Formulated and filled at our Govindpura, Bhopal facility — combining eco-safe
              chemistry with dependable bulk delivery across India.
            </p>

            <div className="saf-video-specs saf-video-specs-cards">
              <div className="saf-video-spec-row saf-video-spec-card">
                <span className="saf-spec-pill">01</span>
                <div>
                  <strong>Automated Filling &amp; Sealing</strong>
                  <small>Precision volume control &amp; leak-proof packaging in every batch</small>
                </div>
              </div>
              <div className="saf-video-spec-row saf-video-spec-card">
                <span className="saf-spec-pill">02</span>
                <div>
                  <strong>Eco-Safe, High-Strength Formulas</strong>
                  <small>Biodegradable actives built for deep cleaning &amp; surface safety</small>
                </div>
              </div>
              <div className="saf-video-spec-row saf-video-spec-card">
                <span className="saf-spec-pill">03</span>
                <div>
                  <strong>Pan-India B2B &amp; Bulk Supply</strong>
                  <small>Ready for distributors, hotels, hospitals &amp; institutional buyers</small>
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
