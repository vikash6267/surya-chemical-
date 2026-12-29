import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { settings } = useStore();
  return (
    <footer className="footer saf-min-footer saf-footer-clean">
      <div className="container">
        <div className="saf-footer-minimal-grid">
          <div className="saf-footer-brand-col">
            <Link to="/" className="saf-footer-logo">
              <img src="/assets/logo.png" alt="Surya Labs" />
            </Link>
            <p className="saf-footer-tagline">
              Batch-verified hygiene, personal care &amp; specialty chemical manufacturing — Bhopal.
            </p>
            <span className="saf-footer-heritage">SURYA GROUP • EST. 1986</span>
          </div>

          <div className="saf-footer-links-col">
            <h4>Quick Links</h4>
            <div className="saf-footer-2col-links">
              <Link to="/">Home</Link>
              <Link to="/updates">New Updates</Link>
              <Link to="/about">About Us</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/solutions">Products</Link>
              <Link to="/career">Career</Link>
              <Link to="/services">Services</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div className="saf-footer-contact-col">
            <h4>Plant &amp; Contact</h4>
            <p className="saf-footer-addr">{settings.address}</p>
            <div className="saf-footer-contact-row">
              <span className="saf-footer-clabel">Contact:</span>
              <div className="saf-footer-phones">
                <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`}>{settings.phone1}</a>
                <span>•</span>
                <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`}>{settings.phone2}</a>
              </div>
            </div>
            <div className="saf-footer-contact-row">
              <span className="saf-footer-clabel">Email:</span>
              <a href={`mailto:${settings.email}`} className="saf-footer-mail">
                {settings.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container saf-navy-bottom-container">
        <div className="footer-bottom saf-navy-copyright">
          <span>&copy; {new Date().getFullYear()} Surya Labs &nbsp;&bull;&nbsp; Surya Group</span>
          <div className="footer-bottom-links">
            <Link to="/solutions">Portfolio</Link>
            <span>&bull;</span>
            <Link to="/science">Quality</Link>
            <span>&bull;</span>
            <span>Bhopal 462023</span>
            <span>&bull;</span>
            <Link to="/admin">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
