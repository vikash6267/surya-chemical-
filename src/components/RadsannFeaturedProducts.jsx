import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const FEATURED_SNOS = [
  '049', // Surface Cleaner (14 photos)
  '048', // Eco Friendly Floor Cleaner (5 photos)
  '047', // Pino Power+ (8 photos)
  '053', // Floor Cleaner Concentrate (10 photos)
  '060', // Hand Care (8 photos)
  '058', // Hand Wash (5 photos)
  '015', // Room Freshener (8 photos)
  '039', // Naphthalene Balls (4 photos)
];

export default function RadsannFeaturedProducts() {
  const { categories } = useStore();
  const [selectedCat, setSelectedCat] = useState('featured');
  const [activeProduct, setActiveProduct] = useState(null);
  const [modalImgIdx, setModalImgIdx] = useState(0);
  const [modalZoomed, setModalZoomed] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
        setModalZoomed(false);
      } else if (activeProduct && activeProduct.gallery?.length > 1) {
        if (e.key === 'ArrowRight') {
          setModalZoomed(false);
          setModalImgIdx((i) => (i + 1) % activeProduct.gallery.length);
        } else if (e.key === 'ArrowLeft') {
          setModalZoomed(false);
          setModalImgIdx((i) => (i - 1 + activeProduct.gallery.length) % activeProduct.gallery.length);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProduct]);

  const totalProducts = useMemo(
    () => categories.reduce((sum, c) => sum + c.items.length, 0),
    [categories]
  );

  const displayed = useMemo(() => {
    const buildItem = (cat, item) => {
      const gallery =
        Array.isArray(item.images) && item.images.length > 0
          ? item.images
          : item.image
            ? [
                { src: item.image, label: 'Front View' },
                ...(item.backImage ? [{ src: item.backImage, label: 'Back Label' }] : []),
              ]
            : [];
      return {
        ...item,
        thumb: item.image || '',
        gallery,
        categoryId: cat.id,
        categoryTitle: cat.title,
      };
    };

    const list = [];
    if (selectedCat === 'featured') {
      for (const cat of categories) {
        for (const item of cat.items) {
          if (FEATURED_SNOS.includes(item.sno)) {
            list.push(buildItem(cat, item));
          }
        }
      }
      return list.slice(0, 8);
    }

    for (const cat of categories) {
      if (selectedCat === 'all' || cat.id === selectedCat) {
        for (const item of cat.items) {
          list.push(buildItem(cat, item));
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

        {/* 4-Column Studio Product Cards */}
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
              onClick={() => {
                setModalImgIdx(0);
                setModalZoomed(false);
                setActiveProduct(prod);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setModalImgIdx(0);
                  setModalZoomed(false);
                  setActiveProduct(prod);
                }
              }}
            >
              <div className="saf-formu-media">
                {prod.thumb ? (
                  <img src={prod.thumb} alt={prod.name} loading="lazy" />
                ) : (
                  <div className="saf-gal-prod-placeholder">
                    <span>{prod.brand}</span>
                    <small>Original Photo Pending</small>
                  </div>
                )}
              </div>

              <div className="saf-formu-body">
                <h3 className="saf-formu-clean-title">{prod.name}</h3>
                {prod.caption && (
                  <p className="saf-formu-clean-caption">{prod.caption}</p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {activeProduct && (() => {
        const gallery = activeProduct.gallery || [];
        const activeImg = gallery[modalImgIdx] || gallery[0] || (activeProduct.thumb ? { src: activeProduct.thumb, label: 'Front View' } : null);
        const hasMultiple = gallery.length > 1;
        return (
          <div
            className="unilever-story-modal-backdrop product-modal-backdrop"
            onClick={() => {
              setActiveProduct(null);
              setModalZoomed(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activeProduct.name}
          >
            <div className="unilever-story-modal product-modal-showcase" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="unilever-story-close product-modal-close"
                onClick={() => {
                  setActiveProduct(null);
                  setModalZoomed(false);
                }}
                aria-label="Close product details"
              >
                ✕
              </button>

              <div className={`product-modal-media ${modalZoomed ? 'is-zoomed' : ''}`}>
                <span className="product-modal-badge">
                  {activeProduct.brand}
                </span>
                {hasMultiple && (
                  <button
                    type="button"
                    className="saf-gal-nav-btn saf-gal-nav-prev"
                    onClick={() => {
                      setModalZoomed(false);
                      setModalImgIdx((i) => (i - 1 + gallery.length) % gallery.length);
                    }}
                    aria-label="Previous view"
                  >
                    ‹
                  </button>
                )}
                {activeImg ? (
                  <img
                    src={activeImg.src}
                    alt={`${activeProduct.name} — ${activeImg.label}`}
                    onClick={() => setModalZoomed((z) => !z)}
                    title={modalZoomed ? 'Click to reset zoom' : 'Click to zoom'}
                  />
                ) : (
                  <div className="saf-gal-prod-placeholder">
                    <span>{activeProduct.brand}</span>
                    <small>Original Photo Pending</small>
                  </div>
                )}
                {hasMultiple && (
                  <button
                    type="button"
                    className="saf-gal-nav-btn saf-gal-nav-next"
                    onClick={() => {
                      setModalZoomed(false);
                      setModalImgIdx((i) => (i + 1) % gallery.length);
                    }}
                    aria-label="Next view"
                  >
                    ›
                  </button>
                )}
                {activeImg && (
                  <button
                    type="button"
                    className="saf-gal-zoom-toggle"
                    onClick={() => setModalZoomed((z) => !z)}
                  >
                    {modalZoomed ? '1× Reset' : '🔍 Zoom'}
                  </button>
                )}
              </div>

              <div className="product-modal-details">
                <span className="product-modal-division">
                  {activeProduct.categoryTitle}
                </span>
                <h3>{activeProduct.name}</h3>
                <p className="product-modal-desc">
                  Formulated &amp; batch-verified at Surya Labs, Govindpura Industrial Area, Bhopal for consistent institutional and retail performance.
                </p>

                {hasMultiple && (
                  <div className="saf-gal-thumb-strip" role="tablist" aria-label="Product views">
                    {gallery.map((g, idx) => (
                      <button
                        key={`${g.src}-${idx}`}
                        type="button"
                        role="tab"
                        aria-selected={idx === modalImgIdx}
                        className={`saf-gal-thumb-btn ${idx === modalImgIdx ? 'active' : ''}`}
                        onClick={() => {
                          setModalZoomed(false);
                          setModalImgIdx(idx);
                        }}
                        title={g.label}
                      >
                        <img src={g.src} alt={`${activeProduct.name} ${g.label}`} />
                      </button>
                    ))}
                  </div>
                )}

                <div className="product-modal-specs">
                  <div className="product-modal-spec-item">
                    <span>Quality</span>
                    <strong>ISO &amp; Batch Tested</strong>
                  </div>
                  <div className="product-modal-spec-item">
                    <span>Supply</span>
                    <strong>Retail, Bulk &amp; OEM</strong>
                  </div>
                </div>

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
          </div>
        );
      })()}
    </section>
  );
}
