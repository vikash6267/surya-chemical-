import { Link } from 'react-router-dom';

export default function SafricodeAbout() {
  return (
    <section className="saf-about-section" id="about-surya">
      <div className="container saf-about-grid">
        <div className="saf-about-copy">
          <span className="saf-hero-kicker">ABOUT SURYA LABS</span>
          <h2 className="saf-arch-h2">
            PRECISION FORMULATIONS. <span>BUILT SINCE 1986.</span>
          </h2>
          <p className="saf-about-text">
            Operating under Surya Group (Est. 1986) from Govindpura Industrial Area, Bhopal,
            Surya Labs manufactures 85+ batch-verified hygiene, personal care, water treatment,
            and specialty chemical solutions across 14 product divisions.
          </p>

          <div className="saf-about-points">
            <div>
              <strong>85+</strong>
              <span>Batch-Tested Formulations</span>
            </div>
            <div>
              <strong>14</strong>
              <span>Product Divisions</span>
            </div>
            <div>
              <strong>07</strong>
              <span>Specialized Brands</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
            <Link to="/about" className="saf-btn-bronze">
              ABOUT OUR COMPANY →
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
