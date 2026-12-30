import { Link } from 'react-router-dom';
import LabGallery from '../components/LabGallery';

export default function GalleryPage() {
  return (
    <div>
      <section className="saf-gal-hero" aria-label="Surya Labs Product Gallery">
        <img
          className="saf-gal-hero-video"
          src="/assets/gallery-hero-banner.jpg"
          alt="Surya Labs Product Gallery"
          loading="eager"
          decoding="async"
        />
      </section>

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

          <a href="#lab-gallery" className="saf-hero-scroll-cue" aria-label="Explore Product Gallery">
            <span>EXPLORE</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </a>
        </div>
      </div>

      <LabGallery />
    </div>
  );
}
