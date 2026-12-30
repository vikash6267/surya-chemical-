import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BRANDS } from '../data/products';
import { useStore } from '../context/StoreContext';

const CATEGORY_GALLERY_PHOTOS = {
  '01': '/assets/gal-cat-01.jpg',
  '02': '/assets/gal-cat-02.jpg?v=2',
  '03': '/assets/gal-cat-03.jpg?v=2',
  '04': '/assets/real-products/2W4A2415.JPG',
  '05': '/assets/gal-cat-05.jpg',
  '06': '/assets/gal-cat-06.jpg',
  '07': '/assets/gal-cat-07.jpg',
  '08': '/assets/gal-cat-08.jpg',
  '09': '/assets/gal-cat-09.jpg',
  '10': '/assets/gal-cat-10.jpg',
  '11': '/assets/gal-cat-11.jpg',
  '12': '/assets/real-products/2W4A2621.JPG',
  '13': '/assets/real-products/2W4A2380.JPG',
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
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [spotlightIdx, setSpotlightIdx] = useState(0);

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

  const spotlightPhotos = useMemo(() => {
    if (!activeCategory) return [];
    const list = [
      activeCategory.image || CATEGORY_GALLERY_PHOTOS[activeCategory.id],
      ...(activeCategory.items || []).map((i) => i.image),
    ].filter(Boolean);
    return [...new Set(list)];
  }, [activeCategory]);

  useEffect(() => {
    setSpotlightIdx(0);
    if (spotlightPhotos.length <= 1) return undefined;
    const timer = setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % spotlightPhotos.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [activeCategory?.id, spotlightPhotos.length]);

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
          const gallery =
            Array.isArray(item.images) && item.images.length > 0
              ? item.images
              : item.image
                ? [
                    { src: item.image, label: 'Front View' },
                    ...(item.backImage ? [{ src: item.backImage, label: 'Back Label' }] : []),
                  ]
                : [];
          list.push({
            ...item,
            key: `${cat.id}-${item.sno || idx}`,
            catId: cat.id,
            catTitle: cat.title,
            photo: item.image || '',
            backPhoto: item.backImage || '',
            gallery,
            caption: item.caption || '',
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
        {/* Top Editorial Heading + Unified Search & Brand Toolbar */}
        <div className="saf-cat-top-bar">
          <div>
            <span className="saf-eyebrow">• SURYA LABS PORTFOLIO</span>
            <h1 className="saf-cat-page-title">
              Formulation <span>Product Directory</span>
            </h1>
          </div>

          <div className="saf-cat-toolbar saf-cat-toolbar-unified">
            <div className="saf-cat-search-wrap">
              <input
                type="search"
                className="saf-cat-input"
                placeholder="Search products by name, brand, or code..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
              />
            </div>
            <select
              className="saf-cat-select"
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
                Reset ✕
              </button>
            )}
          </div>
        </div>

        {/* Executive Split Layout: Sticky Category Sidebar + Spotlight & Product Grid */}
        <div className="saf-cat-split">
          <aside className="saf-cat-sidebar" aria-label="Product Categories">
            <div className="saf-cat-sidebar-head">
              <span>CATEGORIES</span>
              <small>{CATEGORIES.length} Divisions</small>
            </div>
            <div className="saf-cat-sidebar-list" role="tablist">
              {CATEGORIES.map((cat) => {
                const isActive = !isSearchingOrBranded && activeCategory?.id === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedBrand('All');
                      setQuery('');
                      setActiveCatId(cat.id);
                    }}
                    className={`saf-cat-side-item ${isActive ? 'active' : ''}`}
                  >
                    <span className="saf-cat-side-num">{cat.id}</span>
                    <span className="saf-cat-side-name">{cat.title}</span>
                    <span className="saf-cat-side-count">{cat.items?.length || 0}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="saf-cat-main">
            {/* Active Category Spotlight Banner */}
            {!isSearchingOrBranded && activeCategory && (
              <div className="saf-cat-spotlight">
                <div className="saf-cat-spotlight-img">
                  {activeCategory.image || spotlightPhotos[0] ? (
                    <img
                      src={activeCategory.image || spotlightPhotos[0]}
                      alt={activeCategory.title}
                    />
                  ) : (
                    <div className="saf-gal-prod-placeholder">
                      <span>{activeCategory.title}</span>
                      <small>Original Photo Shoot Pending</small>
                    </div>
                  )}
                </div>
                <div className="saf-cat-spotlight-info">
                  <span className="saf-gal-prod-eyebrow">CATEGORY {activeCategory.id}</span>
                  <h2>{activeCategory.title}</h2>
                  <p>
                    Batch-verified formulations available in retail packs, institutional cans, and bulk OEM supply.
                  </p>
                  <div className="saf-cat-spotlight-meta">
                    <span className="saf-gal-prod-badge">{visibleProducts.length} Formulations</span>
                    <Link to="/contact" className="saf-gal-inq-link">
                      Request Category Quote →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Search / Brand Results Header */}
            {isSearchingOrBranded && (
              <div className="saf-gal-prod-header" style={{ borderTop: 'none', paddingTop: 0 }}>
                <div>
                  <span className="saf-gal-prod-eyebrow">CATALOG SEARCH</span>
                  <h2 className="saf-gal-prod-heading">
                    Matching Formulations
                    <span className="saf-gal-prod-badge">{visibleProducts.length} Items</span>
                  </h2>
                </div>
              </div>
            )}

            {/* Product Cards Grid */}
            {visibleProducts.length === 0 ? (
              <p className="saf-gal-sub" style={{ padding: '24px 0' }}>
                No products matched your current search or brand filter.
              </p>
            ) : (
              <div className="saf-cat-prod-grid">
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
            )}
          </div>
        </div>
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
                  #{lightboxItem.sno} · {lightboxItem.catTitle}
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

                <p>
                  Brand: <strong>{lightboxItem.brand}</strong> • Bulk &amp; Private Label Available
                </p>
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
