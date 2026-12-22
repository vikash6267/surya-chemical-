import { Link } from 'react-router-dom';

const SOLUTIONS_CARDS = [
  {
    tag: 'DIVISION 02',
    title: 'FLOOR CARE SOLUTIONS',
    image: '/assets/indian-floor-care.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    tag: 'DIVISION 05',
    title: 'HAND HYGIENE SOLUTIONS',
    image: '/assets/real-hand-wash.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    tag: 'DIVISION 03',
    title: 'BATHROOM CARE SOLUTIONS',
    image: '/assets/indian-bathroom-care.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    tag: 'DIVISION 04',
    title: 'KITCHEN CLEANING SOLUTIONS',
    image: '/assets/real-dishwash-kitchen.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    tag: 'DIVISION 06',
    title: 'AIR CARE SOLUTIONS',
    image: '/assets/indian-air-care.jpg',
    to: '/solutions?brand=Surya%20Luxury#catalogue',
  },
  {
    tag: 'DIVISION 01',
    title: 'LAUNDRY CARE SOLUTIONS',
    image: '/assets/indian-laundry-care.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    tag: 'DIVISION 08',
    title: 'WATER & POOL SOLUTIONS',
    image: '/assets/real-pool-water.jpg',
    to: '/solutions?brand=H2O%20Chlore#catalogue',
  },
];

export default function RadsannChallenges() {
  return (
    <section className="saf-sol-section wishbon-carousel-section" id="challenges">
      <div className="container">
        <div className="saf-proj-header" style={{ marginBottom: '36px' }}>
          <div className="saf-proj-kicker-col">
            <span className="saf-dot-kicker">• TARGETED DIVISIONS</span>
          </div>
          <div className="saf-proj-title-col" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2 className="saf-cond-heading">
                <span className="saf-gold">CORE</span> SOLUTIONS
              </h2>
            </div>
            <Link to="/solutions#catalogue" className="saf-tab-link">
              Explore all 85+ products →
            </Link>
          </div>
        </div>
      </div>

      <div className="wishbon-marquee-outer" aria-label="Hygiene Solutions Showcase">
        <div className="wishbon-marquee-track">
          {[...SOLUTIONS_CARDS, ...SOLUTIONS_CARDS].map((card, idx) => (
            <Link key={`${card.title}-${idx}`} to={card.to} className="saf-sol-card">
              <img src={card.image} alt={card.title} />
              <div className="saf-sol-scrim" />
              <div className="saf-sol-label">
                <span className="saf-proj-loc-tag">{card.tag}</span>
                <div className="saf-proj-name-box">
                  <h3>{card.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
