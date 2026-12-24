import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const INQUIRY_TOPICS = ['Bulk / Institutional', 'Distributorship', 'OEM / Private Label'];

export default function UnileverCallout() {
  const { settings, addInquiry } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Bulk / Institutional',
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
      email: form.email.trim(),
      interest: form.topic,
      message: form.message.trim() || 'Inquiry from homepage.',
    });
    setSent(true);
    setForm({ name: '', email: '', phone: '', topic: 'Bulk / Institutional', message: '' });
  };

  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Hello Surya Labs, I am ${form.name || 'a business buyer'} interested in ${form.topic}. ${form.message}`
  )}`;

  return (
    <section className="wish-inq-section" id="inquiry">
      <div className="container">
        <div className="wish-inq-grid">
          {/* Left: Clean Icon Rows + Chat on WhatsApp Pill */}
          <div className="wish-inq-left">
            <div className="wish-inq-item">
              <div className="wish-inq-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h3>Our Office</h3>
                <p>{settings.address}</p>
              </div>
            </div>

            <div className="wish-inq-item">
              <div className="wish-inq-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div>
                <h3>Email Us</h3>
                <p>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </p>
              </div>
            </div>

            <div className="wish-inq-item">
              <div className="wish-inq-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <h3>Call Us</h3>
                <p>
                  <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`}>{settings.phone1}</a>
                  <br />
                  <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`}>{settings.phone2}</a>
                </p>
              </div>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="wish-wa-pill-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Right: Refined Architectural Send a Message Card */}
          <motion.div
            className="wish-inq-card wish-inq-card-pro"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="wish-card-head">
              <span className="wish-card-kicker">• DIRECT FACTORY DESK</span>
              <h2>Send a Message</h2>
              <p>Direct response from our Bhopal plant team within 24 hours.</p>
            </div>

            {sent ? (
              <div className="inquiry-success">
                <strong>Thank you!</strong> Your message has been received by our Bhopal team.
                We will get back to you shortly.
                <button
                  type="button"
                  className="wish-send-btn"
                  style={{ marginTop: '16px' }}
                  onClick={() => setSent(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="wish-inq-form" onSubmit={handleSubmit}>
                <div className="wish-topic-pills" role="group" aria-label="Inquiry topic">
                  {INQUIRY_TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`wish-topic-pill${form.topic === t ? ' active' : ''}`}
                      onClick={() => setForm({ ...form, topic: t })}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="wish-form-row-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <textarea
                  rows={3}
                  placeholder="How can we help you? (Product names, 5L/50L pack size, city...)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />

                <button type="submit" className="wish-send-btn wish-send-btn-pro">
                  <span>Send Message</span>
                  <span className="wish-send-arrow" aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
