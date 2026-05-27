import Head from 'next/head';
import { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Features from '../components/Features';
import WhyUs from '../components/WhyUs';
import Testimonials from '../components/Testimonials';
import Gallery from '../components/Gallery';
import Appointment from '../components/Appointment';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import HomePopupAd from '../components/HomePopupAd';

export default function Home() {
  const [showQuickBook, setShowQuickBook] = useState(false);

  return (
    <>
      <Head>
        <title>Dr.Ragesh Multispeciality Dental Care | Advanced Dental Clinic in Chennai</title>
        <meta name="description" content="Dr.Ragesh Multispeciality Dental Care in Chennai offers advanced, affordable & painless dental treatments including implants, root canal, whitening, cosmetic dentistry & emergency care. Book your appointment today." />
        <meta name="keywords" content="dental clinic chennai, dentist sikkarayapuram, root canal, dental implants, teeth whitening, cosmetic dentistry, emergency dental care, Dr Ragesh" />
        <meta name="author" content="Dr.Ragesh Multispeciality Dental Care" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Dr.Ragesh Multispeciality Dental Care | Advanced Dental Clinic in Chennai" />
        <meta property="og:description" content="Premium multispeciality dental care in Chennai. Comfortable, affordable & advanced treatments for your perfect smile." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://drrageshdental.com" />
        <meta property="og:image" content="/images/2024-08-08.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Dr.Ragesh Multispeciality Dental Care" />
        <meta name="twitter:description" content="Advanced multispeciality dental care in Chennai. Book your appointment today." />
      </Head>

      <Header onBookClick={() => setShowQuickBook(true)} />
      <HomePopupAd onBookClick={() => setShowQuickBook(true)} />
      <main>
        <Hero onBookClick={() => setShowQuickBook(true)} />
        <About />
        <Services />
        <Features />
        <WhyUs />
        <Testimonials />
        <Gallery />
        <Appointment showQuickBook={showQuickBook} setShowQuickBook={setShowQuickBook} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
