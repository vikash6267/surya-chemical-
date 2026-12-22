import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import CountUp from './CountUp';

const CALLOUT_METRICS = [
  { end: 85, suffix: '+', pad: 0, label: 'Formulations' },
  { end: 14, suffix: '', pad: 0, label: 'Categories' },
  { end: 7, suffix: '', pad: 2, label: 'Brands' },
  { end: 1986, suffix: '', pad: 0, label: 'Est. Heritage' },
];

export default function UnileverCallout() {
  const { settings, addInquiry } = useStore();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    interest: 'Bulk / Institutional Supply',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const waNumber = settings.phone2.replace(/[^0-9]/g, '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    addInquiry({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: '',
      interest: form.interest,
      message: form.message.trim() || 'Quick inquiry from homepage.',
    });
    setSent(true);
    setForm({ name: '', phone: '', interest: 'Bulk / Institutional Supply', message: '' });
  };

  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Hello Surya Labs, I am ${form.name || 'a business buyer'} interested in ${form.interest}. ${form.message}`
  )}`;

  return (
    <section className="section-pad unilever-callout-section" id="inquiry">
      <div className="container">
        <div className="home-inquiry-shell">
          {/* Left: Dark-Teal Corporate Partnership & Metrics */}
          <div className="home-inquiry-info">
            <span className="unilever-callout-kicker">Business &amp; Bulk Inquiry</span>
            <h2 className="display-heading" style={{ color: '#ffffff' }}>
              Partner with <span className="serif" style={{ color: '#5eead4', WebkitTextFillColor: '#5eead4' }}>Surya Labs</span>.
            </h2>
            <p className="home-inquiry-lead">
              Bulk 5L–50L institutional supply, regional distributorship &amp; custom private-label
              R&amp;D from Govindpura, Bhopal.
            </p>

            <div className="home-inquiry-metrics">
              {CALLOUT_METRICS.map((m) => (
                <div className="home-inquiry-metric" key={m.label}>
                  <strong>
                    <CountUp end={m.end} suffix={m.suffix} pad={m.pad} />
                  </strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="saf-contact-highlight-box">
              <div className="saf-contact-row">
                <span className="saf-contact-label">Plant Address</span>
                <strong>{settings.address}</strong>
              </div>
              <div className="saf-contact-chips">
                <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`} className="saf-contact-chip">
                  <span>Call:</span> {settings.phone1}
                </a>
                <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`} className="saf-contact-chip">
                  <span>WhatsApp / Call:</span> {settings.phone2}
                </a>
                <a href={`mailto:${settings.email}`} className="saf-contact-chip saf-chip-gold">
                  <span>Email:</span> {settings.email}
                </a>
              </div>
            </div>

            <div style={{ marginTop: '22px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/solutions#catalogue" className="hero-ghost-dark-btn">
                Explore 85+ Products →
              </Link>
            </div>
          </div>

          {/* Right: Crisp White Quick Inquiry Form */}
          <div className="home-inquiry-form-card">
            <div className="galaxy-section-head" style={{ marginBottom: '16px' }}>
              <span className="galaxy-slash" aria-hidden="true" style={{ fontSize: '2rem' }}>/</span>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)' }}>Send a Quick Inquiry</h3>
            </div>

            <form onSubmit={handleSubmit} className="home-inquiry-form">
              <div className="home-inquiry-row">
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="homeInqName">Full Name *</label>
                  <input
                    id="homeInqName"
                    type="text"
                    required
                    placeholder="Your name or company"
                    value={form.name}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, name: e.target.value }));
                      setSent(false);
                    }}
                  />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="homeInqPhone">Phone / WhatsApp *</label>
                  <input
                    id="homeInqPhone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, phone: e.target.value }));
                      setSent(false);
                    }}
                  />
                </div>
              </div>

              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="homeInqInterest">Inquiry Type</label>
                <select
                  id="homeInqInterest"
                  value={form.interest}
                  onChange={(e) => setForm((f) => ({ ...f, interest: e.target.value }))}
                >
                  <option>Bulk / Institutional Supply</option>
                  <option>Distributorship &amp; Dealership</option>
                  <option>Private Label / Custom R&amp;D</option>
                  <option>Product Catalogue &amp; Pricing</option>
                </select>
              </div>

              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="homeInqMsg">Requirement / Products</label>
                <textarea
                  id="homeInqMsg"
                  rows={3}
                  placeholder="Mention product names, pack sizes (5L/50L), or city..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>

              {sent && (
                <p className="home-inquiry-success">
                  ✓ Inquiry saved! Our Bhopal team will contact you shortly.
                </p>
              )}

              <div className="home-inquiry-actions">
                <button type="submit" className="pill-btn pill-btn-primary">
                  Submit Inquiry →
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn-outline"
                >
                  Send via WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
