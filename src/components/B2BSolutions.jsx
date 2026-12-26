import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

export default function B2BSolutions() {
  const { services = [] } = useStore();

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
          {services.map((item, idx) => (
            <motion.article
              key={item.id || item.tag || idx}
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
                <span className="saf-b2b-code">{item.tag || `0${idx + 1} / SERVICE`}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <Link to={item.to || '/contact'} className="saf-b2b-link">
                  {item.cta || 'Inquire Now →'}
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
