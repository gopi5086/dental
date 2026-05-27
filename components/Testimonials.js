import { useState, useEffect } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      initial: 'D', name: 'Divika', type: 'Verified Patient',
      text: '"I had a great experience at Ragesh Multi-speciality Dental clinic. The Doctor was friendly, welcoming, and made me feel comfortable from the moment I walked in. The dentist was knowledgeable, gentle, and took the time to explain everything."'
    },
    {
      initial: 'H', name: 'Haraniya Pandian', type: 'Root Canal Patient',
      text: '"He is one of the best doctors in sikkarayapuram. He done my root canal treatment in a proper way. Thank you for your hospitality doctor. The clinic is well maintained and the staff is very cooperative."'
    },
    {
      initial: 'J', name: 'Jayasuriya S', type: 'Regular Patient',
      text: '"Sir had Treated Me very well like My Brotherhood. Very kind and Humble — I will surely recommend to Others. The treatment was completely painless and the doctor explained every step clearly."'
    },
    {
      initial: 'S', name: 'Santhosh S', type: 'Multi-Procedure Patient',
      text: '"Much better treatment than other multi speciality hospitals. The performance of the well trained Ragesh doctor was amazing skill. Well kind for every patients. Truly a patient-first approach."'
    },
    {
      initial: 'I', name: 'Iniyan Bovas', type: 'Teeth Cleaning',
      text: '"Went for teeth cleaning. Service was nice and affordable compared to nearby clinic. The results were amazing — my teeth have never looked cleaner. Will definitely return for regular checkups."'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header animate visible">
          <span className="section-label"><i className="fas fa-comments"></i> Testimonials</span>
          <h2 className="section-title">What Our <span className="text-gradient">Patients Say</span></h2>
          <p className="section-subtitle">Genuine reviews from real patients who trust us with their smiles.</p>
        </div>

        <div className="testimonials-slider" style={{ overflow: 'hidden' }}>
          <div 
            className="testimonials-track" 
            style={{ 
              display: 'flex', 
              transition: 'transform 0.5s ease',
              transform: `translateX(calc(-${currentIndex * 100}% - ${currentIndex * 2}rem))` 
            }}
          >
            {testimonials.map((t, idx) => (
              <div className="testimonial-card animate visible" key={idx} style={{ minWidth: '100%', flex: '0 0 100%' }}>
                <div className="testimonial-badge"><i className="fas fa-quote-right"></i></div>
                <div className="testimonial-stars">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                </div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initial}</div>
                  <div className="testimonial-info">
                    <h4>{t.name}</h4>
                    <span>{t.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-dots">
          {testimonials.map((_, idx) => (
            <div 
              key={idx} 
              className={`dot ${idx === currentIndex ? 'active' : ''}`} 
              onClick={() => setCurrentIndex(idx)}
            ></div>
          ))}
        </div>

        <div className="testimonial-nav">
          <button className="testimonial-btn" onClick={() => setCurrentIndex(c => (c > 0 ? c - 1 : testimonials.length - 1))}><i className="fas fa-arrow-left"></i></button>
          <button className="testimonial-btn" onClick={() => setCurrentIndex(c => (c + 1) % testimonials.length)}><i className="fas fa-arrow-right"></i></button>
        </div>
      </div>
    </section>
  );
}
