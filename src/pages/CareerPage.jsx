import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function CareerPage() {
  const { careers: OPEN_ROLES = [], addInquiry } = useStore();
  const [selectedRole, setSelectedRole] = useState(OPEN_ROLES[0]?.title || '');

  useEffect(() => {
    if (OPEN_ROLES.length > 0 && !OPEN_ROLES.some((r) => r.title === selectedRole)) {
      setSelectedRole(OPEN_ROLES[0].title);
    }
  }, [OPEN_ROLES, selectedRole]);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    experience: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    addInquiry({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      company: `Career Application — ${selectedRole}`,
      category: `Job / Career (${selectedRole})`,
      message: `Experience: ${form.experience || 'N/A'} | Note: ${form.message || 'Interested in joining Surya Labs.'}`,
    });
    setSubmitted(true);
    setForm({ name: '', phone: '', email: '', experience: '', message: '' });
  };

  return (
    <section className="saf-section saf-gallery-section" style={{ paddingTop: '108px' }}>
      <div className="saf-container">
        <div className="saf-gal-header">
          <div>
            <div className="saf-eyebrow">• JOBS &amp; CAREERS AT SURYA LABS</div>
            <h1 className="saf-gal-title">
              Build Your Career <span>With Surya Group</span>
            </h1>
            <p className="saf-gal-sub">
              Join our manufacturing, R&amp;D, and B2B distribution teams at Govindpura Industrial Area, Bhopal.
            </p>
          </div>
        </div>

        <div className="saf-career-grid">
          <div className="saf-career-roles">
            {OPEN_ROLES.map((role) => (
              <article
                key={role.id}
                className={`saf-career-card${selectedRole === role.title ? ' active' : ''}`}
              >
                <div className="saf-career-meta">
                  <span>{role.dept}</span>
                  <span>{role.type}</span>
                </div>
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
                <div className="saf-career-foot">
                  <small>{role.location}</small>
                  <button
                    type="button"
                    className="saf-gal-inq-link"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    onClick={() => {
                      setSelectedRole(role.title);
                      document.getElementById('career-apply')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Apply for Role →
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div id="career-apply" className="saf-career-form-card">
            <span className="saf-gal-prod-eyebrow">QUICK APPLICATION</span>
            <h2 style={{ margin: '6px 0 14px', fontSize: '1.35rem' }}>Apply Now</h2>
            {submitted && (
              <div className="status-banner" style={{ marginBottom: '14px' }}>
                Application submitted! Our HR team will contact you shortly.
              </div>
            )}
            <form onSubmit={handleSubmit} className="saf-career-form">
              <div className="field">
                <label htmlFor="carRole">Position *</label>
                <select
                  id="carRole"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                >
                  {OPEN_ROLES.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="carName">Full Name *</label>
                <input
                  id="carName"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="carPhone">Phone / WhatsApp *</label>
                <input
                  id="carPhone"
                  type="tel"
                  required
                  placeholder="+91 98XXXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="carEmail">Email</label>
                <input
                  id="carEmail"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="carExp">Experience / Qualification</label>
                <input
                  id="carExp"
                  type="text"
                  placeholder="e.g. 2 years in QC / B.Sc Chemistry"
                  value={form.experience}
                  onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="carMsg">Brief Note</label>
                <textarea
                  id="carMsg"
                  rows="3"
                  placeholder="Tell us briefly about your background..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>
              <button type="submit" className="saf-btn saf-btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                Submit Application →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
