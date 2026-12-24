import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const FEATURED_SNOS = [
  '001', // 01 Laundry & Fabric Care
  '046', // 02 Floor & Surface Care
  '009', // 03 Bathroom & Toilet Care
  '055', // 04 Dish & Kitchen Care
  '058', // 05 Hand & Personal Care
  '015', // 06 Air Care & Fragrance
  '022', // 07 Professional & Institutional Cleaning
  '070', // 08 Water Treatment & Swimming Pool
  '075', // 09 Public Health & Pest Control
  '038', // 10 Specialty & Household Products
  '078', // 11 Automotive Care
  '081', // 12 Industrial & Specialty Chemicals
  '043', // 13 Battery & Demineralised Water
  '044', // 14 Bath & Wellness
];

const REAL_LIFE_MAP = {
  '001': '/assets/indian-laundry-care.jpg',
  '046': '/assets/indian-floor-care.jpg',
  '009': '/assets/indian-bathroom-care.jpg',
  '055': '/assets/real-dishwash-kitchen.jpg',
  '058': '/assets/real-hand-wash.jpg',
  '015': '/assets/indian-air-care.jpg',
  '022': '/assets/real-deep-phenyl.jpg',
  '070': '/assets/real-pool-water.jpg',
  '075': '/assets/rnd-quality.jpg',
  '038': '/assets/real-marble-shine.jpg',
  '078': '/assets/cat-auto-care.jpg',
  '081': '/assets/cat-chemicals-lab.jpg',
  '043': '/assets/mosaic-water-purity.jpg',
  '044': '/assets/real-toilet-care.jpg',
};

const CAT_REAL_MAP = {
  '01': '/assets/indian-laundry-care.jpg',
  '02': '/assets/indian-floor-care.jpg',
  '03': '/assets/indian-bathroom-care.jpg',
  '04': '/assets/real-dishwash-kitchen.jpg',
  '05': '/assets/real-hand-wash.jpg',
  '06': '/assets/indian-air-care.jpg',
  '07': '/assets/real-deep-phenyl.jpg',
  '08': '/assets/real-pool-water.jpg',
  '09': '/assets/rnd-quality.jpg',
  '10': '/assets/real-marble-shine.jpg',
  '11': '/assets/cat-auto-care.jpg',
  '12': '/assets/cat-chemicals-lab.jpg',
  '13': '/assets/mosaic-water-purity.jpg',
  '14': '/assets/real-toilet-care.jpg',
};

export default function RadsannFeaturedProducts() {
  const { categories } = useStore();
  const [selectedCat, setSelectedCat] = useState('featured');
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const totalProducts = useMemo(
    () => categories.reduce((sum, c) => sum + c.items.length, 0),
    [categories]
  );

  const displayed = useMemo(() => {
    const list = [];
    if (selectedCat === 'featured') {
      for (const cat of categories) {
        for (const item of cat.items) {
          if (FEATURED_SNOS.includes(item.sno)) {
            const thumb = item.image?.startsWith('data:')
              ? item.image
              : REAL_LIFE_MAP[item.sno] || CAT_REAL_MAP[cat.id] || item.image || cat.image;
            list.push({ ...item, thumb, categoryId: cat.id, categoryTitle: cat.title });
          }
        }
      }
      return list.slice(0, 14);
    }

    for (const cat of categories) {
      if (selectedCat === 'all' || cat.id === selectedCat) {
        for (const item of cat.items) {
          const thumb = item.image?.startsWith('data:')
            ? item.image
            : REAL_LIFE_MAP[item.sno] || CAT_REAL_MAP[cat.id] || item.image || cat.image;
          list.push({ ...item, thumb, categoryId: cat.id, categoryTitle: cat.title });
        }
      }
    }
    return list;
  }, [categories, selectedCat]);

  return (
    <section className="saf-proj-section" id="featured-products">
      <div className="container">
        {/* Safricode 2-Column Editorial Section Header */}
        <div className="saf-proj-header">
          <div className="saf-proj-kicker-col">
            <span className="saf-dot-kicker">• OUR LATEST FORMULATIONS</span>
          </div>

          <div className="saf-proj-title-col">
            <h2 className="saf-cond-heading">
              <span className="saf-gold">OUR</span> FORMULATIONS
            </h2>
            <p className="saf-proj-lead">
              Core formulations across all 14 product categories.
            </p>

            {/* Safricode Underline Tab Switcher + Category Selector */}
            <div className="saf-proj-tabs">
              <button
                type="button"
                className={`saf-tab-btn${selectedCat === 'featured' ? ' active' : ''}`}
                onClick={() => setSelectedCat('featured')}
              >
                14 Main Products
              </button>
              <button
                type="button"
                className={`saf-tab-btn${selectedCat === 'all' ? ' active' : ''}`}
                onClick={() => setSelectedCat('all')}
              >
                All {totalProducts} products
              </button>

              <select
                className="saf-proj-select"
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                aria-label="Filter by product category"
              >
                <option value="featured">Filter: All 14 Main Products</option>
                <option value="all">Filter: All 14 Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.id} — {cat.title} ({cat.items.length})
                  </option>
                ))}
              </select>

              <Link to="/solutions#catalogue" className="saf-tab-link">
                Full directory →
              </Link>
            </div>
          </div>
        </div>

        {/* Consistent B2B Architectural Product Grid */}
        <div className="b2b-prod-grid">
          {displayed.map((prod, idx) => (
            <motion.article
              key={`${prod.categoryTitle}-${prod.sno}`}
              className="b2b-prod-card"
              role="button"
              tabIndex={0}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.45,
                delay: Math.min((idx % 3) * 0.06, 0.12),
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setActiveProduct(prod)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProduct(prod);
                }
              }}
            >
              <div className="b2b-prod-media">
                <img src={prod.thumb} alt={prod.name} loading="lazy" />
              </div>

              <div className="b2b-prod-body">
                <h3>{prod.name}</h3>
                <span className="b2b-prod-cat">{prod.categoryTitle}</span>

                <div className="b2b-prod-foot">
                  <span className="b2b-prod-link">View Specs &amp; Photo →</span>
                  <Link
                    to="/contact"
                    className="b2b-prod-quote"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Bulk Quote
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {activeProduct && (
        <div
          className="unilever-story-modal-backdrop"
          onClick={() => setActiveProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.name}
        >
          <div className="unilever-story-modal" onClick={(e) => e.stopPropagation()}>
            <div className="unilever-story-modal-head">
              <span className="bento-kicker">
                S.No #{activeProduct.sno} • {activeProduct.brand}
              </span>
              <button
                type="button"
                className="unilever-story-close"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product details"
              >
                ✕
              </button>
            </div>
            <div className="product-modal-photo">
              <img src={activeProduct.thumb} alt={activeProduct.name} />
            </div>
            <h3>{activeProduct.name}</h3>
            <p className="unilever-story-modal-summary">
              Division {activeProduct.categoryId}: {activeProduct.categoryTitle}. Manufactured &amp;
              batch-verified at Surya Labs, Govindpura Industrial Area, Bhopal.
            </p>
            <p>
              Available in standard retail packs as well as 5L, 25L, and 50L institutional bulk
              containers, with OEM / private-label formulation support.
            </p>
            <div className="product-modal-actions">
              <Link
                to={`/solutions?brand=${encodeURIComponent(activeProduct.brand)}#catalogue`}
                className="hero-solid-btn"
                onClick={() => setActiveProduct(null)}
              >
                View in Catalogue →
              </Link>
              <Link
                to="/contact"
                className="hero-ghost-dark-btn"
                onClick={() => setActiveProduct(null)}
              >
                Request Bulk Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
