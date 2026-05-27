export default function Services() {
  return (
    <>
      <section className="services" id="services">
        <div className="container">
          <div className="section-header animate visible">
            <span className="section-label"><i className="fas fa-teeth"></i> Our Services</span>
            <h2 className="section-title">Comprehensive <span className="text-gradient">Dental Solutions</span></h2>
            <p className="section-subtitle">From routine check-ups to advanced cosmetic procedures, we offer a full spectrum of dental services under one roof.</p>
          </div>

          <div className="services-grid">
            <div className="service-card animate visible">
              <div className="service-icon"><i className="fas fa-face-smile-beam"></i></div>
              <h3>Teeth Whitening</h3>
              <p>Professional whitening treatments to brighten your smile safely and effectively with long-lasting results.</p>
            </div>
            <div className="service-card animate visible delay-1">
              <div className="service-icon"><i className="fas fa-x-ray"></i></div>
              <h3>Root Canal Treatment</h3>
              <p>Painless root canal therapy using advanced techniques to save your natural tooth and eliminate infection.</p>
            </div>
            <div className="service-card animate visible delay-2">
              <div className="service-icon"><i className="fas fa-tooth"></i></div>
              <h3>Dental Implants</h3>
              <p>Permanent tooth replacement solutions that look, feel, and function like natural teeth.</p>
            </div>
            <div className="service-card animate visible delay-3">
              <div className="service-icon"><i className="fas fa-wand-magic-sparkles"></i></div>
              <h3>Cosmetic Dentistry</h3>
              <p>Transform your smile with veneers, bonding, and aesthetic treatments tailored to your facial features.</p>
            </div>
            {/* More services can go here */}
            <div className="service-card animate visible">
              <div className="service-icon"><i className="fas fa-teeth"></i></div>
              <h3>Tooth Extraction</h3>
              <p>Safe and gentle extraction procedures with minimal discomfort and faster healing protocols.</p>
            </div>
            <div className="service-card animate visible delay-1">
              <div className="service-icon"><i className="fas fa-hand-sparkles"></i></div>
              <h3>Teeth Cleaning</h3>
              <p>Deep cleaning and scaling to remove plaque, tartar, and stains for healthier gums and fresher breath.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="offers-section" id="offers">
        <div className="container">
          <div className="section-header animate visible" style={{ position: 'relative', zIndex: 1 }}>
            <span className="section-label"><i className="fas fa-fire"></i> Exclusive Offers</span>
            <h2 className="section-title">Limited-Time <span style={{ color: '#38bdf8' }}>Special Deals</span></h2>
            <p className="section-subtitle">Grab these incredible offers before they expire. Quality dental care at unbeatable prices.</p>
          </div>

          <div className="offers-grid">
            <div className="offer-card animate visible">
              <div className="offer-badge">🔥 Hot Deal</div>
              <div className="offer-icon"><i className="fas fa-teeth-open"></i></div>
              <div className="offer-title">Teeth Whitening</div>
              <div className="offer-desc">Professional in-clinic laser whitening. Get up to 8 shades whiter in just one session!</div>
              <div className="offer-price">
                <span className="new-price">₹2,999</span>
                <span className="old-price">₹4,500</span>
                <span className="discount-tag">33% OFF</span>
              </div>
              <a href="#appointment" className="offer-cta"><i className="fas fa-calendar-check"></i> Book This Offer</a>
              <div className="offer-timer"><i className="fas fa-clock"></i> Offer valid this month only</div>
            </div>
            
            <div className="offer-card animate visible delay-1">
              <div className="offer-badge">⭐ Best Value</div>
              <div className="offer-icon"><i className="fas fa-smile-beam"></i></div>
              <div className="offer-title">Complete Smile Package</div>
              <div className="offer-desc">Consultation + Cleaning + X-Ray + Whitening — your complete smile makeover in one visit.</div>
              <div className="offer-price">
                <span className="new-price">₹4,999</span>
                <span className="old-price">₹8,000</span>
                <span className="discount-tag">38% OFF</span>
              </div>
              <a href="#appointment" className="offer-cta"><i className="fas fa-calendar-check"></i> Book This Offer</a>
              <div className="offer-timer"><i className="fas fa-clock"></i> Only 5 slots remaining</div>
            </div>
          </div>

          <div className="offers-guarantee">
            <div className="guarantee-item"><i className="fas fa-shield-alt"></i> 100% Safe & Sterile</div>
            <div className="guarantee-item"><i className="fas fa-certificate"></i> Certified Specialists</div>
            <div className="guarantee-item"><i className="fas fa-hand-holding-heart"></i> Painless Treatment</div>
            <div className="guarantee-item"><i className="fas fa-undo"></i> Satisfaction Guaranteed</div>
          </div>
        </div>
      </section>
    </>
  );
}
