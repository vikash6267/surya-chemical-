import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const INQUIRY_TOPICS = ['Bulk & Institutional', 'Distributorship', 'OEM / Private Label'];

export default function UnileverCallout() {
  const { settings, addInquiry } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Bulk & Institutional',
    message: '',
    includeCatalog: true,
  });
  const [sent, setSent] = useState(false);

  const waNumber = settings.phone2.replace(/[^0-9]/g, '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    addInquiry({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      interest: form.topic,
      message: `${form.message.trim() || 'Inquiry from homepage.'}${form.includeCatalog ? ' [Requested Product Catalog & Sample Kit]' : ''}`,
    });
    setSent(true);
    setForm({
      name: '',
      email: '',
      phone: '',
      topic: 'Bulk & Institutional',
      message: '',
      includeCatalog: true,
    });
  };

  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Hello Surya Labs, I am ${form.name || 'a business buyer'} interested in ${form.topic}. ${form.message}`
  )}`;

  return (
    <section className="exec-inq-section" id="inquiry">
      <img src="/assets/hero-lab.jpg" alt="" className="exec-inq-bg" aria-hidden="true" />
      <div className="exec-inq-scrim" aria-hidden="true" />

      <div className="container exec-inq-container">
        <div className="exec-inq-grid">
          {/* Left: Dark Lab Frosted-Glass Contact Suite */}
          <motion.div
            className="exec-inq-left"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="exec-kicker-pill">• DIRECT FACTORY DESK • BHOPAL PLANT</span>
            <h2 className="exec-inq-title">START A PARTNERSHIP</h2>
            <p className="exec-inq-sub">
              Direct B2B manufacturing hub for bulk supply, regional distributorship, and custom
              private-label formulations.
            </p>

            <div className="exec-trust-chips">
              <span>✓ Batch-Verified Quality</span>
              <span>✓ Direct Factory Supply</span>
              <span>✓ Pan-India Dispatch</span>
            </div>

            <div className="exec-glass-cards">
              <div className="exec-glass-card">
                <div className="exec-glass-icon" aria-hidden="true">⌖</div>
                <div>
                  <small>FACTORY ADDRESS</small>
                  <p>{settings.address}</p>
                </div>
              </div>

              <div className="exec-glass-card">
                <div className="exec-glass-icon" aria-hidden="true">☎</div>
                <div>
                  <small>DIRECT PLANT DESK</small>
                  <p className="exec-phone-line">
                    <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`}>{settings.phone1}</a>
                    <span>•</span>
                    <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`}>{settings.phone2}</a>
                  </p>
                  <span className="exec-live-note">● Live Desk • Response within 2 hours</span>
                </div>
              </div>

              <div className="exec-glass-card">
                <div className="exec-glass-icon" aria-hidden="true">✉</div>
                <div>
                  <small>OFFICIAL EMAIL</small>
                  <p>
                    <a href={`mailto:${settings.email}`}>{settings.email}</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="exec-left-actions">
              <a href={waHref} target="_blank" rel="noreferrer" className="exec-wa-pill">
                Instant WhatsApp Desk →
              </a>
              <Link to="/solutions#catalogue" className="exec-ghost-pill">
                Request Factory Catalog &amp; Samples
              </Link>
            </div>
          </motion.div>

          {/* Right: Elevated Crisp White Inquiry Card */}
          <motion.div
            className="exec-inq-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="exec-card-head">
              <h3>SEND AN INQUIRY</h3>
              <p>Direct response from our Bhopal technical team within 24 hours.</p>
            </div>

            {sent ? (
              <div className="inquiry-success">
                <strong>Thank you!</strong> Your inquiry has been received by our Bhopal team.
                We will get back to you shortly.
                <button
                  type="button"
                  className="exec-submit-btn"
                  style={{ marginTop: '16px' }}
                  onClick={() => setSent(false)}
                >
                  SEND ANOTHER INQUIRY
                </button>
              </div>
            ) : (
              <form className="exec-form" onSubmit={handleSubmit}>
                <div className="exec-topic-pills" role="group" aria-label="Inquiry topic">
                  {INQUIRY_TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`exec-topic-pill${form.topic === t ? ' active' : ''}`}
                      onClick={() => setForm({ ...form, topic: t })}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="exec-form-row-2">
                  <div className="exec-field">
                    <label htmlFor="exec-name">Full Name / Organization</label>
                    <input
                      id="exec-name"
                      type="text"
                      required
                      placeholder="Your name or company"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="exec-field">
                    <label htmlFor="exec-phone">Phone / WhatsApp</label>
                    <div className="exec-phone-input">
                      <span className="exec-prefix">+91</span>
                      <input
                        id="exec-phone"
                        type="tel"
                        required
                        placeholder="Enter contact number"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="exec-field">
                  <label htmlFor="exec-email">Business Email</label>
                  <input
                    id="exec-email"
                    type="email"
                    placeholder="e.g., procurement@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="exec-field">
                  <label htmlFor="exec-msg">Requirement Details</label>
                  <textarea
                    id="exec-msg"
                    rows={3}
                    placeholder="Mention specific product names, volume, MOQ, or custom specifications..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <label className="exec-checkbox-row">
                  <input
                    type="checkbox"
                    checked={form.includeCatalog}
                    onChange={(e) => setForm({ ...form, includeCatalog: e.target.checked })}
                  />
                  <span>Include Product Catalog &amp; Free Sample Kit</span>
                </label>

                <button type="submit" className="exec-submit-btn">
                  SUBMIT INQUIRY &amp; REQUEST SAMPLES →
                </button>

                <p className="exec-trust-foot">
                  NDA Guaranteed • Direct Factory Pricing • Fast Dispatch Desk
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
