import { Link } from 'react-router-dom';

const SECTORS = [
  {
    code: '01',
    title: 'Hospitals & Healthcare',
    desc: 'Disinfectants, sanitizers & S1–S9 concentrates.',
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
  },
  {
    code: '02',
    title: 'Hotels & Hospitality',
    desc: 'Glass, marble, dishwash & fragrance systems.',
    to: '/solutions?brand=Surya%20Luxury#catalogue',
  },
  {
    code: '03',
    title: 'Corporate & Campuses',
    desc: '5L–50L bulk surface & washroom care.',
    to: '/solutions#catalogue',
  },
  {
    code: '04',
    title: 'Water & Swimming Pools',
    desc: 'H2O Chlore TCCA, hypo & pool treatment.',
    to: '/solutions?brand=H2O%20Chlore#catalogue',
  },
  {
    code: '05',
    title: 'Municipal & Public Health',
    desc: 'Anti-larva oils & vector-control formulations.',
    to: '/solutions?brand=Surya%20Public%20Health#catalogue',
  },
  {
    code: '06',
    title: 'Retail & OEM Brands',
    desc: 'Consumer packs & custom OEM branding.',
    to: '/contact',
  },
];

export default function SectorsServed() {
  return (
    <section className="saf-sectors-section" id="sectors">
      <div className="container">
        <div className="saf-proj-header" style={{ marginBottom: '28px' }}>
          <div className="saf-proj-kicker-col">
            <span className="saf-dot-kicker">• INDUSTRIES WE SERVE</span>
          </div>
          <div className="saf-proj-title-col">
            <h2 className="saf-cond-heading">
              <span className="saf-gold">TRUSTED ACROSS</span> SECTORS
            </h2>
          </div>
        </div>
      </div>

      <div className="saf-sectors-marquee-wrap" aria-label="Industries Served">
        <div className="saf-sectors-marquee-track">
          {[...SECTORS, ...SECTORS].map((sec, idx) => (
            <Link key={`${sec.code}-${idx}`} to={sec.to} className="saf-sector-card saf-sector-slide-card">
              <span className="saf-sector-num">{sec.code}</span>
              <h3>{sec.title}</h3>
              <p>{sec.desc}</p>
              <span className="saf-sector-link">Explore Range →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
