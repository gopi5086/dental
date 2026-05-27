export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-images animate visible">
            <div className="about-img-main">
              <img src="/470181111_122130028574477117_7347472618853964551_n.jpg" alt="Dr.Ragesh Dental Clinic - Services" />
            </div>
            <div className="about-img-float">
              <img src="/470208253_122130032126477117_1778026271684424556_n.jpg" alt="Dr.Ragesh - Free Consultation & Special Offers" />
            </div>
          </div>

          <div className="about-content animate visible delay-2">
            <div className="section-header" style={{ textAlign: 'left', margin: '0 0 1.5rem' }}>
              <span className="section-label"><i className="fas fa-info-circle"></i> About Us</span>
            </div>

            <h2>Your Trusted Partner for <span className="text-gradient">Healthy Smiles</span></h2>

            <p>
              At Dr.Ragesh Multispeciality Dental Care, we believe everyone deserves access to high-quality dental treatment in a comfortable, welcoming environment. Located in the heart of Chennai, our clinic combines advanced technology with compassionate care.
            </p>

            <div className="about-features">
              <div className="about-feature">
                <i className="fas fa-user-md"></i>
                <div>
                  <h4>Experienced Care</h4>
                  <p>Skilled dentists with years of expertise</p>
                </div>
              </div>
              <div className="about-feature">
                <i className="fas fa-heart"></i>
                <div>
                  <h4>Friendly Environment</h4>
                  <p>Comfortable setting for anxiety-free visits</p>
                </div>
              </div>
            </div>

            <a href="#services" className="btn btn-secondary">Explore Our Services</a>
          </div>
        </div>
      </div>
    </section>
  );
}
