import React from 'react';
import './StoreWindow.css';

const StoreWindow = () => {
  return (
    <section className="store-window-section">
      <div className="container">
        <div className="store-header text-center">
          <span className="eyebrow">The Atelier</span>
          <h2 className="heading-lg">Step Into UrbanNest</h2>
          <p className="text-lead" style={{ maxWidth: '600px', margin: '0 auto' }}>
            A curated space where form meets function. Discover pieces that elevate your everyday rituals.
          </p>
        </div>

        <div className="shelf-container">
          <div className="shelf-stage">
            {/* Background wall */}
            <div className="shelf-wall"></div>
            
            {/* Shelf boards */}
            <div className="shelf-board top-shelf"></div>
            <div className="shelf-board bottom-shelf"></div>
            
            {/* Objects on top shelf */}
            <div className="shelf-item item-1">
              <img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=300&q=80" alt="Gift Box" />
              <div className="item-shadow"></div>
            </div>
            <div className="shelf-item item-2">
              <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=300&q=80" alt="Decor" />
              <div className="item-shadow"></div>
            </div>
            
            {/* Objects on bottom shelf */}
            <div className="shelf-item item-3">
              <img src="https://images.unsplash.com/photo-1616627440620-80252b839849?auto=format&fit=crop&w=300&q=80" alt="Essential" />
              <div className="item-shadow"></div>
            </div>
            <div className="shelf-item item-4">
              <img src="https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=300&q=80" alt="Stationery" />
              <div className="item-shadow"></div>
            </div>
            <div className="shelf-item item-5">
              <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=300&q=80" alt="Lifestyle" />
              <div className="item-shadow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreWindow;
