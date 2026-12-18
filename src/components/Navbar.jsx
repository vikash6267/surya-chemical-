import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { categories } = useStore();
  const totalProducts = categories.reduce((sum, c) => sum + c.items.length, 0);
  const [expanded, setExpanded] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.classList.toggle('sidebar-expanded', expanded);
    return () => document.body.classList.remove('sidebar-expanded');
  }, [expanded]);

  const closeAll = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="mobile-topbar">
        <Link to="/" className="mobile-brand" onClick={closeAll}>
          <img src="/assets/logo.png" alt="Surya Labs" />
        </Link>
        <button
          type="button"
          className="mobile-toggle"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={closeAll}
          aria-hidden="true"
        />
      )}

      {/* Sidebar V11 Inspired Floating Glassmorphic Rail */}
      <aside
        className={`v11-sidebar${expanded ? ' expanded' : ''}${mobileOpen ? ' mobile-open' : ''}`}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        aria-label="Primary Navigation"
      >
        {/* Top Rose-Coral Gradient Cap */}
        <div className="v11-top-glow" />

        <div className="v11-header">
          <Link to="/" className="v11-brand-pill" onClick={closeAll}>
            <span className="v11-brand-mini" aria-hidden="true">SL</span>
            <img src="/assets/logo.png" alt="Surya Labs" className="v11-brand-full" />
          </Link>
          <button
            type="button"
            className="v11-pin-btn"
            aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? '←' : '→'}
          </button>
        </div>

        <nav className="v11-nav">
          <NavLink to="/" end className="v11-item" onClick={closeAll}>
            <span className="v11-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
              </svg>
            </span>
            <span className="v11-label">Home</span>
          </NavLink>

          <NavLink to="/about" className="v11-item" onClick={closeAll}>
            <span className="v11-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
              </svg>
            </span>
            <span className="v11-label">About &amp; Group</span>
          </NavLink>

          <div className="v11-group">
            <div className={`v11-item-row${pathname.startsWith('/solutions') ? ' active-parent' : ''}`}>
              <NavLink to="/solutions" className="v11-item" onClick={closeAll}>
                <span className="v11-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                </span>
                <span className="v11-label">Solutions ({totalProducts})</span>
              </NavLink>
              <button
                type="button"
                className="v11-chevron"
                aria-label="Toggle Solutions Submenu"
                onClick={() => setSolutionsOpen((prev) => !prev)}
              >
                {solutionsOpen ? '▾' : '▸'}
              </button>
            </div>

            {solutionsOpen && (
              <div className="v11-submenu">
                <Link to="/solutions" onClick={closeAll}>All 85 Products</Link>
                <Link to="/solutions?brand=Surya%20Hygiene" onClick={closeAll}>Surya Hygiene</Link>
                <Link to="/solutions?brand=Surya%20Luxury" onClick={closeAll}>Surya Luxury</Link>
                <Link to="/solutions?brand=H2O%20Chlore" onClick={closeAll}>H2O Chlore</Link>
              </div>
            )}
          </div>

          <NavLink to="/science" className="v11-item" onClick={closeAll}>
            <span className="v11-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 3h6v7l4.5 7.5a2 2 0 0 1-1.7 3H6.2a2 2 0 0 1-1.7-3L9 10V3z" />
              </svg>
            </span>
            <span className="v11-label">Science &amp; Lab</span>
          </NavLink>

          <NavLink to="/contact" className="v11-item" onClick={closeAll}>
            <span className="v11-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span className="v11-label">Contact</span>
          </NavLink>

          <NavLink to="/admin" className="v11-item" onClick={closeAll}>
            <span className="v11-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            <span className="v11-label">Admin Panel</span>
          </NavLink>
        </nav>

        <div className="v11-footer">
          <Link to="/contact" className="v11-cta-card" onClick={closeAll}>
            <span className="v11-avatar">SL</span>
            <div className="v11-cta-text">
              <strong>Partner With Us</strong>
              <span>Bhopal • Since 1986</span>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}
