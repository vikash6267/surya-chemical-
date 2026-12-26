import { Link } from 'react-router-dom';

export default function SafricodeAbout() {
  return (
    <section className="saf-about-section" id="about-surya">
      <div className="container saf-about-grid">
        <div className="saf-about-copy">
          <span className="saf-hero-kicker">• ABOUT SURYA LABS</span>
          <h2 className="saf-arch-h2">
            PRECISION FORMULATIONS. <span>SINCE 1986.</span>
          </h2>
          <p className="saf-about-text">
            Manufacturing batch-verified hygiene, personal care, and specialty chemical
            solutions across diverse product categories from Govindpura Industrial Area, Bhopal.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
            <Link to="/about" className="saf-btn-bronze">
              OUR COMPANY →
            </Link>
            <Link to="/science" className="saf-btn-dark-outline">
              QUALITY &amp; R&amp;D
            </Link>
          </div>
        </div>

        <div className="saf-about-visual">
          <div className="saf-about-frame">
            <img src="/assets/facility.jpg" alt="Surya Labs Manufacturing Facility Bhopal" />
            <div className="saf-about-year">
              <span>EST.</span>
              <strong>1986</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
