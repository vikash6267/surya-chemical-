import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BRANDS } from '../data/products';
import { useStore } from '../context/StoreContext';

const CATEGORY_GALLERY_PHOTOS = {
  '01': '/assets/gal-cat-01.jpg',
  '02': '/assets/gal-cat-02.jpg?v=2',
  '03': '/assets/gal-cat-03.jpg?v=2',
  '04': '/assets/gal-cat-04.jpg',
  '05': '/assets/gal-cat-05.jpg',
  '06': '/assets/gal-cat-06.jpg',
  '07': '/assets/gal-cat-07.jpg',
  '08': '/assets/gal-cat-08.jpg',
  '09': '/assets/gal-cat-09.jpg',
  '10': '/assets/gal-cat-10.jpg',
  '11': '/assets/gal-cat-11.jpg',
  '12': '/assets/gal-cat-12.jpg',
  '13': '/assets/gal-cat-13.jpg',
  '14': '/assets/gal-cat-14.jpg',
};

export default function ProductCatalogue() {
  const { categories: CATEGORIES = [] } = useStore();
  const [searchParams] = useSearchParams();
  const initialBrand = searchParams.get('brand') || 'All';

  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [activeCatId, setActiveCatId] = useState('01');
  const [query, setQuery] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const paramBrand = searchParams.get('brand');
    if (paramBrand) setSelectedBrand(paramBrand);
  }, [searchParams]);

  const normalizedQuery = query.trim().toLowerCase();
  const isSearchingOrBranded = Boolean(normalizedQuery || selectedBrand !== 'All');

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCatId) || CATEGORIES[0] || null,
    [CATEGORIES, activeCatId]
  );

  const visibleProducts = useMemo(() => {
    const list = [];
    CATEGORIES.forEach((cat) => {
      if (!isSearchingOrBranded && activeCategory && cat.id !== activeCategory.id) return;
      const catPhoto =
        cat.image || CATEGORY_GALLERY_PHOTOS[cat.id] || '/assets/rnd-quality.jpg';
      (cat.items || []).forEach((item, idx) => {
        const matchesBrand = selectedBrand === 'All' || item.brand === selectedBrand;
        const matchesQuery =
          !normalizedQuery ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.brand.toLowerCase().includes(normalizedQuery) ||
          (item.sno && item.sno.includes(normalizedQuery)) ||
          cat.title.toLowerCase().includes(normalizedQuery);
        if (matchesBrand && matchesQuery) {
          list.push({
            ...item,
            key: `${cat.id}-${item.sno || idx}`,
            catId: cat.id,
            catTitle: cat.title,
            photo: item.image || catPhoto,
          });
        }
      });
    });
    return list;
  }, [CATEGORIES, activeCategory, selectedBrand, normalizedQuery, isSearchingOrBranded]);

  const resetFilters = () => {
    setSelectedBrand('All');
    setQuery('');
    setActiveCatId('01');
  };

  return (
    <section className="saf-cat-directory" id="catalogue">
      <div className="saf-container">
        {/* Search & Brand Filter Bar */}
        <div className="saf-cat-toolbar">
          <div className="saf-cat-search-wrap">
            <input
              type="search"
              className="catalogue-search"
              placeholder="Search products by name, brand, or code (e.g. Hand Wash, TCCA, Phenyl)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
          </div>
          <select
            className="saf-proj-select"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            aria-label="Filter by brand"
          >
            <option value="All">All Brands</option>
            {BRANDS.map((b) => (
              <option key={b.name} value={b.name}>
                {b.name}
              </option>
            ))}
          </select>
          {isSearchingOrBranded && (
            <button type="button" className="saf-gal-reset-btn" onClick={resetFilters}>
              Clear Filter ✕
            </button>
          )}
        </div>

        {/* Horizontal Category Pill Tabs (distinct from Gallery) */}
        {!isSearchingOrBranded && (
          <div className="saf-cat-pill-bar" role="tablist" aria-label="Product Categories">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory?.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCatId(cat.id)}
                  className={`saf-cat-pill ${isActive ? 'active' : ''}`}
                >
                  <span className="saf-cat-pill-num">{cat.id}</span>
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Category Spotlight Banner */}
        {!isSearchingOrBranded && activeCategory && (
          <div className="saf-cat-spotlight">
            <div className="saf-cat-spotlight-img">
              <img
                src={
                  activeCategory.image ||
                  CATEGORY_GALLERY_PHOTOS[activeCategory.id] ||
                  '/assets/rnd-quality.jpg'
                }
                alt={activeCategory.title}
              />
            </div>
            <div className="saf-cat-spotlight-info">
              <span className="saf-gal-prod-eyebrow">CATEGORY {activeCategory.id}</span>
              <h3>{activeCategory.title}</h3>
              <p>
                Batch-verified formulations available in retail packs, institutional cans, and bulk OEM supply.
              </p>
              <div className="saf-cat-spotlight-meta">
                <span>{visibleProducts.length} Formulations</span>
                <Link to="/contact" className="saf-gal-inq-link">
                  Request Category Quote →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Search/Brand Results Header */}
        {isSearchingOrBranded && (
          <div className="saf-gal-prod-header" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div>
              <span className="saf-gal-prod-eyebrow">CATALOG SEARCH</span>
              <h3 className="saf-gal-prod-heading">
                Matching Formulations
                <span className="saf-gal-prod-badge">{visibleProducts.length} Items</span>
              </h3>
            </div>
          </div>
        )}

        {/* Product Cards Grid */}
        {visibleProducts.length === 0 ? (
          <p className="saf-gal-sub" style={{ padding: '24px 0' }}>
            No products matched your current search or brand filter.
          </p>
        ) : (
          <div className="saf-gal-prod-grid">
            {visibleProducts.map((prod) => (
              <article key={prod.key} className="saf-gal-prod-card">
                <div
                  className="saf-gal-prod-img-wrap"
                  onClick={() => setLightboxItem(prod)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxItem(prod);
                    }
                  }}
                  aria-label={`View ${prod.name}`}
                >
                  <img src={prod.photo} alt={prod.name} loading="lazy" />
                  <span className="saf-gal-prod-brand">{prod.brand}</span>
                </div>
                <div className="saf-gal-prod-body">
                  <span className="saf-gal-prod-cat">
                    #{prod.sno} · {prod.catTitle}
                  </span>
                  <h4 className="saf-gal-prod-name">{prod.name}</h4>
                  <div className="saf-gal-prod-footer">
                    <button
                      type="button"
                      className="saf-gal-zoom-btn"
                      onClick={() => setLightboxItem(prod)}
                    >
                      Quick View
                    </button>
                    <Link to="/contact" className="saf-gal-inq-link">
                      Bulk Quote →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="saf-gal-lightbox"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="saf-gal-lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="saf-gal-lightbox-close"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
            >
              ✕
            </button>
            <div className="saf-gal-lightbox-img">
              <img src={lightboxItem.photo} alt={lightboxItem.name} />
            </div>
            <div className="saf-gal-lightbox-info">
              <span className="saf-gal-prod-cat">
                #{lightboxItem.sno} · {lightboxItem.catTitle}
              </span>
              <h3>{lightboxItem.name}</h3>
              <p>
                Brand: <strong>{lightboxItem.brand}</strong> • Bulk &amp; Private Label Available
              </p>
              <Link
                to="/contact"
                className="saf-btn saf-btn-gold"
                onClick={() => setLightboxItem(null)}
              >
                Request Bulk Quote →
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
