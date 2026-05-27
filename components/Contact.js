import { useState } from 'react';

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    { q: 'Is the root canal treatment painful?', a: 'Not at all. With modern anesthesia and advanced techniques, root canal treatment at our clinic is completely painless.' },
    { q: 'How often should I visit the dentist?', a: 'We recommend visiting every 6 months for a routine check-up and professional cleaning.' },
    { q: 'Do you offer emergency dental services?', a: 'Yes, we provide same-day emergency appointments for severe toothaches, broken teeth, and other urgent dental issues. Call us immediately at +91 88388 59617.' },
    { q: 'Are dental implants safe?', a: 'Absolutely. Dental implants have a success rate of over 95% and are the gold standard for tooth replacement.' },
    { q: 'What payment options do you accept?', a: 'We accept cash, all major credit/debit cards, UPI, and digital wallets. We also offer flexible installment options.' },
    { q: 'How long does teeth whitening last?', a: 'Professional teeth whitening results typically last 1-3 years depending on your diet and oral habits.' },
  ];

  return (
    <>
      <section className="faq" id="faq">
        <div className="container">
          <div className="section-header animate visible">
            <span className="section-label"><i className="fas fa-question-circle"></i> FAQ</span>
            <h2 className="section-title">Frequently Asked <span className="text-gradient">Questions</span></h2>
            <p className="section-subtitle">Find answers to common questions about our dental services and procedures.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className={`faq-item animate visible ${activeFaq === index ? 'active' : ''}`} key={index}>
                <button className="faq-question" onClick={() => toggleFaq(index)}>
                  <span>{faq.q}</span>
                  <i className="fas fa-chevron-down"></i>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info animate visible">
              <div className="section-header" style={{ textAlign: 'left', margin: '0 0 1.5rem' }}>
                <span className="section-label"><i className="fas fa-map-marker-alt"></i> Contact Us</span>
              </div>

              <h2>Visit Our <span className="text-gradient">Clinic</span> Today</h2>
              <p>We are conveniently located in Sikkarayapuram, Chennai. Drop by for a consultation or reach out to us through any of the channels below.</p>

              <div className="contact-cards">
                <div className="contact-card">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <h4>Address</h4>
                    <p>1/344A, Kozhumanivakkam, Chikkarayapuram, Sikkarayapuram, Tamil Nadu 600069</p>
                  </div>
                </div>

                <div className="contact-card">
                  <i className="fas fa-phone-alt"></i>
                  <div>
                    <h4>Phone</h4>
                    <a href="tel:+918838859617">+91 88388 59617</a>
                  </div>
                </div>

                <div className="contact-card">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <h4>Email</h4>
                    <a href="mailto:contact@drrageshdental.com">contact@drrageshdental.com</a>
                  </div>
                </div>

                <div className="contact-card">
                  <i className="fas fa-clock"></i>
                  <div>
                    <h4>Working Hours</h4>
                    <p>Mon - Sun: 9:00 AM - 10:00 PM<br/>Open All 7 Days</p>
                  </div>
                </div>
              </div>

              <div className="contact-social">
                <a href="https://facebook.com/drrageshdental" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="https://instagram.com/drrageshdental" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="https://wa.me/918838859617" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
                <a href="https://youtube.com/drrageshdental" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              </div>
            </div>

            <div className="contact-map animate visible delay-2">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.9696886!2d80.1000!3d13.0500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAzJzAwLjAiTiA4MMKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Dr.Ragesh Multispeciality Dental Care Location">
              </iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
