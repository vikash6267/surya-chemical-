import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BRANDS } from '../data/products';
import { useStore } from '../context/StoreContext';

const BRAND_GROUPS = [
  { id: 'all', label: 'All Brands' },
  { id: 'home', label: 'Home & Hygiene' },
  { id: 'personal', label: 'Personal Care' },
  { id: 'institutional', label: 'Institutional & Water' },
];

const BRAND_PHOTOS = {
  'Surya Hygiene': '/assets/mosaic-home-luxury.jpg',
  'Surya Luxury': '/assets/mosaic-formulation-craft.jpg',
  'Surya Hygiene Professional': '/assets/institutional-care.jpg',
  'H2O Chlore': '/assets/mosaic-water-purity.jpg',
  'Surya Public Health': '/assets/rnd-quality.jpg',
  'Surya Essentials': '/assets/products-care.jpg',
  'Surya Labs': '/assets/mosaic-editorial-lab.jpg',
};

const classifyBrand = (name) => {
  const n = name.toLowerCase();
  if (n.includes('luxury') || n.includes('essential')) return 'personal';
  if (n.includes('chlore') || n.includes('professional') || n.includes('public')) return 'institutional';
  return 'home';
};

export default function BrandsStrip() {
  const { categories } = useStore();
  const [activeGroup, setActiveGroup] = useState('all');

  const brandCounts = useMemo(() => {
    const map = {};
    for (const cat of categories) {
      for (const item of cat.items) {
        map[item.brand] = (map[item.brand] || 0) + 1;
      }
    }
    return map;
  }, [categories]);

  const visibleBrands =
    activeGroup === 'all'
      ? BRANDS
      : BRANDS.filter((b) => classifyBrand(b.name) === activeGroup);

  return (
    <section className="section-pad section-stone" id="brands">
      <div className="container">
        <div className="gallery-header reveal visible">
          <div>
            <div className="galaxy-section-head" style={{ marginBottom: '10px' }}>
              <span className="galaxy-slash" aria-hidden="true">/</span>
              <h2 className="display-heading">
                Our <span className="serif">brands</span>, one quality standard.
              </h2>
            </div>
            <p className="lead-copy" style={{ maxWidth: '600px' }}>
              7 specialized brands across home hygiene, personal care, water treatment &amp; industrial solutions.
            </p>
          </div>
          <Link to="/solutions#catalogue" className="pill-btn pill-btn-primary">
            Explore All 85+ Products →
          </Link>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter brands by business group" style={{ marginBottom: '28px' }}>
          {BRAND_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              className={`filter-tab${activeGroup === g.id ? ' active' : ''}`}
              onClick={() => setActiveGroup(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div
          className={`brand-showcase-grid${activeGroup === 'all' ? ' brand-grid-balanced' : ''}`}
          key={activeGroup}
        >
          {visibleBrands.map((brand, idx) => {
            const count = brandCounts[brand.name] || 0;
            const countLabel = count === 1 ? '1 item' : `${count} items`;
            const photo = BRAND_PHOTOS[brand.name] || '/assets/mosaic-editorial-lab.jpg';

            return (
              <Link
                to={`/solutions?brand=${encodeURIComponent(brand.name)}#catalogue`}
                className={`brand-showcase-card story-card-animated${activeGroup === 'all' && idx === 0 ? ' is-featured' : ''}`}
                style={{ animationDelay: `${idx * 0.04}s` }}
                key={brand.name}
              >
                <div className="brand-card-media">
                  <img src={photo} alt={brand.name} />
                  <div className="brand-card-scrim" />
                  <span className="brand-card-count">{countLabel}</span>
                </div>

                <div className="brand-card-body">
                  <div>
                    <h3>{brand.name}</h3>
                    <p>{brand.desc}</p>
                  </div>
                  <span className="pg-brand-link">View products →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
