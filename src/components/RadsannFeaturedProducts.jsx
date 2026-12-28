import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const FEATURED_SNOS = [
  '001', // Surya Hygiene - Laundry & Fabric Care
  '046', // Surya Hygiene - Floor & Surface Care
  '015', // Surya Luxury - Air Care & Fragrance
  '022', // Surya Hygiene Professional - S1 Concentrate
  '070', // H2O Chlore - TCCA Water Treatment
  '081', // Surya Labs - IPA Industrial Chemical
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
            const thumb = item.image || REAL_LIFE_MAP[item.sno] || CAT_REAL_MAP[cat.id] || cat.image;
            list.push({ ...item, thumb, categoryId: cat.id, categoryTitle: cat.title });
          }
        }
      }
      return list.slice(0, 6);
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
    <section className="saf-proj-section saf-formu-section" id="featured-products">
      <div className="container">
        {/* Centered Reference-Style Section Header */}
        <div className="saf-formu-head">
          <span className="saf-formu-pill">• INTEGRATED FORMULATION PLANT • GOVINDPURA, BHOPAL</span>
          <h2 className="saf-formu-title">
            OUR <span>FORMULATIONS</span>
          </h2>
          <p className="saf-formu-sub">
            Surya Labs manufactures batch-verified hygiene, personal care, and specialty chemical
            formulations at our Bhopal facility. Explore our core product lines.
          </p>

          <div className="saf-formu-controls">
            <button
              type="button"
              className={`saf-formu-tab${selectedCat === 'featured' ? ' active' : ''}`}
              onClick={() => setSelectedCat('featured')}
            >
              ✦ Main Products
            </button>

            <select
              className="saf-formu-select"
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              aria-label="Filter by product category"
            >
              <option value="featured">Filter: Main Products</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.id} — {cat.title} ({cat.items.length})
                </option>
              ))}
            </select>

            <Link to="/solutions#catalogue" className="saf-formu-dir-link">
              Full Directory →
            </Link>
          </div>
        </div>

        {/* 3-Column Reference-Style Product Cards */}
        <div className="saf-formu-grid">
          {displayed.map((prod, idx) => (
            <motion.article
              key={`${prod.categoryTitle}-${prod.sno}`}
              className="saf-formu-card"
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
              <div className="saf-formu-media">
                <img src={prod.thumb} alt={prod.name} loading="lazy" />
                <div className="saf-formu-scrim" />
                <div className="saf-formu-badges">
                  <span className="saf-formu-brand-badge">{prod.brand}</span>
                  <span className="saf-formu-cat-badge">{prod.categoryTitle}</span>
                </div>
                <h3 className="saf-formu-card-title">{prod.name}</h3>
              </div>

              <div className="saf-formu-body">
                <p className="saf-formu-desc">
                  Batch-verified {prod.categoryTitle.toLowerCase()} formulation engineered at our Bhopal plant for consistent retail and institutional performance.
                </p>

                <div className="saf-formu-tags">
                  <span>✓ Batch-Verified QC</span>
                  <span>✓ Bulk &amp; Retail Packs</span>
                  <span>✓ Code #{prod.sno}</span>
                </div>

                <Link
                  to="/contact"
                  className="saf-formu-cta"
                  onClick={(e) => e.stopPropagation()}
                >
                  REQUEST BULK QUOTE / SPECS ↗
                </Link>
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
              Available in standard retail packs as well as bulk institutional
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
