import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function LabGallery() {
  const { categories = [] } = useStore();
  const [activeCatId, setActiveCatId] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setIsZoomed(false);
      } else if (lightboxItem && lightboxItem.gallery?.length > 1) {
        if (e.key === 'ArrowRight') {
          setIsZoomed(false);
          setLightboxIdx((i) => (i + 1) % lightboxItem.gallery.length);
        } else if (e.key === 'ArrowLeft') {
          setIsZoomed(false);
          setLightboxIdx((i) => (i - 1 + lightboxItem.gallery.length) % lightboxItem.gallery.length);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeCatId) || null,
    [categories, activeCatId]
  );

  const visibleProducts = useMemo(() => {
    if (!activeCategory) return [];
    return (activeCategory.items || []).map((item, idx) => {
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
        key: `${activeCategory.id}-${item.sno || idx}`,
        catId: activeCategory.id,
        catTitle: activeCategory.title,
        photo: item.image || '',
        backPhoto: item.backImage || '',
        gallery,
        caption: item.caption || '',
      };
    });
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
    <section className="saf-gal-section" id="lab-gallery">
      <div className="saf-container">
        <div className="saf-gal-head">
          <span className="saf-eyebrow">• FORMULATION ARCHIVE</span>
          <h2 className="saf-gal-title">
            Surya Labs <span>Product Gallery</span>
          </h2>
          <p className="saf-gal-sub">
            Explore all 14 specialized formulation categories manufactured at our Bhopal facility. Click any category to view its products.
          </p>
        </div>

        {/* 14 Categories Visual Grid */}
        <div className="saf-gal-cat-grid">
          {categories.map((cat) => {
            const isActive = activeCatId === cat.id;
            const photo = cat.image || '';
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`saf-gal-cat-card ${isActive ? 'active' : ''}`}
                aria-pressed={isActive}
              >
                <div className="saf-gal-cat-img-wrap">
                  {photo ? (
                    <img src={photo} alt={cat.title} loading="lazy" />
                  ) : (
                    <div className="saf-gal-prod-placeholder">
                      <span>{cat.title}</span>
                      <small>Original Photo Pending</small>
                    </div>
                  )}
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
                <article
                  key={prod.key}
                  className="saf-gal-prod-card"
                  onClick={() => {
                    if (!prod.photo) return;
                    setLightboxIdx(0);
                    setIsZoomed(false);
                    setLightboxItem(prod);
                  }}
                  role={prod.photo ? 'button' : undefined}
                  tabIndex={prod.photo ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (prod.photo && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setLightboxIdx(0);
                      setIsZoomed(false);
                      setLightboxItem(prod);
                    }
                  }}
                  aria-label={prod.photo ? `View ${prod.name}` : prod.name}
                >
                  <div className="saf-gal-prod-img-wrap">
                    {prod.photo ? (
                      <img src={prod.photo} alt={prod.name} loading="lazy" />
                    ) : (
                      <div className="saf-gal-prod-placeholder">
                        <span>{prod.brand}</span>
                        <small>Original Photo Pending</small>
                      </div>
                    )}
                    <span className="saf-gal-prod-brand">{prod.brand}</span>
                  </div>
                  <div className="saf-gal-prod-body">
                    <h4 className="saf-gal-prod-name">{prod.name}</h4>
                    {prod.caption && (
                      <p className="saf-formu-clean-caption">{prod.caption}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Gallery Modal */}
      {lightboxItem && lightboxItem.gallery?.length > 0 && (() => {
        const gallery = lightboxItem.gallery;
        const activeImg = gallery[lightboxIdx] || gallery[0];
        const hasMultiple = gallery.length > 1;
        return (
          <div
            className="saf-gal-lightbox"
            onClick={() => {
              setLightboxItem(null);
              setIsZoomed(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.name}
          >
            <div
              className="saf-gal-lightbox-card saf-gal-lightbox-gallery"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="saf-gal-lightbox-close"
                onClick={() => {
                  setLightboxItem(null);
                  setIsZoomed(false);
                }}
                aria-label="Close preview"
              >
                ✕
              </button>

              <div
                className={`saf-gal-lightbox-img ${isZoomed ? 'is-zoomed' : ''}`}
                onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
                onTouchEnd={(e) => {
                  if (touchStartX === null || !hasMultiple) return;
                  const diff = touchStartX - e.changedTouches[0].clientX;
                  if (Math.abs(diff) > 40) {
                    setIsZoomed(false);
                    setLightboxIdx((i) =>
                      diff > 0
                        ? (i + 1) % gallery.length
                        : (i - 1 + gallery.length) % gallery.length
                    );
                  }
                  setTouchStartX(null);
                }}
              >
                {hasMultiple && (
                  <button
                    type="button"
                    className="saf-gal-nav-btn saf-gal-nav-prev"
                    onClick={() => {
                      setIsZoomed(false);
                      setLightboxIdx((i) => (i - 1 + gallery.length) % gallery.length);
                    }}
                    aria-label="Previous photo"
                  >
                    ‹
                  </button>
                )}

                <img
                  src={activeImg.src}
                  alt={`${lightboxItem.name} — ${activeImg.label}`}
                  onClick={() => setIsZoomed((z) => !z)}
                  title={isZoomed ? 'Click to reset zoom' : 'Click to zoom'}
                />

                {hasMultiple && (
                  <button
                    type="button"
                    className="saf-gal-nav-btn saf-gal-nav-next"
                    onClick={() => {
                      setIsZoomed(false);
                      setLightboxIdx((i) => (i + 1) % gallery.length);
                    }}
                    aria-label="Next photo"
                  >
                    ›
                  </button>
                )}

                <button
                  type="button"
                  className="saf-gal-zoom-toggle"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
                >
                  {isZoomed ? '1× Reset' : '🔍 Zoom'}
                </button>
              </div>

              <div className="saf-gal-lightbox-info">
                <span className="saf-gal-prod-cat">
                  {lightboxItem.catId} · {lightboxItem.catTitle}
                </span>
                <h3>{lightboxItem.name}</h3>
                {lightboxItem.caption && (
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    {lightboxItem.caption}
                  </p>
                )}
                <p style={{ fontSize: '0.82rem', marginBottom: '10px' }}>
                  View: <strong>{activeImg.label}</strong>
                  {hasMultiple ? ` (${lightboxIdx + 1} / ${gallery.length})` : ''}
                </p>

                {hasMultiple && (
                  <div className="saf-gal-thumb-strip" role="tablist" aria-label="Product views">
                    {gallery.map((g, idx) => (
                      <button
                        key={`${g.src}-${idx}`}
                        type="button"
                        role="tab"
                        aria-selected={idx === lightboxIdx}
                        className={`saf-gal-thumb-btn ${idx === lightboxIdx ? 'active' : ''}`}
                        onClick={() => {
                          setIsZoomed(false);
                          setLightboxIdx(idx);
                        }}
                        title={g.label}
                      >
                        <img src={g.src} alt={`${lightboxItem.name} ${g.label}`} />
                      </button>
                    ))}
                  </div>
                )}

                <p>Brand: <strong>{lightboxItem.brand}</strong> • Bulk &amp; Private Label Available</p>
                <Link
                  to="/contact"
                  className="saf-btn saf-btn-gold"
                  onClick={() => {
                    setLightboxItem(null);
                    setIsZoomed(false);
                  }}
                >
                  Request Bulk Quote →
                </Link>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
