import { Link } from 'react-router-dom';

const SECTORS = [
  {
    code: '01',
    title: 'Hospitals & Healthcare',
    desc: 'High-efficacy disinfectants, hand sanitizers, and S1–S9 clinical-grade hygiene concentrates.',
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
  },
  {
    code: '02',
    title: 'Hotels & Hospitality',
    desc: 'Streak-free glass, marble, dishwash, laundry, and luxury fragrance systems for properties.',
    to: '/solutions?brand=Surya%20Luxury#catalogue',
  },
  {
    code: '03',
    title: 'Corporate & Campuses',
    desc: 'Cost-efficient 5L–50L bulk surface, washroom, and floor care for offices and institutions.',
    to: '/solutions#catalogue',
  },
  {
    code: '04',
    title: 'Water & Swimming Pools',
    desc: 'H2O Chlore TCCA, sodium hypochlorite, pH boosters, and PAC for pools and treatment plants.',
    to: '/solutions?brand=H2O%20Chlore#catalogue',
  },
  {
    code: '05',
    title: 'Municipal & Public Health',
    desc: 'Anti-larva oils, malaria oils, and herbal deodorizing powders for vector-control programs.',
    to: '/solutions?brand=Surya%20Public%20Health#catalogue',
  },
  {
    code: '06',
    title: 'Retail & OEM Brands',
    desc: 'Ready-to-sell consumer packs and turnkey private-label formulation under your own brand.',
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
            <p className="saf-proj-lead">
              Delivering batch-verified chemical and hygiene solutions tailored for institutional,
              commercial, and retail buyers across India.
            </p>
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
