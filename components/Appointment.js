import { useState } from 'react';

// Quick Book Modal Component
function QuickBookModal({ isOpen, onClose, onSubmit }) {
  const [quickBookData, setQuickBookData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: '',
    date: '',
    time: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setQuickBookData(prev => ({ ...prev, [name]: value }));
  };

  const handleTimeSelect = (time) => {
    setQuickBookData(prev => ({ ...prev, time }));
  };

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!quickBookData.time) {
      setError('Please select a time slot');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/book-appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quickBookData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to book appointment');
      }

      setSuccess(true);
      setQuickBookData({
        name: '', phone: '', email: '', treatment: '', date: '', time: '', message: ''
      });
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <h2>Quick Appointment Booking</h2>
        <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>Select your preferred time slot and we'll confirm your appointment</p>

        {success ? (
          <div className="success-message" style={{ 
            padding: '1.5rem', 
            background: '#d1fae5', 
            color: '#065f46', 
            borderRadius: '8px', 
            textAlign: 'center',
            marginBottom: '1rem'
          }}>
            <i className="fas fa-check-circle" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}></i>
            <p style={{ margin: '0.5rem 0 0 0', fontWeight: '500' }}>Appointment Confirmed!</p>
            <p style={{ fontSize: '0.875rem', margin: '0.25rem 0' }}>SMS confirmation has been sent.</p>
          </div>
        ) : (
          <form onSubmit={handleQuickSubmit}>
            <div className="form-row">
              <div className="form-group" style={{ flex: 1 }}>
                <label>Full Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={quickBookData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                  className="form-control"
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Phone *</label>
                <input 
                  type="tel"
                  name="phone" 
                  value={quickBookData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 98765 43210"
                  required
                  className="form-control"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email</label>
              <input 
                type="email"
                name="email"
                value={quickBookData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                className="form-control"
              />
            </div>

            <div className="form-row">
              <div className="form-group" style={{ flex: 1 }}>
                <label>Treatment Type *</label>
                <select 
                  name="treatment"
                  value={quickBookData.treatment}
                  onChange={handleInputChange}
                  required
                  className="form-control"
                >
                  <option value="">Select Treatment</option>
                  <option value="checkup">General Check-up</option>
                  <option value="whitening">Teeth Whitening</option>
                  <option value="rootcanal">Root Canal</option>
                  <option value="implant">Dental Implant</option>
                  <option value="cosmetic">Cosmetic Dentistry</option>
                  <option value="extraction">Tooth Extraction</option>
                </select>
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Date *</label>
                <input 
                  type="date"
                  name="date"
                  value={quickBookData.date}
                  onChange={handleInputChange}
                  required
                  className="form-control"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Select Time Slot *</label>
              <div className="time-slots">
                {timeSlots.map(slot => (
                  <button
                    key={slot}
                    type="button"
                    className={`time-slot ${quickBookData.time === slot ? 'active' : ''}`}
                    onClick={() => handleTimeSelect(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Message (Optional)</label>
              <textarea 
                name="message"
                value={quickBookData.message}
                onChange={handleInputChange}
                placeholder="Any specific concerns..."
                className="form-control"
                rows="2"
              ></textarea>
            </div>

            {error && <p style={{ color: '#ef4444', marginBottom: '1rem' }}><i className="fas fa-exclamation-circle"></i> {error}</p>}

            <button 
              type="submit" 
              className="btn btn-primary btn-lg"
              disabled={loading}
              style={{ width: '100%' }}
            >
              {loading ? <><i className="fas fa-spinner fa-spin"></i> Booking...</> : <><i className="fas fa-calendar-check"></i> Confirm Appointment</>}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Appointment({ showQuickBook, setShowQuickBook }) {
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
    <>
      <QuickBookModal 
        isOpen={showQuickBook} 
        onClose={() => setShowQuickBook(false)}
      />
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

              <button 
                className="btn btn-primary btn-lg"
                onClick={() => setShowQuickBook(true)}
                style={{ marginTop: '1rem' }}
              >
                <i className="fas fa-bolt"></i> Quick Book (With Time Slots)
              </button>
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
    </>
  );
}
