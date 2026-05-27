import Link from 'next/link';

export default function Hero({ onBookClick }) {
  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="stars"><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i></span>
            <span className="rating-text">5.0 Rating</span>
            <span style={{ color: 'var(--gray-500)' }}>|</span>
            <span>18+ Reviews</span>
          </div>

          <h1 className="hero-title">
            Advanced <span className="highlight">Multispeciality Dental Care</span> in Chennai
          </h1>

          <p className="hero-subtitle">
            Comfortable, Affordable & Advanced Dental Treatments for Your Perfect Smile. Experience world-class dental care with a gentle, patient-first approach.
          </p>

          <div className="hero-ctas">
            <button onClick={onBookClick} className="btn btn-primary btn-lg" style={{ border: 'none', cursor: 'pointer' }}>
              <i className="fas fa-calendar-check"></i> Book Appointment
            </button>
            <a href="tel:+918838859617" className="btn btn-secondary btn-lg">
              <i className="fas fa-phone-alt"></i> Call Now
            </a>
          </div>

          <div className="hero-features">
            <div className="hero-feature">
              <i className="fas fa-certificate"></i>
              <span>Experienced Doctors</span>
            </div>
            <div className="hero-feature">
              <i className="fas fa-shield-alt"></i>
              <span>Safe & Sterile</span>
            </div>
            <div className="hero-feature">
              <i className="fas fa-bolt"></i>
              <span>Emergency Care</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-main">
            <img src="/470231021_122130185234477117_6617893238617719604_n.jpg" alt="Dr.Ragesh Dental Clinic - Your Smile, Our Priority" />
          </div>
          <div className="hero-float-card card-1">
            <div className="float-icon">
              <i className="fas fa-user-md"></i>
            </div>
            <div className="float-text">
              <strong>10+</strong>
              Years Experience
            </div>
          </div>
          <div className="hero-float-card card-2">
            <div className="float-icon">
              <i className="fas fa-smile"></i>
            </div>
            <div className="float-text">
              <strong>5000+</strong>
              Happy Patients
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
