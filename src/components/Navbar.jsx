import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { categories } = useStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === '/' || pathname === '/gallery';
  const isGallery = pathname === '/gallery';
  const totalProducts = categories.reduce((sum, c) => sum + c.items.length, 0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('surya_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('surya_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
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
  };

  const handleSelectResult = (brand) => {
    closeAll();
    setQuery('');
    navigate(`/solutions?brand=${encodeURIComponent(brand)}#catalogue`);
  };

  return (
    <>
      <header className={`corp-navbar botanical-navbar${isHome ? ' nav-home-overlay' : ''}${isGallery ? ' nav-gallery-light' : ''}${scrolled ? ' scrolled' : ''}`}>
        <div className="container corp-nav-inner">
          <Link to="/" className="corp-brand" aria-label="Surya Labs Home" onClick={closeAll}>
            <img src="/assets/logo.png" alt="Surya Labs" />
          </Link>

          <nav className="corp-nav-desktop" aria-label="Primary Navigation">
            <NavLink to="/" end onClick={closeAll}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span>Home</span>
            </NavLink>
            <NavLink to="/about" onClick={closeAll}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <span>About Us</span>
            </NavLink>
            <NavLink to="/solutions" onClick={closeAll}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              <span>Products</span>
            </NavLink>
            <NavLink to="/services" onClick={closeAll}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              <span>Services</span>
            </NavLink>
            <NavLink to="/updates" onClick={closeAll}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>New Updates</span>
            </NavLink>
            <NavLink to="/gallery" onClick={closeAll}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span>Gallery</span>
            </NavLink>
            <NavLink to="/career" onClick={closeAll}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              <span>Career</span>
            </NavLink>
            <NavLink to="/contact" onClick={closeAll}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>Contact</span>
            </NavLink>
          </nav>

          <div className="corp-nav-actions">
            <button
              type="button"
              className={`saf-theme-switch${theme === 'dark' ? ' is-dark' : ''}`}
              onClick={toggleTheme}
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              <span className="saf-switch-stars" aria-hidden="true">✦</span>
              <motion.span
                className="saf-switch-thumb"
                layout
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              >
                {theme === 'dark' ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                )}
              </motion.span>
            </button>

            <button
              type="button"
              className="unilever-search-btn"
              aria-label="Search formulations and brands"
              aria-expanded={searchOpen}
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen((prev) => !prev);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <a
              href="/Surya-Labs-Catalog.pdf"
              download="Surya-Labs-Catalog.pdf"
              className="botanical-nav-cta nav-cta-desktop"
              onClick={closeAll}
            >
              Download Catalog ↓
            </a>

            <button
              type="button"
              className="corp-mobile-toggle"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => {
                setSearchOpen(false);
                setMobileOpen((prev) => !prev);
              }}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="corp-mobile-drawer">
            <NavLink to="/" end onClick={closeAll}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span>Home</span>
            </NavLink>
            <NavLink to="/about" onClick={closeAll}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <span>About Us</span>
            </NavLink>
            <NavLink to="/solutions" onClick={closeAll}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              <span>Products</span>
            </NavLink>
            <NavLink to="/services" onClick={closeAll}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              <span>Services</span>
            </NavLink>
            <NavLink to="/updates" onClick={closeAll}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>New Updates</span>
            </NavLink>
            <NavLink to="/gallery" onClick={closeAll}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span>Gallery</span>
            </NavLink>
            <NavLink to="/career" onClick={closeAll}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              <span>Career</span>
            </NavLink>
            <NavLink to="/contact" onClick={closeAll}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>Contact</span>
            </NavLink>
            <a
              href="/Surya-Labs-Catalog.pdf"
              download="Surya-Labs-Catalog.pdf"
              className="botanical-nav-cta"
              style={{ justifyContent: 'center', marginTop: '8px' }}
              onClick={closeAll}
            >
              Download Catalog ↓
            </a>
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
                placeholder="Search products, brands (e.g. H2O Chlore, Surya Luxury, Disinfectant)..."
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
