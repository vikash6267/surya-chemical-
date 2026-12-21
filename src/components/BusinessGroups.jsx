import { Link } from 'react-router-dom';

const COLLECTIONS = [
  {
    code: '01 / PERSONAL WELLNESS & HAND CARE',
    title: 'Hand Wash, Lotions & Bath Salts',
    image: '/assets/products-care.jpg',
    to: '/solutions?brand=Surya%20Luxury#catalogue',
  },
  {
    code: '02 / SURFACE & HOUSEHOLD CARE',
    title: 'Floor, Kitchen & Glass Cleaners',
    image: '/assets/home-hygiene.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    code: '03 / LAUNDRY & FABRIC CARE',
    title: 'Detergents, Conditioners & Sanitizers',
    image: '/assets/cat-laundry.jpg',
    to: '/solutions#catalogue',
  },
  {
    code: '04 / WATER & INSTITUTIONAL CARE',
    title: 'H2O Chlore & S1–S9 Concentrates',
    image: '/assets/mosaic-water-purity.jpg',
    to: '/solutions?brand=H2O%20Chlore#catalogue',
  },
];

export default function BusinessGroups() {
  return (
    <section className="botanical-collections-section" id="business-groups">
      <div className="container">
        <div className="botanical-overlap-grid">
          {COLLECTIONS.map((col, idx) => (
            <Link key={col.code} to={col.to} className="botanical-col-card">
              <div className="botanical-col-head">
                <span>{col.code}</span>
                <h3>{col.title}</h3>
              </div>
              <div className="botanical-col-media">
                <img src={col.image} alt={col.title} />
              </div>
              {idx === 1 && (
                <span className="botanical-explore-pill">
                  EXPLORE PRODUCTS ↓
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
