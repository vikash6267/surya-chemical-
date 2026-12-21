import Solutions from '../components/Solutions';
import BrandsStrip from '../components/BrandsStrip';
import ProductCatalogue from '../components/ProductCatalogue';
import { Link } from 'react-router-dom';

export default function SolutionsPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="kicker">Our Portfolio</span>
          <h1 className="display-heading">
            Formulations built for <span className="serif">homes</span> &amp; institutions.
          </h1>
          <p className="lead-copy">
            Explore our four core divisions spanning home hygiene, personal care, commercial bulk
            supply, and custom private-label manufacturing.
          </p>
        </div>
      </section>
      <Solutions />
      <BrandsStrip />
      <ProductCatalogue />
      <section className="section-pad">
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <span className="kicker">Custom &amp; Bulk Supply</span>
          <h2 className="display-heading">Looking for distributorship or private label?</h2>
          <p className="lead-copy" style={{ margin: '16px auto 32px' }}>
            Connect directly with our Bhopal team for product catalogues, formulation samples, and
            commercial pricing.
          </p>
          <Link to="/contact" className="pill-btn pill-btn-primary">
            Request Product Catalogue
          </Link>
        </div>
      </section>
    </>
  );
}
