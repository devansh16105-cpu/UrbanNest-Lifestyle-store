import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './CategorySection.css';

const categories = [
  { name: 'Home Décor', size: 'large', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80', desc: 'Curated objects for your space' },
  { name: 'Gifts', size: 'small', img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80', desc: 'Thoughtful presents' },
  { name: 'Stationery', size: 'small', img: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=600&q=80', desc: 'Premium paper goods' },
  { name: 'Lifestyle', size: 'medium', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80', desc: 'Everyday elevated' },
  { name: 'Essentials', size: 'medium', img: 'https://images.unsplash.com/photo-1616627440620-80252b839849?auto=format&fit=crop&w=800&q=80', desc: 'Beautiful utility' }
];

const CategorySection = () => {
  return (
    <section id="categories" className="categories-section">
      <div className="container">
        <div className="category-header">
          <div>
            <span className="eyebrow">Collections</span>
            <h2 className="heading-lg" style={{ color: 'var(--forest)' }}>Shop by Category</h2>
          </div>
          <button className="btn btn-outline" style={{ borderColor: 'var(--apricot)', color: 'var(--espresso)' }}>View All</button>
        </div>
        
        <div className="category-grid">
          {categories.map((cat, idx) => (
            <div key={idx} className={`category-tile tile-${cat.size}`}>
              <div className="category-img-wrapper">
                <img src={cat.img} alt={cat.name} className="category-img img-cover" loading="lazy" />
                <div className="category-overlay"></div>
              </div>
              <div className="category-content">
                <div>
                  <h3 className="category-title">{cat.name}</h3>
                  <div className="category-accent-line"></div>
                  <p className="category-desc">{cat.desc}</p>
                </div>
                <div className="category-arrow">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
