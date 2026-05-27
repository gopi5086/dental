export default function Gallery() {
  const images = [
    { src: '/images/2024-08-08.webp', title: 'Reception Area', subtitle: 'Modern & Welcoming' },
    { src: '/images/2024-08-08 (1).webp', title: 'Treatment Room', subtitle: 'Advanced Technology' },
    { src: '/images/2024-08-09.webp', title: 'Doctor Consultation', subtitle: 'Personalized Care' },
    { src: '/images/2024-08-09 (1).webp', title: 'Sterile Environment', subtitle: 'Maximum Safety' },
    { src: '/images/gallery_new_1.png', title: 'Clinic Exterior', subtitle: 'Welcome to Dr.Ragesh' },
    { src: '/images/gallery_new_2.png', title: 'Waiting Lounge', subtitle: 'Relaxing Environment' },
    { src: '/images/gallery_new_3.png', title: 'Advanced Chair', subtitle: 'Patient Comfort' },
    { src: '/images/gallery_new_4.png', title: 'Equipment', subtitle: 'Latest Technology' },
    { src: '/images/gallery_new_5.png', title: 'Treatment Area', subtitle: 'Clean & Safe' },
    { src: '/images/gallery_new_6.png', title: 'Consultation', subtitle: 'Expert Advice' },
    { src: '/images/gallery_new_7.png', title: 'Smile Makeover', subtitle: 'Beautiful Results' },
    { src: '/472884088_122134144664477117_5826476010930683453_n.jpg', title: 'Teeth Whitening', subtitle: 'Before & After' },
    { src: '/563892679_17901737382278772_6088201955510275438_n.jpg', title: 'Zirconia Crown', subtitle: 'Before & After' },
    { src: '/573979600_17904095655278772_4068525465579257904_n.jpg', title: 'Zirconia Crown', subtitle: 'Amazing Results' }
  ];

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-header animate visible">
          <span className="section-label"><i className="fas fa-images"></i> Gallery</span>
          <h2 className="section-title">Inside Our <span className="text-gradient">Clinic</span></h2>
          <p className="section-subtitle">Take a virtual tour of our modern, welcoming dental facility designed for your comfort.</p>
        </div>

        <div className="gallery-grid">
          {images.map((img, idx) => (
            <div className={`gallery-item animate visible delay-${idx % 3}`} key={idx}>
              <img src={img.src} alt={img.title} />
              <div className="gallery-overlay">
                <h4>{img.title}</h4>
                <span>{img.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
