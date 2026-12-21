import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const FEATURED_SNOS = ['009', '046', '001', '055', '058', '022', '070', '015'];

const REAL_LIFE_MAP = {
  '001': '/assets/real-laundry-wash.jpg',
  '046': '/assets/real-marble-shine.jpg',
  '009': '/assets/real-toilet-care.jpg',
  '055': '/assets/real-dishwash-kitchen.jpg',
  '058': '/assets/real-hand-wash.jpg',
  '015': '/assets/mosaic-home-luxury.jpg',
  '022': '/assets/real-deep-phenyl.jpg',
  '070': '/assets/real-pool-water.jpg',
};

export default function RadsannFeaturedProducts() {
  const { categories } = useStore();
  const [selectedCat, setSelectedCat] = useState('featured');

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
              : REAL_LIFE_MAP[item.sno] || item.image || cat.image;
            list.push({ ...item, thumb, categoryTitle: cat.title });
          }
        }
      }
      return list.slice(0, 8);
    }

    for (const cat of categories) {
      if (selectedCat === 'all' || cat.id === selectedCat) {
        for (const item of cat.items) {
          list.push({ ...item, thumb: item.image || cat.image, categoryTitle: cat.title });
        }
      }
    }
    return list;
  }, [categories, selectedCat]);

  return (
    <section className="section-pad section-stone radsann-products-section" id="featured-products">
      <div className="container">
        <div className="unilever-section-head">
          <div>
            <span className="kicker">Direct Factory Formulations • {totalProducts} Products</span>
            <h2 className="radsann-serif-h2" style={{ textAlign: 'left', margin: 0 }}>
              Hygiene formulations crafted for every surface
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <select
              className="catalogue-select"
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              aria-label="Select product category"
              style={{ minWidth: '230px' }}
            >
              <option value="featured">Featured Highlights (8)</option>
              <option value="all">All {totalProducts} Products (14 Categories)</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.id} — {cat.title} ({cat.items.length})
                </option>
              ))}
            </select>

            <Link to="/solutions#catalogue" className="unilever-text-link">
              Full Directory →
            </Link>
          </div>
        </div>

        <div className="radsann-products-grid">
          {displayed.map((prod) => (
            <article key={`${prod.categoryTitle}-${prod.sno}`} className="radsann-product-card">
              <div className="radsann-product-media">
                <img src={prod.thumb} alt={prod.name} />
                <span className="radsann-product-sno">#{prod.sno}</span>
              </div>
              <div className="radsann-product-body">
                <span className="radsann-product-brand">{prod.brand}</span>
                <h3>
                  <Link to={`/solutions?brand=${encodeURIComponent(prod.brand)}#catalogue`}>
                    {prod.name}
                  </Link>
                </h3>
                <span className="radsann-product-cat">{prod.categoryTitle}</span>
                <div className="radsann-product-actions">
                  <Link
                    to={`/solutions?brand=${encodeURIComponent(prod.brand)}#catalogue`}
                    className="radsann-link-gold"
                  >
                    View Details →
                  </Link>
                  <Link to="/contact" className="radsann-link-muted">
                    Bulk Quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
