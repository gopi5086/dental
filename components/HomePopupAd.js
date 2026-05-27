import { useState, useEffect } from 'react';

export default function HomePopupAd({ onBookClick }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show popup after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="popup-ad-overlay" onClick={() => setIsVisible(false)}>
      <div className="popup-ad-content" onClick={e => e.stopPropagation()}>
        <button className="popup-ad-close" onClick={() => setIsVisible(false)}>&times;</button>
        
        <div className="popup-ad-inner">
          <div className="popup-ad-badge">Limited Time Offer</div>
          
          <h2>Special Offer for You! 🎉</h2>
          
          <p className="popup-ad-subtitle">
            Get <span className="highlight-text">FREE Dental Check-up</span> + <span className="highlight-text">Consultation</span>
          </p>

          <div className="popup-ad-features">
            <div className="ad-feature">
              <i className="fas fa-check"></i>
              <span>Free Professional Consultation</span>
            </div>
            <div className="ad-feature">
              <i className="fas fa-check"></i>
              <span>Digital Smile Analysis</span>
            </div>
            <div className="ad-feature">
              <i className="fas fa-check"></i>
              <span>Personalized Treatment Plan</span>
            </div>
            <div className="ad-feature">
              <i className="fas fa-check"></i>
              <span>Get 20% Off on First Treatment</span>
            </div>
          </div>

          <div className="popup-ad-offer">
            <p>Valid for First-Time Patients Only</p>
          </div>

          <button 
            onClick={() => {
              onBookClick();
              setIsVisible(false);
            }}
            className="btn btn-primary btn-lg popup-ad-btn"
          >
            <i className="fas fa-calendar-check"></i> Book Your Free Appointment
          </button>

          <p className="popup-ad-footer">
            <i className="fas fa-phone-alt"></i> Or Call Us: <a href="tel:+918838859617" style={{ color: 'var(--primary)', fontWeight: '600' }}>+91 88388 59617</a>
          </p>
        </div>
      </div>
    </div>
  );
}
