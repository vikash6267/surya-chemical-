import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const B2B_PILLARS = [
  {
    code: '01 / DISTRIBUTION',
    title: 'Regional Distributorship',
    desc: '7 specialized brand lines with reliable factory margins and steady Bhopal dispatch.',
    image: '/assets/indian-floor-care.jpg',
    to: '/contact',
    cta: 'Apply Now →',
  },
  {
    code: '02 / INSTITUTIONAL',
    title: '5L–50L Bulk Concentrates',
    desc: 'High-dilution S1–S9 commercial systems and H2O Chlore water treatment supply.',
    image: '/assets/facility.jpg',
    to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue',
    cta: 'View Bulk Range →',
  },
  {
    code: '03 / CONTRACT MFG',
    title: 'OEM & Private Label',
    desc: 'Custom formulation, stability testing, and compliant packaging under your brand.',
    image: '/assets/rnd-quality.jpg',
    to: '/contact',
    cta: 'Start OEM →',
  },
];

export default function B2BSolutions() {
  return (
    <section className="zoo-section zoo-section-light b2b-pillars-section" id="b2b">
      <div className="container">
        <div className="saf-proj-header" style={{ marginBottom: '40px' }}>
          <div className="saf-proj-kicker-col">
            <span className="saf-dot-kicker">• PARTNERSHIP MODELS</span>
          </div>
          <div className="saf-proj-title-col">
            <h2 className="saf-cond-heading">
              <span className="saf-gold">BUILT FOR</span> SCALE
            </h2>
          </div>
        </div>

        <div className="b2b-grid-3">
          {B2B_PILLARS.map((item, idx) => (
            <motion.article
              key={item.code}
              className="b2b-card saf-b2b-visual-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="saf-b2b-card-media">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>

              <div className="saf-b2b-card-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <Link to={item.to} className="b2b-card-link">
                  {item.cta}
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
