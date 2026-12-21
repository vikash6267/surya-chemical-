import { useState } from 'react';
import { Link } from 'react-router-dom';
import CountUp from './CountUp';

const CALLOUT_METRICS = [
  { end: 85, suffix: '+', pad: 0, label: 'Tested Formulations' },
  { end: 14, suffix: '', pad: 0, label: 'Product Categories' },
  { end: 7, suffix: '', pad: 2, label: 'Specialized Brands' },
  { end: 1986, suffix: '', pad: 0, label: 'Surya Group Heritage' },
];

export default function UnileverCallout() {
  const [contactInput, setContactInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubmitted(true);
    setContactInput('');
  };

  return (
    <section className="unilever-callout-band">
      <div className="container">
        <div className="unilever-callout-grid reveal">
          <div className="unilever-callout-copy">
            <span className="unilever-callout-kicker">Work &amp; Partner With Us</span>
            <h2 className="display-heading" style={{ color: '#ffffff' }}>
              Scale with <span className="serif" style={{ color: '#5eead4' }}>confidence</span> from Bhopal.
            </h2>
            <p>
              Bulk 5L–50L institutional supply, regional retail distribution &amp; custom private-label
              formulations from Govindpura, Bhopal.
            </p>

            <form className="unilever-quick-subscribe" onSubmit={handleSubscribe}>
              <input
                type="text"
                value={contactInput}
                onChange={(e) => {
                  setContactInput(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Enter email or phone for product catalogue & price list..."
                aria-label="Email or phone for catalogue request"
              />
              <button type="submit" className="pill-btn pill-btn-primary">
                Request Catalogue →
              </button>
            </form>

            {submitted && (
              <p className="unilever-subscribe-confirm">
                ✓ Thank you! Our Bhopal team will reach out with the latest Surya Labs catalogue.
              </p>
            )}

            <div className="unilever-callout-actions" style={{ marginTop: '18px' }}>
              <Link to="/contact" className="hero-ghost-dark-btn">
                Full Inquiry Form →
              </Link>
              <Link to="/science" className="hero-ghost-dark-btn">
                Explore Our Science
              </Link>
            </div>
          </div>

          <div className="unilever-callout-metrics">
            {CALLOUT_METRICS.map((m) => (
              <div className="unilever-metric-card" key={m.label}>
                <strong>
                  <CountUp end={m.end} suffix={m.suffix} pad={m.pad} />
                </strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
