import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const FOOTER_SURYA = ['S', 'u', 'r', 'y', 'a'];
const FOOTER_LAB = ['L', 'a', 'b'];

export default function Footer() {
  const { settings } = useStore();
  return (
    <footer className="footer saf-min-footer">
      <div className="container">
        <div className="footer-top footer-unilever-grid">
          <div>
            <Link to="/" className="saf-footer-logo">
              <img src="/assets/logo.png" alt="Surya Labs" />
            </Link>
            <p className="saf-footer-tagline">
              Batch-verified hygiene &amp; specialty chemical manufacturing — Bhopal (Est. 1986).
            </p>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/science">Quality &amp; R&amp;D</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/admin">Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4>Solutions</h4>
            <ul>
              <li><Link to="/solutions?brand=Surya%20Hygiene#catalogue">Surya Hygiene</Link></li>
              <li><Link to="/solutions?brand=Surya%20Luxury#catalogue">Surya Luxury</Link></li>
              <li><Link to="/solutions?brand=H2O%20Chlore#catalogue">H2O Chlore</Link></li>
              <li><Link to="/solutions#catalogue">All Products →</Link></li>
            </ul>
          </div>

          <div>
            <h4>Leadership</h4>
            <ul>
              <li><strong>{settings.leader1}</strong></li>
              <li><strong>{settings.leader2}</strong></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="saf-footer-contact">
              <li>{settings.address}</li>
              <li>
                <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`}>{settings.phone1}</a>
              </li>
              <li>
                <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`}>{settings.phone2}</a>
              </li>
              <li>
                <a href={`mailto:${settings.email}`} className="saf-footer-mail">
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Giant Animated 3D Glass "Surya Lab" Wordmark (Above Copyright Bar) */}
      <motion.div
        className="saf-footer-3d-glass-wrap"
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <div className="saf-footer-3d-glass">
          {FOOTER_SURYA.map((ch, idx) => (
            <motion.span
              key={`fs-${idx}`}
              className="saf-3d-surya saf-intro-char"
              variants={{
                hidden: { opacity: 0, y: -95 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    type: 'spring',
                    stiffness: 260,
                    damping: 18,
                    delay: idx * 0.09,
                  },
                },
              }}
            >
              {ch}
            </motion.span>
          ))}
          <span className="saf-3d-space">&nbsp;</span>
          {FOOTER_LAB.map((ch, idx) => (
            <motion.strong
              key={`fl-${idx}`}
              className="saf-3d-lab saf-intro-char"
              variants={{
                hidden: { opacity: 0, y: -95 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    type: 'spring',
                    stiffness: 260,
                    damping: 18,
                    delay: (FOOTER_SURYA.length + idx) * 0.09,
                  },
                },
              }}
            >
              {ch}
            </motion.strong>
          ))}
        </div>
      </motion.div>

      <div className="container" style={{ paddingBottom: '22px' }}>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Surya Labs • Surya Group.</span>
          <div className="footer-bottom-links">
            <Link to="/solutions">Portfolio</Link>
            <span>•</span>
            <Link to="/science">Quality</Link>
            <span>•</span>
            <span>Bhopal 462023</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
