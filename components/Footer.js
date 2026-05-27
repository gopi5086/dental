export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo" style={{ marginBottom: '1.5rem' }}>
              <div className="logo-icon">
                <img src="/489691794_2686272451568345_8891277152710302691_n.jpg" alt="Creating Smiles Logo" style={{ width: '45px', height: '45px', objectFit: 'contain', borderRadius: '8px' }} />
              </div>
              <div className="logo-text" style={{ color: 'white' }}>
                Dr.Ragesh
                <span>Multispeciality Dental Care</span>
              </div>
            </div>
            <p>Advanced, affordable, and compassionate dental care in the heart of Chennai. Your smile is our passion.</p>
            <div className="footer-rating">
              <span className="stars"><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i></span>
              <span>5.0 / 5.0</span>
              <span style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>18+ Reviews</span>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Root Canal</a></li>
              <li><a href="#services">Dental Implants</a></li>
              <li><a href="#services">Teeth Whitening</a></li>
              <li><a href="#services">Cosmetic Dentistry</a></li>
              <li><a href="#services">Emergency Care</a></li>
              <li><a href="#services">Pediatric Dentistry</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-contact">
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <span>1/344A, Kozhumanivakkam, Chikkarayapuram, Chennai, TN 600069</span>
              </li>
              <li>
                <i className="fas fa-phone-alt"></i>
                <a href="tel:+918838859617">+91 88388 59617</a>
              </li>
              <li>
                <i className="fas fa-envelope"></i>
                <a href="mailto:contact@drrageshdental.com">contact@drrageshdental.com</a>
              </li>
              <li>
                <i className="fas fa-clock"></i>
                <span>Mon - Sun: 9AM - 10PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© Dr.Ragesh Multispeciality Dental Care. All rights reserved.</p>
          <p>Designed by <a href="https://gopinath-web-works.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: '600' }}>Gopinath</a> ❤️</p>
        </div>
      </div>
      
      <div className="floating-buttons">
        <a href="https://wa.me/918838859617" className="floating-btn whatsapp" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <i className="fab fa-whatsapp"></i>
          <span className="tooltip">Chat on WhatsApp</span>
        </a>
        <a href="tel:+918838859617" className="floating-btn call" aria-label="Call Now">
          <i className="fas fa-phone-alt"></i>
          <span className="tooltip">Call Now</span>
        </a>
      </div>

      <div className="mobile-call">
        <a href="tel:+918838859617" className="btn btn-primary" style={{ flex: 1 }}>
          <i className="fas fa-phone-alt"></i> Call Now
        </a>
        <a href="https://wa.me/918838859617" className="btn btn-whatsapp" style={{ flex: 1 }} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-whatsapp"></i> WhatsApp
        </a>
      </div>
    </footer>
  );
}
