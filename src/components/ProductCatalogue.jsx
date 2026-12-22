import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BRANDS } from '../data/products';
import { useStore } from '../context/StoreContext';

const BRAND_MAP = Object.fromEntries(BRANDS.map((b) => [b.name, b]));

const CATEGORY_REAL_PHOTO = {
  '01': '/assets/indian-laundry-care.jpg',
  '02': '/assets/indian-floor-care.jpg',
  '03': '/assets/indian-bathroom-care.jpg',
  '04': '/assets/real-dishwash-kitchen.jpg',
  '05': '/assets/real-hand-wash.jpg',
  '06': '/assets/indian-air-care.jpg',
  '07': '/assets/real-deep-phenyl.jpg',
  '08': '/assets/real-pool-water.jpg',
  '09': '/assets/rnd-quality.jpg',
  '10': '/assets/real-deep-phenyl.jpg',
  '11': '/assets/cat-auto-care.jpg',
  '12': '/assets/cat-chemicals-lab.jpg',
  '13': '/assets/mosaic-water-purity.jpg',
  '14': '/assets/mosaic-home-luxury.jpg',
};

export default function ProductCatalogue() {
  const { categories: CATEGORIES } = useStore();
  const [searchParams] = useSearchParams();
  const initialBrand = searchParams.get('brand') || 'All';

  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const paramBrand = searchParams.get('brand');
    if (paramBrand) setSelectedBrand(paramBrand);
  }, [searchParams]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = CATEGORIES.filter(
    (cat) => selectedCategory === 'All' || cat.id === selectedCategory
  )
    .map((cat) => {
      const items = cat.items.filter((item) => {
        const matchesBrand = selectedBrand === 'All' || item.brand === selectedBrand;
        const matchesQuery =
          !normalizedQuery ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.brand.toLowerCase().includes(normalizedQuery) ||
          item.sno.includes(normalizedQuery) ||
          cat.title.toLowerCase().includes(normalizedQuery);
        return matchesBrand && matchesQuery;
      });
      return { ...cat, items };
    })
    .filter((cat) => cat.items.length > 0);

  const totalShown = filteredCategories.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <section className="section-pad section-stone" id="catalogue">
      <div className="container">
        <div className="catalogue-header reveal">
          <div>
            <div className="galaxy-section-head" style={{ marginBottom: '8px' }}>
              <span className="galaxy-slash" aria-hidden="true">/</span>
              <h2 className="display-heading">
                Complete Product <span className="serif">Portfolio</span> across {CATEGORIES.length} categories.
              </h2>
            </div>
            <p className="lead-copy" style={{ marginTop: '12px' }}>
              Filter by any of our 7 Surya Labs brands, browse by category, or search by product name
              and serial number.
            </p>
          </div>
          <div className="catalogue-count-badge">
            <strong>{totalShown}</strong>
            <span>Products Shown</span>
          </div>
        </div>

        <div className="catalogue-controls reveal visible">
          <div className="catalogue-search-row catalogue-3col">
            <input
              type="search"
              className="catalogue-search"
              placeholder="Search 85 products (e.g. Hand Wash, TCCA, Phenyl, S1, 001)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
            <select
              className="catalogue-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All 14 Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.id} — {cat.title}
                </option>
              ))}
            </select>
            <select
              className="catalogue-select"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              aria-label="Filter by brand"
            >
              <option value="All">All 7 Brands (85)</option>
              {BRANDS.map((brand) => (
                <option key={brand.name} value={brand.name}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          {(selectedCategory !== 'All' || selectedBrand !== 'All' || query.trim()) && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px', flexWrap: 'wrap', gap: '10px' }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Showing {totalShown} product{totalShown === 1 ? '' : 's'}
                {selectedBrand !== 'All' ? ` • ${selectedBrand}` : ''}
                {selectedCategory !== 'All' ? ` • Category ${selectedCategory}` : ''}
              </span>
              <button
                type="button"
                className="pill-btn pill-btn-outline pill-btn-sm"
                onClick={() => {
                  setSelectedBrand('All');
                  setSelectedCategory('All');
                  setQuery('');
                }}
              >
                Reset Filters ✕
              </button>
            </div>
          )}
        </div>

        {filteredCategories.length === 0 ? (
          <div className="catalogue-empty">
            <p>No products matched your current filter. Try clearing the search or selecting All Brands.</p>
            <button
              type="button"
              className="pill-btn pill-btn-primary pill-btn-sm"
              onClick={() => {
                setSelectedBrand('All');
                setSelectedCategory('All');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className={`catalogue-grid${filteredCategories.length === 1 ? ' single-category' : ''}`}>
            {filteredCategories.map((cat) => (
              <article className="catalogue-card reveal visible" key={cat.id}>
                {(CATEGORY_REAL_PHOTO[cat.id] || cat.image) && (
                  <div className="catalogue-card-media">
                    <img src={cat.image?.startsWith('data:') ? cat.image : CATEGORY_REAL_PHOTO[cat.id] || cat.image} alt={cat.title} />
                  </div>
                )}
                <div className="catalogue-card-head">
                  <div>
                    <span className="cat-num">{cat.id}</span>
                    <h3>{cat.title}</h3>
                  </div>
                  <span className="cat-count">{cat.items.length} items</span>
                </div>

                <div className="catalogue-table">
                  {cat.items.map((item) => {
                    const style = BRAND_MAP[item.brand] || {
                      color: '#3d5a47',
                      bg: '#ece7df',
                    };
                    const itemPhoto = item.image?.startsWith('data:')
                      ? item.image
                      : CATEGORY_REAL_PHOTO[cat.id] || item.image || cat.image;

                    return (
                      <div
                        className="catalogue-row catalogue-row-clickable"
                        key={item.sno}
                        role="button"
                        tabIndex={0}
                        onClick={() =>
                          setActiveProduct({
                            ...item,
                            photo: itemPhoto,
                            categoryId: cat.id,
                            categoryTitle: cat.title,
                          })
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveProduct({
                              ...item,
                              photo: itemPhoto,
                              categoryId: cat.id,
                              categoryTitle: cat.title,
                            });
                          }
                        }}
                      >
                        <span className="item-sno">{item.sno}</span>
                        <div className="item-main-wrap">
                          <img
                            src={itemPhoto}
                            alt={item.name}
                            className="item-thumb"
                          />
                          <div className="item-main">
                            <span className="item-name">{item.name}</span>
                            <span
                              className="item-brand-pill"
                              style={{ color: style.color, backgroundColor: style.bg }}
                            >
                              {item.brand}
                            </span>
                          </div>
                        </div>
                        <span className="item-inquire">
                          View →
                        </span>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal for All 85 Products */}
      {activeProduct && (
        <div
          className="unilever-story-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.name}
          onClick={() => setActiveProduct(null)}
        >
          <div className="unilever-story-modal product-detail-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="unilever-story-close"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
            >
              ✕
            </button>
            <img src={activeProduct.photo} alt={activeProduct.name} />
            <div className="unilever-story-modal-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span className="kicker" style={{ marginBottom: 0 }}>
                  #{activeProduct.sno} • {activeProduct.categoryId} {activeProduct.categoryTitle}
                </span>
              </div>
              <h3 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: '1.55rem', fontWeight: 500 }}>
                {activeProduct.name}
              </h3>
              <p style={{ marginBottom: '16px' }}>
                Formulated under <strong>{activeProduct.brand}</strong> at Surya Labs, Govindpura Industrial Area, Bhopal. Batch-verified for pH balance, viscosity, and consistent performance.
              </p>
              <div className="product-modal-specs">
                <span>✓ Retail &amp; 5L–50L Bulk Packs</span>
                <span>✓ Batch-Tested Quality</span>
                <span>✓ Private Label Ready</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '20px' }}>
                <Link
                  to="/contact"
                  className="pill-btn pill-btn-primary"
                  onClick={() => setActiveProduct(null)}
                >
                  Request Bulk Quote →
                </Link>
                <a
                  href={`https://wa.me/919303136088?text=${encodeURIComponent(
                    `Hello Surya Labs, I would like pricing and pack details for #${activeProduct.sno} ${activeProduct.name} (${activeProduct.brand}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn-outline"
                >
                  Inquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
