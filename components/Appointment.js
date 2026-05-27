import { useState } from 'react';

export default function Appointment() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formData = {
        name: e.target.name.value,
        phone: e.target.phone.value,
        email: e.target.email.value,
        treatment: e.target.treatment.value,
        date: e.target.date.value,
        message: e.target.message.value
      };

      const response = await fetch('/api/book-appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to book appointment');
      }

      setSuccess(true);
      e.target.reset();
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
      setTimeout(() => setError(''), 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="appointment" id="appointment">
      <div className="container">
        <div className="appointment-grid">
          <div className="appointment-info animate visible">
            <div className="section-header" style={{ textAlign: 'left', margin: '0 0 1.5rem' }}>
              <span className="section-label"><i className="fas fa-calendar-alt"></i> Book Now</span>
            </div>

            <h2>Book Your <span className="text-gradient">Appointment</span> Today</h2>
            <p>Ready to transform your smile? Schedule your visit now and take the first step towards optimal oral health. Our team is ready to welcome you.</p>

            <div className="appointment-benefits">
              <div className="benefit-item">
                <i className="fas fa-check-circle"></i>
                <div>
                  <h4>Instant Confirmation</h4>
                  <p>Receive immediate booking confirmation via SMS and email.</p>
                </div>
              </div>
              <div className="benefit-item">
                <i className="fas fa-clock"></i>
                <div>
                  <h4>Flexible Timing</h4>
                  <p>Choose from morning, afternoon, or evening slots.</p>
                </div>
              </div>
              <div className="benefit-item">
                <i className="fas fa-headset"></i>
                <div>
                  <h4>24/7 Support</h4>
                  <p>Our team is available round the clock for emergencies.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="appointment-form animate visible delay-2">
            <form id="bookingForm" onSubmit={handleFormSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" className="form-control" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" className="form-control" placeholder="+91 98765 43210" required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" className="form-control" placeholder="your@email.com" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="treatment">Treatment Type</label>
                  <select id="treatment" className="form-control" required>
                    <option value="">Select Treatment</option>
                    <option value="checkup">General Check-up</option>
                    <option value="whitening">Teeth Whitening</option>
                    <option value="rootcanal">Root Canal</option>
                    <option value="implant">Dental Implant</option>
                    <option value="cosmetic">Cosmetic Dentistry</option>
                    <option value="extraction">Tooth Extraction</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="date">Preferred Date</label>
                  <input type="date" id="date" className="form-control" required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message (Optional)</label>
                <textarea id="message" className="form-control" placeholder="Tell us about your dental concerns..."></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-lg form-submit" disabled={loading} style={success ? { background: '#10b981' } : error ? { background: '#ef4444' } : {}}>
                {loading ? <><i className="fas fa-spinner fa-spin"></i> Sending...</> :
                 success ? <><i className="fas fa-check"></i> Appointment Confirmed! SMS Sent!</> :
                 error ? <><i className="fas fa-exclamation-circle"></i> Error: {error}</> :
                 <><i className="fas fa-paper-plane"></i> Request Appointment</>}
              </button>
              {error && <p style={{ color: '#ef4444', marginTop: '0.5rem', fontSize: '0.875rem' }}>{error}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
