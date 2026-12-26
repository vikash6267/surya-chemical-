import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const FOOTER_SURYA = ['S', 'u', 'r', 'y', 'a'];
const FOOTER_LAB = ['L', 'a', 'b'];

export default function Footer() {
  const { settings } = useStore();
  const { pathname } = useLocation();
  const showSignatureBand = pathname === '/' || pathname === '/about';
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

      {/* Final "Surya Lab" Brand-Signature Band (Home & About Us only) */}
      {showSignatureBand && (
        <div className="saf-navy-signature">
        <div className="saf-navy-transition" aria-hidden="true" />
        <div className="saf-navy-glow" aria-hidden="true" />

        {/* Thin Golden Flowing Wave Lines Behind & Beneath Text */}
        <svg
          className="saf-navy-waves"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="safGoldWave1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(212, 175, 55, 0)" />
              <stop offset="30%" stopColor="rgba(247, 227, 181, 0.45)" />
              <stop offset="50%" stopColor="rgba(212, 175, 55, 0.75)" />
              <stop offset="70%" stopColor="rgba(247, 227, 181, 0.45)" />
              <stop offset="100%" stopColor="rgba(212, 175, 55, 0)" />
            </linearGradient>
            <linearGradient id="safGoldWave2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(197, 164, 126, 0)" />
              <stop offset="35%" stopColor="rgba(227, 200, 164, 0.3)" />
              <stop offset="65%" stopColor="rgba(247, 227, 181, 0.55)" />
              <stop offset="100%" stopColor="rgba(197, 164, 126, 0)" />
            </linearGradient>
          </defs>
          <path
            className="saf-wave-path saf-wave-a"
            d="M-60,168 C220,96 480,236 760,154 C1040,72 1260,210 1500,142"
            fill="none"
            stroke="url(#safGoldWave1)"
            strokeWidth="1.4"
          />
          <path
            className="saf-wave-path saf-wave-b"
            d="M-60,206 C260,268 540,118 820,196 C1100,274 1300,138 1500,188"
            fill="none"
            stroke="url(#safGoldWave2)"
            strokeWidth="1.15"
          />
          <path
            className="saf-wave-path saf-wave-c"
            d="M-60,254 C300,210 560,286 880,242 C1180,198 1340,268 1500,236"
            fill="none"
            stroke="url(#safGoldWave1)"
            strokeWidth="0.95"
          />
        </svg>

        <motion.div
          className="saf-navy-wordmark-wrap"
          aria-hidden="true"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
        >
          <div className="saf-navy-wordmark">
            {FOOTER_SURYA.map((ch, idx) => (
              <motion.span
                key={`fs-${idx}`}
                className="saf-navy-surya saf-intro-char"
                variants={{
                  hidden: { opacity: 0, y: -90 },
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
            <span className="saf-navy-space">&nbsp;</span>
            {FOOTER_LAB.map((ch, idx) => (
              <motion.strong
                key={`fl-${idx}`}
                className="saf-navy-lab saf-intro-char"
                variants={{
                  hidden: { opacity: 0, y: -90 },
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

          <motion.div
            className="saf-footer-sig-meta"
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: 0.65, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <div className="intro-line">
              <span className="intro-line-fill" />
            </div>
            <p className="intro-tagline">Precision Formulations • Under Surya Group</p>
            <div className="saf-intro-logo-badge">
              <img src="/assets/logo.png" alt="Surya Labs" />
            </div>
          </motion.div>
        </motion.div>
        </div>
      )}

      <div className="container saf-navy-bottom-container">
        <div className="footer-bottom saf-navy-copyright">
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
