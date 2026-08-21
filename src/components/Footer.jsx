import React from 'react';
import { Instagram, Facebook, Twitter, Leaf } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <svg className="footer-botanical" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path d="M-20,200 C30,150 100,50 200,0" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <path d="M50,140 Q80,100 120,90" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </svg>
      
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-logo">
              <Leaf size={24} style={{ display: 'inline', marginRight: '8px', color: 'var(--color-gold)' }} />
              UrbanNest
            </h3>
            <p className="footer-desc">
              Curated lifestyle essentials to make your everyday spaces feel more beautiful, intentional, and inspiring.
            </p>
            <div className="social-icons">
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-heading">Atelier</h4>
            <ul>
              <li><a href="#">Home Décor</a></li>
              <li><a href="#">Gifts</a></li>
              <li><a href="#">Stationery</a></li>
              <li><a href="#">New Arrivals</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-heading">Company</h4>
            <ul>
              <li><a href="#about">Our Story</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Journal</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-heading">Support</h4>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} UrbanNest Botanical Lifestyle Atelier. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
