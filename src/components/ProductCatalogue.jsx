import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BRANDS } from '../data/products';
import { useStore } from '../context/StoreContext';

const BRAND_MAP = Object.fromEntries(BRANDS.map((b) => [b.name, b]));

export default function ProductCatalogue() {
  const { categories: CATEGORIES } = useStore();
  const [searchParams] = useSearchParams();
  const initialBrand = searchParams.get('brand') || 'All';

  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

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

        <div className="catalogue-controls reveal">
          <div className="catalogue-search-row">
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
          </div>

          <div className="category-pill-row" role="tablist" aria-label="Filter by category">
            <button
              type="button"
              className={`cat-pill-tab${selectedCategory === 'All' ? ' active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >
              All 14 Categories
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cat-pill-tab${selectedCategory === cat.id ? ' active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span>{cat.id}</span> {cat.title}
              </button>
            ))}
          </div>

          <div className="brand-filter-row" role="tablist" aria-label="Filter by brand">
            <button
              type="button"
              className={`filter-tab${selectedBrand === 'All' ? ' active' : ''}`}
              onClick={() => setSelectedBrand('All')}
            >
              All Brands (85)
            </button>
            {BRANDS.map((brand) => (
              <button
                key={brand.name}
                type="button"
                className={`filter-tab${selectedBrand === brand.name ? ' active' : ''}`}
                onClick={() => setSelectedBrand(brand.name)}
              >
                {brand.name}
              </button>
            ))}
          </div>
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
                {cat.image && (
                  <div className="catalogue-card-media">
                    <img src={cat.image} alt={cat.title} />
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
                      color: '#003da5',
                      bg: '#e8f0fe',
                    };
                    return (
                      <div className="catalogue-row" key={item.sno}>
                        <span className="item-sno">{item.sno}</span>
                        <div className="item-main-wrap">
                          {(item.image || cat.image) && (
                            <img src={item.image || cat.image} alt={item.name} className="item-thumb" />
                          )}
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
                        <Link to="/contact" className="item-inquire">
                          Inquire →
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
