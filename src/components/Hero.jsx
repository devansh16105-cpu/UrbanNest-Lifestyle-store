import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (window.innerWidth < 768) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; 
      const y = (e.clientY / innerHeight - 0.5) * -20;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        
        {/* Left Column: Editorial Text */}
        <div className="hero-content">
          <span className="eyebrow"><Sparkles size={14} style={{display:'inline', marginRight:'4px'}}/> Atelier Collection</span>
          <h1 className="heading-xl">Little Things.<br/>Beautiful Living.</h1>
          <p className="text-lead">
            Discover thoughtfully selected décor, handcrafted gifts, premium stationery, and everyday lifestyle essentials that make your space feel more like you.
          </p>
          <div className="hero-buttons">
            <a href="#shop" className="btn btn-primary">Explore Collection <ArrowRight size={18}/></a>
            <button className="btn btn-outline" onClick={() => document.querySelector('.chat-toggle-btn')?.click()}>Ask UrbanNest AI</button>
          </div>
        </div>
        
        {/* Right Column: Premium Lightweight CSS 3D Scene */}
        <div className="hero-3d-scene">
          <div 
            className="scene-wrapper"
            style={{ 
              transform: `rotateY(${mousePosition.x}deg) rotateX(${mousePosition.y}deg)` 
            }}
          >
            {/* Back layer: Decorative shape */}
            <div className="scene-layer layer-back"></div>
            
            {/* Middle layer: Main Image */}
            <div className="scene-layer layer-mid">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80" alt="Botanical Interior" className="img-cover rounded" />
            </div>
            
            {/* Front layers: Floating elements */}
            <div className="scene-layer layer-front element-1">
              <img src="https://images.unsplash.com/photo-1578500494198-246f612b3b6d?auto=format&fit=crop&w=300&q=80" alt="Ceramic Vase" className="img-cover rounded shadow" />
            </div>
            
            <div className="scene-layer layer-front element-2">
              <img src="https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=300&q=80" alt="Candle" className="img-cover rounded shadow" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
