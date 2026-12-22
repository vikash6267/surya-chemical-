import { BRANDS } from '../data/products';

export default function ZooManifesto() {
  return (
    <section className="zoo-manifesto-band">
      <div className="container">
        <div className="zoo-manifesto-inner reveal">
          <span className="zoo-kicker-gold">SURYA GROUP HERITAGE • SINCE 1986</span>
          <h2 className="zoo-love-h">
            Surya Care
            <br />
            is <span className="zoo-em-gold">pure</span> Science.
          </h2>
          <h3 className="zoo-story-sub">
            Independent. Batch-verified.
            <br />
            <span>Engineered in Bhopal since 1986.</span>
          </h3>
        </div>
      </div>

      {/* Continuous Kinetic Brand & Capability Marquee */}
      <div className="zoo-marquee-wrap" aria-label="Surya Labs Brands">
        <div className="zoo-marquee-track">
          {[...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => (
            <span key={`${b.name}-${i}`} className="zoo-marquee-item">
              <span className="zoo-marquee-dot" />
              {b.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
