export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header animate visible">
          <span className="section-label" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--white)' }}><i className="fas fa-star"></i> Why Choose Us</span>
          <h2 className="section-title">The <span style={{ color: 'var(--secondary)' }}>Dr.Ragesh</span> Difference</h2>
          <p className="section-subtitle">We combine clinical excellence with genuine compassion to deliver an unmatched dental experience.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card animate visible">
            <div className="feature-icon"><i className="fas fa-user-md"></i></div>
            <h3>Experienced Doctors</h3>
            <p>Highly qualified dental specialists with extensive training in advanced procedures and patient care.</p>
          </div>
          <div className="feature-card animate visible delay-1">
            <div className="feature-icon"><i className="fas fa-microscope"></i></div>
            <h3>Modern Equipment</h3>
            <p>State-of-the-art dental technology including digital scanners, lasers, and 3D imaging systems.</p>
          </div>
          <div className="feature-card animate visible delay-2">
            <div className="feature-icon"><i className="fas fa-hand-holding-heart"></i></div>
            <h3>Painless Treatment</h3>
            <p>Advanced anesthesia techniques and sedation options for a completely comfortable experience.</p>
          </div>
          <div className="feature-card animate visible delay-3">
            <div className="feature-icon"><i className="fas fa-tag"></i></div>
            <h3>Affordable Pricing</h3>
            <p>Transparent, competitive pricing with flexible payment options and no hidden costs.</p>
          </div>
          <div className="feature-card animate visible delay-4">
            <div className="feature-icon"><i className="fas fa-pump-medical"></i></div>
            <h3>Sterilized Environment</h3>
            <p>Hospital-grade sterilization and strict infection control protocols for your safety.</p>
          </div>
          <div className="feature-card animate visible delay-5">
            <div className="feature-icon"><i className="fas fa-ambulance"></i></div>
            <h3>Emergency Support</h3>
            <p>24/7 emergency dental services with same-day appointments for urgent cases.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
