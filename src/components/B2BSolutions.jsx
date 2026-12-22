import { Link } from 'react-router-dom';

const B2B_PILLARS = [
  {
    code: '01 / TRADE & DISTRIBUTION',
    title: 'Regional Distributorship',
    desc: 'High-demand retail packs across 7 specialized brands with reliable margin structure and steady Bhopal dispatch.',
    specs: ['7 Brand Lines', 'Retail & Wholesale Packs', 'Direct Factory Margin'],
    to: '/contact',
    cta: 'Apply for Dealership →',
  },
  {
    code: '02 / INSTITUTIONAL SUPPLY',
    title: '5L–50L Bulk Concentrates',
    desc: 'High-dilution S1–S9 hospital, hotel & facility hygiene systems plus H2O Chlore pool & water treatment.',
    specs: ['5L / 25L / 50L Cans', 'High-Dilution Formula', 'Batch QA Certified'],
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
    cta: 'View Bulk Range →',
  },
  {
    code: '03 / CONTRACT MANUFACTURING',
    title: 'OEM & Private Label R&D',
    desc: 'Turnkey custom formulation, fragrance matching, pH & stability testing, and compliant packaging under your brand.',
    specs: ['Custom Formulation', 'Flexible MOQ', 'End-to-End Packaging'],
    to: '/contact',
    cta: 'Start Private Label →',
  },
];

export default function B2BSolutions() {
  return (
    <section className="zoo-section zoo-section-light b2b-pillars-section" id="b2b">
      <div className="container">
        <div className="zoo-editorial-head">
          <div>
            <span className="bento-kicker">Partnership &amp; Supply Models</span>
            <h2 className="zoo-big-title">Built for Scale.</h2>
          </div>
          <p className="zoo-editorial-sub">
            Partner directly with our Govindpura, Bhopal plant for bulk procurement, territory
            distributorship, and private-label manufacturing.
          </p>
        </div>

        <div className="b2b-grid-3">
          {B2B_PILLARS.map((item) => (
            <article key={item.code} className="b2b-card">
              <div>
                <span className="b2b-code">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>

              <div>
                <div className="b2b-specs">
                  {item.specs.map((s) => (
                    <span key={s}>✓ {s}</span>
                  ))}
                </div>
                <Link to={item.to} className="b2b-card-link">
                  {item.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="b2b-trust-bar">
          <span>✓ Direct Factory Pricing</span>
          <span>✓ 500ml to 50L Pack Sizes</span>
          <span>✓ pH &amp; Viscosity Batch Tested</span>
          <span>✓ Pan-India Dispatch</span>
        </div>
      </div>
    </section>
  );
}
