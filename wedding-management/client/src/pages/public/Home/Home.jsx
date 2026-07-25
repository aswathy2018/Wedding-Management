import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import heroImg from '../../../assets/images/hero_image_1784819123096.png';
import decorImg from '../../../assets/images/decor_service_1784819135178.png';
import cateringImg from '../../../assets/images/catering_service_1784819147657.png';
import photographyImg from '../../../assets/images/photography_service_1784819160687.png';
import galleryImg1 from '../../../assets/images/gallery_1_1784819172322.png';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="hero-subtitle text-gold">WELCOME TO ETHEREAL</p>
          <h1 className="hero-title">Bespoke Weddings.<br/>Timeless Memories.</h1>
          <p className="hero-description">Curating unforgettable experiences for the most discerning couples.</p>
          <div className="hero-actions">
            <Link to="/contact" className="btn-primary">Plan Your Day</Link>
            <Link to="/services" className="btn-outline">Discover Services</Link>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="feature-section container">
        <div className="feature-grid">
          <div className="feature-image">
            <img src={heroImg} alt="Luxury Bride" />
          </div>
          <div className="feature-text">
            <h4 className="text-gold">OUR PROMISE</h4>
            <h2 className="section-title" style={{ textAlign: 'left' }}>The Epitome of Luxury</h2>
            <p>At Ethereal Weddings, we transform your vision into an extraordinary reality. Every detail is meticulously planned, and every moment is crafted to perfection, ensuring a celebration that resonates with elegance and grandeur.</p>
            <p>From opulent venues to bespoke culinary experiences, our team of world-class artists and planners are dedicated to orchestrating a flawless event.</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Our Premier Pillars</h2>
          <div className="services-grid">
            <div className="service-card">
              <img src={decorImg} alt="Decor" className="service-img" />
              <div className="service-overlay">
                <h3 className="service-title">Decor</h3>
              </div>
            </div>
            <div className="service-card">
              <img src={cateringImg} alt="Catering" className="service-img" />
              <div className="service-overlay">
                <h3 className="service-title">Catering</h3>
              </div>
            </div>
            <div className="service-card">
              <img src={photographyImg} alt="Photography" className="service-img" />
              <div className="service-overlay">
                <h3 className="service-title">Photography</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section container">
        <h2 className="section-title">Portrait of Emotion</h2>
        <div className="gallery-grid">
          <img src={galleryImg1} alt="Gallery 1" className="gallery-img full-span" />
          <img src={photographyImg} alt="Gallery 2" className="gallery-img" />
          <img src={heroImg} alt="Gallery 3" className="gallery-img" />
        </div>
      </section>
    </div>
  );
};

export default Home;
