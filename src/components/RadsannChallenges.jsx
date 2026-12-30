import { Link } from 'react-router-dom';

const SOLUTIONS_CARDS = [
  {
    title: 'FLOOR CARE',
    image: '/assets/sol-floor-care.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    title: 'HAND HYGIENE',
    image: '/assets/sol-hand-hygiene.jpg',
    pos: 'left top',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    title: 'BATHROOM CARE',
    image: '/assets/sol-bathroom-care.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    title: 'KITCHEN CARE',
    image: '/assets/sol-kitchen-care.jpg',
    pos: 'right center',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    title: 'AIR CARE',
    image: '/assets/sol-air-care.jpg',
    to: '/solutions?brand=Surya%20Luxury#catalogue',
  },
  {
    title: 'LAUNDRY CARE',
    image: '/assets/sol-laundry-care.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    title: 'WATER & POOL',
    image: '/assets/sol-water-pool.jpg',
    to: '/solutions?brand=H2O%20Chlore#catalogue',
  },
];

export default function RadsannChallenges() {
  return (
    <section className="saf-sol-section wishbon-carousel-section" id="challenges">
      <div className="container">
        <div className="saf-proj-header" style={{ marginBottom: '32px' }}>
          <div className="saf-proj-kicker-col">
            <span className="saf-dot-kicker">• SOLUTIONS</span>
          </div>
          <div
            className="saf-proj-title-col"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div>
              <h2 className="saf-cond-heading">
                <span className="saf-gold">CORE</span> SOLUTIONS
              </h2>
            </div>
            <Link to="/solutions#catalogue" className="saf-tab-link">
              Explore all products →
            </Link>
          </div>
        </div>
      </div>

      <div className="wishbon-marquee-outer" aria-label="Hygiene Solutions Showcase">
        <div className="wishbon-marquee-track">
          {[...SOLUTIONS_CARDS, ...SOLUTIONS_CARDS].map((card, idx) => (
            <Link key={`${card.title}-${idx}`} to={card.to} className="saf-sol-card">
              <img src={card.image} alt={card.title} style={{ objectPosition: card.pos || 'center' }} />
              <div className="saf-sol-scrim" />
              <div className="saf-sol-label">
                <div className="saf-proj-name-box saf-sol-title-anim">
                  <h3>{card.title}</h3>
                  <span className="saf-sol-arrow" aria-hidden="true">→</span>
                </div>
                <span className="saf-sol-rule" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
