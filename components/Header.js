import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header({ onBookClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-left">
            <a href="tel:+918838859617"><i className="fas fa-phone-alt"></i> +91 88388 59617</a>
            <span><i className="fas fa-map-marker-alt"></i> 1/344A, Kozhumanivakkam, Chikkarayapuram, Chennai</span>
          </div>
          <div className="top-bar-right">
            <span><i className="fas fa-clock"></i> Mon - Sun: 9:00 AM - 10:00 PM</span>
            <span style={{ color: 'var(--secondary)' }}><i className="fas fa-check-circle"></i> Emergency Available</span>
          </div>
        </div>
      </div>

      <div className="promo-ticker" id="promoTicker">
        <div className="ticker-track" id="tickerTrack">
          <span className="ticker-item"><i className="fas fa-tag"></i> 🎉 FREE Dental Check-up for First-Time Patients! <span className="ticker-sep">|</span></span>
          <span className="ticker-item"><i className="fas fa-tooth"></i> Teeth Whitening Special — Save ₹1,500 This Month <span className="ticker-sep">|</span></span>
          <span className="ticker-item"><i className="fas fa-star"></i> Rated 5.0 ★ by 18+ Patients in Chennai <span className="ticker-sep">|</span></span>
          <span className="ticker-item"><i className="fas fa-ambulance"></i> Emergency Dental Care Available — Call +91 88388 59617 <span className="ticker-sep">|</span></span>
          <span className="ticker-item"><i className="fas fa-smile"></i> Advanced Painless Root Canal Treatment — Book Now! <span className="ticker-sep">|</span></span>
          <span className="ticker-item"><i className="fas fa-crown"></i> Dental Implants Starting at Affordable Prices — Limited Slots <span className="ticker-sep">|</span></span>
        </div>
      </div>

      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <Link href="/" className="logo">
            <div className="logo-icon">
              <img src="/489691794_2686272451568345_8891277152710302691_n.jpg" alt="Creating Smiles Logo" style={{ width: '45px', height: '45px', objectFit: 'contain', borderRadius: '8px' }} />
            </div>
            <div className="logo-text">
              Dr.Ragesh
              <span>Multispeciality Dental Care</span>
            </div>
          </Link>

          <nav>
            <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
              <li><Link href="#home" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
              <li><Link href="#about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</Link></li>
              <li><Link href="#services" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Services</Link></li>
              <li><Link href="#features" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Why Us</Link></li>
              <li><Link href="#testimonials" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</Link></li>
              <li><Link href="#gallery" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Gallery</Link></li>
              <li><Link href="#contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link></li>
              <li className="nav-cta"><button onClick={() => { onBookClick(); setIsMobileMenuOpen(false); }} className="btn btn-primary" style={{ border: 'none', cursor: 'pointer', width: '100%' }}>Book Appointment</button></li>
            </ul>
          </nav>

          <button onClick={onBookClick} className="btn btn-primary desktop-cta" id="desktopCta" style={{ border: 'none', cursor: 'pointer' }}>Book Now</button>

          <button 
            className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div 
        className={`overlay ${isMobileMenuOpen ? 'active' : ''}`} 
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>
    </>
  );
}
