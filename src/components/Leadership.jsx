import { useStore } from '../context/StoreContext';

export default function Leadership() {
  const { settings } = useStore();
  const phone1Href = `tel:${settings.phone1.replace(/\s+/g, '')}`;
  const phone2Href = `tel:${settings.phone2.replace(/\s+/g, '')}`;
  const waNumber = settings.phone2.replace(/[^0-9]/g, '');

  return (
    <section className="section-pad" id="leadership">
      <div className="container">
        <div className="reveal" style={{ maxWidth: '680px' }}>
          <div className="galaxy-section-head" style={{ marginBottom: '8px' }}>
            <span className="galaxy-slash" aria-hidden="true">/</span>
            <h2 className="display-heading">
              Led by <span className="serif">dedicated</span> partners.
            </h2>
          </div>
          <p className="lead-copy" style={{ marginTop: '12px' }}>
            Surya Labs is led directly by its managing partners — ensuring consistent quality,
            transparent pricing, and dependable support for every distributor and business client.
          </p>
        </div>

        <div className="leadership-row">
          <article className="leader-editorial reveal">
            <div>
              <div className="leader-top">
                <div className="leader-monogram">RC</div>
                <div>
                  <span className="saf-leader-role">MANAGING PARTNER • SURYA LABS</span>
                  <h3>{settings.leader1}</h3>
                </div>
              </div>
            </div>
            <div className="leader-actions">
              <a href={phone1Href} className="pill-btn pill-btn-primary pill-btn-sm">
                Call {settings.phone1}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="pill-btn pill-btn-outline pill-btn-sm"
              >
                Email Office
              </a>
            </div>
          </article>

          <article className="leader-editorial reveal">
            <div>
              <div className="leader-top">
                <div className="leader-monogram">AC</div>
                <div>
                  <span className="saf-leader-role">MANAGING PARTNER • SURYA LABS</span>
                  <h3>{settings.leader2}</h3>
                </div>
              </div>
            </div>
            <div className="leader-actions">
              <a href={phone2Href} className="pill-btn pill-btn-primary pill-btn-sm">
                Call {settings.phone2}
              </a>
              <a
                href={`https://wa.me/${waNumber}?text=Hello%20Surya%20Labs%2C%20I%20would%20like%20to%20inquire%20about%20your%20products.`}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn-outline pill-btn-sm"
              >
                Connect on WhatsApp
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
