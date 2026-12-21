import { Link } from 'react-router-dom';

const CHALLENGES = [
  {
    code: '01',
    title: 'Bathroom & Toilet Care',
    desc: 'Heavy-duty toilet cleaners, descalers & drain openers.',
    image: '/assets/real-toilet-care.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    code: '02',
    title: 'Marble & Floor Shine',
    desc: 'pH-balanced marble, granite, tile & floor cleaners.',
    image: '/assets/real-marble-shine.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    code: '03',
    title: 'Disinfectant Phenyl',
    desc: 'Concentrated pine, cresolic, carbolic & phenyl compounds.',
    image: '/assets/real-deep-phenyl.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    code: '04',
    title: 'Dish & Kitchen Care',
    desc: 'High-foam dish wash gel, veggie wash & oven cleaners.',
    image: '/assets/real-dishwash-kitchen.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
  {
    code: '05',
    title: 'Laundry & Fabric Care',
    desc: 'Detergent powders, Cleaner Matic & stain removers.',
    image: '/assets/real-laundry-wash.jpg',
    to: '/solutions?brand=Surya%20Hygiene#catalogue',
  },
];

export default function RadsannChallenges() {
  return (
    <section className="section-pad radsann-challenges-section" id="challenges">
      <div className="container">
        <div className="radsann-head-center">
          <span className="kicker">Surya Hygiene Solutions</span>
          <h2 className="radsann-serif-h2">
            Formulations built for every cleaning need.
          </h2>
        </div>

        <div className="radsann-challenge-grid">
          {CHALLENGES.map((item) => (
            <Link key={item.title} to={item.to} className="radsann-challenge-card">
              <div className="radsann-challenge-thumb">
                <img src={item.image} alt={item.title} />
                <span>{item.code}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="wishbon-cat-link">Explore →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
