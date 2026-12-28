import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    id: 't1',
    sector: 'HOSPITALITY & HOTELS',
    quote:
      'Surya Labs’ S1–S9 institutional concentrates have cut our per-room housekeeping chemical cost while keeping marble floors and glass surfaces spotless across all our properties.',
    initials: 'RK',
    name: 'Rajesh Kulkarni',
    role: 'Procurement Head',
    org: 'Central India Hospitality Group',
  },
  {
    id: 't2',
    sector: 'HEALTHCARE & HOSPITALS',
    quote:
      'Consistent batch quality, timely 5L and 50L bulk dispatches from Govindpura, and reliable disinfectant strength make Surya Hygiene our trusted partner for hospital sanitation.',
    initials: 'AD',
    name: 'Dr. Ananya Deshmukh',
    role: 'Facility & Infection Control Lead',
    org: 'MedCare Multi-Specialty Hospital, Bhopal',
  },
  {
    id: 't3',
    sector: 'REGIONAL DISTRIBUTION',
    quote:
      'Partnering with Surya Group (Since 1986) gave our distribution network fast-moving home care SKUs with strong dealer margins and zero supply delays.',
    initials: 'VS',
    name: 'Vikram Singhania',
    role: 'Managing Partner',
    org: 'Singhania Hygiene Distributors, Indore',
  },
  {
    id: 't4',
    sector: 'WATER TREATMENT & POOLS',
    quote:
      'H2O Chlore TCCA and sodium hypochlorite batches consistently meet our water clarity and chlorination benchmarks with dependable technical support.',
    initials: 'PM',
    name: 'Pradeep Mishra',
    role: 'Chief Maintenance Engineer',
    org: 'AquaClub & Sports Complex, MP',
  },
];

export default function PartnerTestimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[idx];

  return (
    <section className="saf-testi-section" id="testimonials">
      <div className="container">
        <div className="saf-testi-head">
          <span className="saf-testi-pill">❝ CLIENT SUCCESS STORIES</span>
          <h2 className="saf-testi-title">
            What Our <span>Partners Say</span>
          </h2>
          <p className="saf-testi-sub">
            Trusted by distributors, hospitality groups, healthcare facilities, and institutional buyers across India.
          </p>
        </div>

        <div className="saf-testi-card-wrap">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              className="saf-testi-card saf-testi-card-rich"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="saf-testi-watermark" aria-hidden="true">❝</span>
              <div className="saf-testi-top">
                <span className="saf-testi-sector">{current.sector}</span>
                <div className="saf-testi-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
              </div>

              <blockquote className="saf-testi-quote">“{current.quote}”</blockquote>

              <div className="saf-testi-foot">
                <div className="saf-testi-author">
                  <div className="saf-testi-avatar">{current.initials}</div>
                  <div>
                    <strong>{current.name}</strong>
                    <span>{current.role}</span>
                    <small>{current.org}</small>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="saf-testi-nav-bar">
            <button
              type="button"
              className="saf-testi-prev-btn"
              aria-label="Previous testimonial"
              onClick={() => setIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            >
              ‹ Previous
            </button>

            <div className="saf-testi-dots" role="tablist" aria-label="Select testimonial">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`saf-testi-dot${i === idx ? ' active' : ''}`}
                  onClick={() => setIdx(i)}
                />
              ))}
            </div>

            <button
              type="button"
              className="saf-testi-next-btn"
              aria-label="Next testimonial"
              onClick={() => setIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
            >
              Next ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
