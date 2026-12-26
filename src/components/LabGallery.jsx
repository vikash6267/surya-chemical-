import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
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

export default function LabGallery() {
  const { categories = [] } = useStore();
  const [activeCatId, setActiveCatId] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeCatId) || null,
    [categories, activeCatId]
  );

  const visibleProducts = useMemo(() => {
    if (!activeCategory) return [];
    const catPhoto =
      activeCategory.image ||
      CATEGORY_GALLERY_PHOTOS[activeCategory.id] ||
      '/assets/rnd-quality.jpg';
    return (activeCategory.items || []).map((item, idx) => ({
      ...item,
      key: `${activeCategory.id}-${item.sno || idx}`,
      catId: activeCategory.id,
      catTitle: activeCategory.title,
      photo: item.image || catPhoto,
    }));
  }, [activeCategory]);

  const handleSelectCategory = (id) => {
    setActiveCatId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        setTimeout(() => {
          document.getElementById('gallery-products')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 60);
      }
      return next;
    });
  };

  return (
    <section id="gallery" className="saf-section saf-gallery-section">
      <div className="saf-container">
        {/* Section Header */}
        <div className="saf-gal-header">
          <div>
            <div className="saf-eyebrow">• GALLERY &amp; PRODUCT CATEGORIES</div>
            <h2 className="saf-gal-title">
              Surya Lab <span>14 Specialized Categories</span>
            </h2>
            <p className="saf-gal-sub">
              Explore all 14 specialized formulation categories manufactured at our facility. Click any category to view its products.
            </p>
          </div>
        </div>

        {/* 14 Categories Visual Grid */}
        <div className="saf-gal-cat-grid">
          {categories.map((cat) => {
            const isActive = activeCatId === cat.id;
            const photo = cat.image || CATEGORY_GALLERY_PHOTOS[cat.id] || '/assets/rnd-quality.jpg';
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`saf-gal-cat-card ${isActive ? 'active' : ''}`}
                aria-pressed={isActive}
              >
                <div className="saf-gal-cat-img-wrap">
                  <img src={photo} alt={cat.title} loading="lazy" />
                  <span className="saf-gal-cat-num">{cat.id}</span>
                </div>
                <div className="saf-gal-cat-body">
                  <h3 className="saf-gal-cat-title">{cat.title}</h3>
                  <span className="saf-gal-cat-count">
                    {cat.items?.length || 0} Products
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Category Products (shown only when a category is clicked) */}
        {activeCategory && (
          <div id="gallery-products">
            <div className="saf-gal-prod-header">
              <div>
                <span className="saf-gal-prod-eyebrow">CATEGORY {activeCategory.id}</span>
                <h3 className="saf-gal-prod-heading">
                  {activeCategory.title}
                  <span className="saf-gal-prod-badge">{visibleProducts.length} Items</span>
                </h3>
              </div>
              <button
                type="button"
                className="saf-gal-reset-btn"
                onClick={() => setActiveCatId(null)}
              >
                Close ✕
              </button>
            </div>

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
                      {prod.catId} · {prod.catTitle}
                    </span>
                    <h4 className="saf-gal-prod-name">{prod.name}</h4>
                    <div className="saf-gal-prod-footer">
                      <button
                        type="button"
                        className="saf-gal-zoom-btn"
                        onClick={() => setLightboxItem(prod)}
                      >
                        View Photo
                      </button>
                      <Link to="/contact" className="saf-gal-inq-link">
                        Inquire →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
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
                {lightboxItem.catId} · {lightboxItem.catTitle}
              </span>
              <h3>{lightboxItem.name}</h3>
              <p>Brand: <strong>{lightboxItem.brand}</strong> • Bulk &amp; Private Label Available</p>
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
