import { useState } from 'react';

// Image Popup Modal
function ImagePopup({ isOpen, onClose, image, onBookClick }) {
  if (!isOpen || !image) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content image-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <div className="image-popup-container">
          <img src={image} alt="Dr. Ragesh Dental" className="popup-image" />
          
          <div className="popup-content">
            <h2>Special Offer</h2>
            <p>Looking for affordable and advanced dental care in Chennai? Dr. Ragesh Multispeciality Dental Care offers world-class treatments with a gentle approach.</p>
            
            <div className="popup-features">
              <div className="popup-feature">
                <i className="fas fa-check-circle"></i>
                <span>Expert Treatments</span>
              </div>
              <div className="popup-feature">
                <i className="fas fa-check-circle"></i>
                <span>Affordable Prices</span>
              </div>
              <div className="popup-feature">
                <i className="fas fa-check-circle"></i>
                <span>Painless Procedures</span>
              </div>
            </div>

            <button 
              onClick={() => {
                onBookClick();
                onClose();
              }}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '1rem' }}
            >
              <i className="fas fa-calendar-check"></i> Book Appointment Now
            </button>

            <a href="tel:+918838859617" className="btn btn-secondary btn-lg" style={{ width: '100%', marginTop: '0.75rem', textDecoration: 'none', textAlign: 'center' }}>
              <i className="fas fa-phone-alt"></i> Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdsGallery({ onBookClick }) {
  const [selectedImage, setSelectedImage] = useState(null);
  
  const images = [
    '/457800535_122109087818477117_285317961817003690_n.jpg',
    '/470181111_122130028574477117_7347472618853964551_n.jpg',
    '/470208253_122130032126477117_1778026271684424556_n.jpg',
    '/470211442_122130028532477117_9192988144408006858_n.jpg',
    '/470231021_122130185234477117_6617893238617719604_n.jpg',
    '/472884088_122134144664477117_5826476010930683453_n.jpg',
    '/489691794_2686272451568345_8891277152710302691_n.jpg',
    '/489792388_2686272301568360_610913114076979299_n.jpg',
    '/563892679_17901737382278772_6088201955510275438_n.jpg',
    '/573979600_17904095655278772_4068525465579257904_n.jpg',
  ];

  return (
    <>
      <ImagePopup 
        isOpen={!!selectedImage} 
        onClose={() => setSelectedImage(null)}
        image={selectedImage}
        onBookClick={onBookClick}
      />

      <section className="ads-gallery" id="ads">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label"><i className="fas fa-images"></i> Gallery & Offers</span>
            <h2>Check Out Our <span className="text-gradient">Clinic & Services</span></h2>
            <p>Click on any image to see our special offers and book your appointment</p>
          </div>

          <div className="gallery-grid">
            {images.map((image, index) => (
              <div 
                key={index}
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
                style={{ cursor: 'pointer' }}
              >
                <img src={image} alt={`Dr. Ragesh Dental - ${index + 1}`} />
                <div className="gallery-overlay">
                  <div className="overlay-content">
                    <i className="fas fa-search-plus"></i>
                    <p>Click to View Offer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
