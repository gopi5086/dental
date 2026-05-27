export default function WhyUs() {
  return (
    <section className="why-us">
      <div className="container">
        <div className="section-header animate visible">
          <span className="section-label"><i className="fas fa-award"></i> Our Promise</span>
          <h2 className="section-title">Why Patients <span className="text-gradient">Trust Us</span></h2>
          <p className="section-subtitle">Real results, real care, and real satisfaction — that's the Dr.Ragesh guarantee.</p>
        </div>

        <div className="why-grid">
          <div className="why-card animate visible">
            <div className="why-number">01</div>
            <div className="why-content">
              <h3>5 Star Patient Satisfaction</h3>
              <p>Consistently rated 5.0 by our patients for exceptional service, gentle treatment, and outstanding results.</p>
            </div>
          </div>
          <div className="why-card animate visible delay-1">
            <div className="why-number">02</div>
            <div className="why-content">
              <h3>Gentle & Caring Treatment</h3>
              <p>We understand dental anxiety. Our team takes extra time to ensure you feel comfortable and heard.</p>
            </div>
          </div>
          <div className="why-card animate visible delay-2">
            <div className="why-number">03</div>
            <div className="why-content">
              <h3>Modern Dental Technology</h3>
              <p>Digital X-rays, intraoral cameras, and CAD/CAM systems for precise, efficient treatments.</p>
            </div>
          </div>
          <div className="why-card animate visible">
            <div className="why-number">04</div>
            <div className="why-content">
              <h3>Quick Appointment Booking</h3>
              <p>Easy online and phone booking with minimal wait times. We respect your schedule.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
