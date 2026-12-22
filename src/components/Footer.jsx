import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { settings } = useStore();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top footer-unilever-grid">
          <div>
            <div className="footer-logo-box">
              <img src="/assets/logo.png" alt="Surya Labs" />
            </div>
            <p style={{ maxWidth: '300px', fontSize: '0.9rem', lineHeight: '1.65', marginBottom: '14px' }}>
              Batch-verified hygiene, personal care &amp; specialty chemical formulations — Bhopal.
            </p>
            <span className="footer-heritage-badge">Surya Group • Est. 1986</span>
          </div>

          <div>
            <h4>Our Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About &amp; Surya Group</Link></li>
              <li><Link to="/science">Quality &amp; R&amp;D</Link></li>
              <li><Link to="/contact">Partner With Us</Link></li>
              <li><Link to="/admin">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4>Brands &amp; Solutions</h4>
            <ul>
              <li><Link to="/solutions?brand=Surya%20Hygiene#catalogue">Surya Hygiene</Link></li>
              <li><Link to="/solutions?brand=Surya%20Luxury#catalogue">Surya Luxury</Link></li>
              <li><Link to="/solutions?brand=H2O%20Chlore#catalogue">H2O Chlore</Link></li>
              <li><Link to="/solutions?brand=Surya%20Hygiene%20Professional#catalogue">Hygiene Professional</Link></li>
              <li><Link to="/solutions#catalogue">All 85+ Formulations →</Link></li>
            </ul>
          </div>

          <div>
            <h4>Leadership</h4>
            <ul>
              <li>
                <strong>{settings.leader1}</strong>
              </li>
              <li>
                <strong>{settings.leader2}</strong>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact Details</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-meta-label">Address:</span>{' '}
                <span>{settings.address}</span>
              </li>
              <li>
                <span className="footer-meta-label">Phone:</span>{' '}
                <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`} className="footer-highlight-link">
                  {settings.phone1}
                </a>
              </li>
              <li>
                <span className="footer-meta-label">WhatsApp / Call:</span>{' '}
                <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`} className="footer-highlight-link">
                  {settings.phone2}
                </a>
              </li>
              <li>
                <span className="footer-meta-label">Email:</span>{' '}
                <a href={`mailto:${settings.email}`} className="footer-highlight-link">
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Surya Labs • Surya Group. All rights reserved.</span>
          <div className="footer-bottom-links">
            <Link to="/science">Quality Standards</Link>
            <span>•</span>
            <Link to="/solutions">Product Portfolio</Link>
            <span>•</span>
            <span>Govindpura Industrial Area, Bhopal 462023</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
