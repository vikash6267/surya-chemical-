import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { categories } = useStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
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
      <header className={`corp-navbar botanical-navbar${isHome ? ' nav-home-overlay' : ''}${scrolled ? ' scrolled' : ''}`}>
        <div className="container corp-nav-inner">
          <Link to="/" className="corp-brand" aria-label="Surya Labs Home" onClick={closeAll}>
            <img src="/assets/logo.png" alt="Surya Labs" />
          </Link>

          <nav className="corp-nav-desktop" aria-label="Primary Navigation">
            <NavLink to="/" end onClick={closeAll}>Home</NavLink>
            <NavLink to="/solutions" onClick={closeAll}>Products</NavLink>
            <NavLink to="/gallery" onClick={closeAll}>Gallery</NavLink>
            <NavLink to="/science" onClick={closeAll}>Quality &amp; R&amp;D</NavLink>
            <NavLink to="/about" onClick={closeAll}>About Us</NavLink>
            <NavLink to="/contact" onClick={closeAll}>Contact</NavLink>
            <NavLink to="/admin" onClick={closeAll}>Admin</NavLink>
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
            <NavLink to="/" end onClick={closeAll}>Home</NavLink>
            <NavLink to="/solutions" onClick={closeAll}>Products</NavLink>
            <NavLink to="/gallery" onClick={closeAll}>Gallery</NavLink>
            <NavLink to="/science" onClick={closeAll}>Quality &amp; R&amp;D</NavLink>
            <NavLink to="/about" onClick={closeAll}>About Us</NavLink>
            <NavLink to="/contact" onClick={closeAll}>Contact</NavLink>
            <NavLink to="/admin" onClick={closeAll}>Admin</NavLink>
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
