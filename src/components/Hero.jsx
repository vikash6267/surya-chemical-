import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="saf-vid-hero">
      <div className="saf-vid-stage">
        <div className="saf-hero-parallax-layer">
          <video
            className="saf-vid-bg active"
            src="/assets/hero-home-video.mp4"
            poster="/assets/facility.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        </div>
      </div>

      <div className="saf-hero-bottom-bar">
        <div className="container saf-hero-bottom-inner">
          <div className="saf-vid-actions">
            <Link to="/solutions#catalogue" className="saf-vid-explore-btn">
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
