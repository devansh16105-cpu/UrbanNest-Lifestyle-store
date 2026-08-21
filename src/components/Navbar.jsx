import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          UrbanNest
        </a>
        
        <nav className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Atelier</a>
          <a href="#shop" onClick={() => setIsMobileMenuOpen(false)}>Collection</a>
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Story</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          {/* Removed duplicate Ask AI button for mobile, floating widget covers it */}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search"><Search size={20} /></button>
          <button className="icon-btn" aria-label="Cart"><ShoppingBag size={20} /></button>
          {/* Removed duplicate Ask AI button for desktop, floating widget covers it */}
          <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
