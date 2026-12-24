import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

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

      {/* Giant Animated 3D Glass "Surya Lab" Wordmark */}
      <motion.div
        className="saf-footer-3d-glass-wrap"
        aria-hidden="true"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="saf-footer-3d-glass">
          <span className="saf-3d-surya">Surya</span>
          <span className="saf-3d-space">&nbsp;</span>
          <strong className="saf-3d-lab">Lab</strong>
        </div>
      </motion.div>
    </footer>
  );
}
