import BrandsStrip from '../components/BrandsStrip';
import ProductCatalogue from '../components/ProductCatalogue';

export default function SolutionsPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="kicker">Product Portfolio</span>
          <h1 className="display-heading">
            85 formulations across <span className="serif">14 categories</span> &amp; 7 brands.
          </h1>
          <p className="lead-copy">
            Filter by category, brand, or product name across Home Care, Personal Care,
            Institutional Cleaning, Water Treatment, and Specialty Chemicals.
          </p>
        </div>
      </section>
      <BrandsStrip />
      <ProductCatalogue />
    </>
  );
}
