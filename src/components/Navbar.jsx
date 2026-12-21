import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const MEGA_MENUS = {
  company: {
    title: 'Our Company',
    desc: 'Operating under Surya Group (Since 1986) from Govindpura Industrial Area, Bhopal with disciplined laboratory standards.',
    links: [
      { label: 'About Surya Labs & Heritage', to: '/about' },
      { label: 'Leadership & Governance', to: '/about#leadership' },
      { label: 'Purpose & Impact Standards', to: '/#purpose' },
      { label: 'Partner & Bulk Inquiries', to: '/contact' },
    ],
  },
  brands: {
    title: 'Brands & Formulations',
    desc: 'Seven specialized brands across 14 product categories serving households, hospitality, healthcare, and industry.',
    links: [
      { label: 'Surya Hygiene (Home Care)', to: '/solutions?brand=Surya%20Hygiene#catalogue' },
      { label: 'Surya Luxury (Personal Care)', to: '/solutions?brand=Surya%20Luxury#catalogue' },
      { label: 'H2O Chlore (Water Care)', to: '/solutions?brand=H2O%20Chlore#catalogue' },
      { label: 'Surya Hygiene Professional', to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue' },
      { label: 'Explore Full Catalogue', to: '/solutions#catalogue' },
    ],
  },
  science: {
    title: 'Science & Manufacturing',
    desc: 'Every batch undergoes pH, viscosity, stability, and active-purity verification before leaving our Bhopal plant.',
    links: [
      { label: 'Formulation R&D Bench', to: '/science' },
      { label: 'Quality Assurance & Testing', to: '/science#quality' },
      { label: 'Facility & Lab Gallery', to: '/science#gallery' },
      { label: 'Private Label Manufacturing', to: '/contact' },
    ],
  },
};

export default function Navbar() {
  const { categories } = useStore();
  const navigate = useNavigate();
  const totalProducts = categories.reduce((sum, c) => sum + c.items.length, 0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setActiveMega(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matches = [];
    for (const cat of categories) {
      for (const item of cat.items) {
        if (
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          cat.title.toLowerCase().includes(q)
        ) {
          matches.push({ ...item, categoryTitle: cat.title });
          if (matches.length >= 8) return matches;
        }
      }
    }
    return matches;
  }, [query, categories]);

  const closeAll = () => {
    setMobileOpen(false);
    setSearchOpen(false);
    setActiveMega(null);
  };

  const handleSelectResult = (brand) => {
    closeAll();
    setQuery('');
    navigate(`/solutions?brand=${encodeURIComponent(brand)}#catalogue`);
  };

  const megaData = activeMega ? MEGA_MENUS[activeMega] : null;

  return (
    <>
      <div className="corp-top-strip">
        <div className="container corp-strip-inner">
          <span>India — Bhopal Hub (HQ) | Surya Group, Est. 1986</span>
          <div className="corp-strip-links">
            <Link to="/science" onClick={closeAll}>Science &amp; R&amp;D</Link>
            <Link to="/solutions#catalogue" onClick={closeAll}>Catalogue ({totalProducts})</Link>
            <Link to="/admin" onClick={closeAll}>Admin Portal</Link>
          </div>
        </div>
      </div>

      <header
        className={`corp-navbar${scrolled ? ' scrolled' : ''}`}
        onMouseLeave={() => setActiveMega(null)}
      >
        <div className="container corp-nav-inner">
          <Link to="/" className="corp-brand" aria-label="Surya Labs Home" onClick={closeAll}>
            <img src="/assets/logo.png" alt="Surya Labs" />
          </Link>

          <nav className="corp-nav-desktop" aria-label="Primary Navigation">
            <NavLink to="/" end onMouseEnter={() => setActiveMega(null)} onClick={closeAll}>
              Home
            </NavLink>
            <NavLink
              to="/about"
              onMouseEnter={() => setActiveMega('company')}
              onClick={closeAll}
            >
              Company ▾
            </NavLink>
            <NavLink
              to="/solutions"
              onMouseEnter={() => setActiveMega('brands')}
              onClick={closeAll}
            >
              Products ({totalProducts}) ▾
            </NavLink>
            <NavLink
              to="/science"
              onMouseEnter={() => setActiveMega('science')}
              onClick={closeAll}
            >
              Science ▾
            </NavLink>
            <NavLink to="/contact" onMouseEnter={() => setActiveMega(null)} onClick={closeAll}>
              Contact
            </NavLink>
            <NavLink to="/admin" onMouseEnter={() => setActiveMega(null)} onClick={closeAll}>
              Admin
            </NavLink>
          </nav>

          <div className="corp-nav-actions">
            <button
              type="button"
              className="unilever-search-btn"
              aria-label="Search formulations and brands"
              aria-expanded={searchOpen}
              onClick={() => {
                setMobileOpen(false);
                setActiveMega(null);
                setSearchOpen((prev) => !prev);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span>Search</span>
            </button>

            <Link to="/contact" className="pill-btn pill-btn-primary pill-btn-sm nav-cta-desktop" onClick={closeAll}>
              Partner With Us
            </Link>

            <button
              type="button"
              className="corp-mobile-toggle"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => {
                setSearchOpen(false);
                setActiveMega(null);
                setMobileOpen((prev) => !prev);
              }}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Unilever-Style Mega Menu Dropdown */}
        {megaData && (
          <div className="unilever-mega-menu">
            <div className="container unilever-mega-grid">
              <div className="unilever-mega-intro">
                <span className="kicker" style={{ marginBottom: '8px' }}>Surya Labs Portal</span>
                <h3>{megaData.title}</h3>
                <p>{megaData.desc}</p>
              </div>
              <div className="unilever-mega-links">
                {megaData.links.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="unilever-mega-link"
                    onClick={closeAll}
                  >
                    <span>{item.label}</span>
                    <span>→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {mobileOpen && (
          <div className="corp-mobile-drawer">
            <NavLink to="/" end onClick={closeAll}>Home</NavLink>
            <NavLink to="/about" onClick={closeAll}>Our Company &amp; Surya Group</NavLink>
            <NavLink to="/solutions" onClick={closeAll}>Brands &amp; Products ({totalProducts})</NavLink>
            <NavLink to="/science" onClick={closeAll}>Science &amp; R&amp;D</NavLink>
            <NavLink to="/contact" onClick={closeAll}>Contact</NavLink>
            <NavLink to="/admin" onClick={closeAll}>Admin</NavLink>
            <Link
              to="/contact"
              className="pill-btn pill-btn-primary"
              style={{ justifyContent: 'center', marginTop: '8px' }}
              onClick={closeAll}
            >
              Partner With Us
            </Link>
          </div>
        )}
      </header>

      {searchOpen && (
        <div
          className="unilever-search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search Surya Labs"
          onClick={() => setSearchOpen(false)}
        >
          <div className="unilever-search-box" onClick={(e) => e.stopPropagation()}>
            <div className="unilever-search-input-row">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${totalProducts}+ formulations, brands (e.g. H2O Chlore, Surya Luxury, Disinfectant)...`}
              />
              <button
                type="button"
                className="unilever-search-close"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                ✕
              </button>
            </div>

            {query.trim() ? (
              <div className="unilever-search-results">
                {searchResults.length > 0 ? (
                  searchResults.map((res, i) => (
                    <button
                      key={`${res.name}-${i}`}
                      type="button"
                      className="unilever-search-item"
                      onClick={() => handleSelectResult(res.brand)}
                    >
                      <div>
                        <strong>{res.name}</strong>
                        <span>{res.categoryTitle}</span>
                      </div>
                      <span className="unilever-search-brand">{res.brand} →</span>
                    </button>
                  ))
                ) : (
                  <div className="unilever-search-empty">
                    No formulations matched &ldquo;{query}&rdquo;. Try searching &ldquo;Surya Hygiene&rdquo;, &ldquo;Floor&rdquo;, or &ldquo;Soap&rdquo;.
                  </div>
                )}
              </div>
            ) : (
              <div className="unilever-search-quick">
                <span>Popular Searches:</span>
                {['Surya Hygiene', 'Surya Luxury', 'H2O Chlore', 'Surya Hygiene Professional'].map((b) => (
                  <button key={b} type="button" onClick={() => handleSelectResult(b)}>
                    {b}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
