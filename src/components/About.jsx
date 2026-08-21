import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-container">
            <div className="about-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1449247666642-264389f5f5b1?auto=format&fit=crop&w=800&q=80" 
                alt="Inside UrbanNest Store" 
                className="about-image img-cover"
                loading="lazy"
              />
            </div>
            {/* Small floating detail card */}
            <div className="about-floating-card">
              <span className="stat-number">100%</span>
              <span className="stat-label">Curated Selection</span>
            </div>
          </div>
          
          <div className="about-content">
            <span className="eyebrow">Our Story</span>
            <h2 className="heading-lg" style={{textAlign: 'left', marginBottom: '32px'}}>
              Thoughtful objects for beautiful everyday moments.
            </h2>
            
            <p className="about-text">
              UrbanNest started as a small local atelier with a simple mission: to bring beautiful, useful, and affordable lifestyle products to our community. 
            </p>
            <p className="about-text">
              We believe that the objects you surround yourself with should spark joy and serve a purpose. Whether it's a handcrafted ceramic mug for your morning coffee or a minimal organizer for your workspace, every item in our collection is thoughtfully curated.
            </p>
            
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Categories</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">Local</span>
                <span className="stat-label">Lifestyle Store</span>
              </div>
            </div>
            
            <button className="btn btn-outline" style={{marginTop: '24px'}}>Read Our Story</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
