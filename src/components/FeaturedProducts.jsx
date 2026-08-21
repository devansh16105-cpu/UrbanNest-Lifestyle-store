import React, { useState, useRef } from 'react';
import { ShoppingCart } from 'lucide-react';
import './FeaturedProducts.css';

const products = [
  { id: 1, name: 'Ceramic Bloom Vase', price: '₹599', category: 'Home Décor', img: 'https://images.unsplash.com/photo-1578500494198-246f612b3b6d?auto=format&fit=crop&w=600&q=80', desc: 'Handcrafted ceramic vase with a matte finish.' },
  { id: 2, name: 'Minimal Desk Organizer', price: '₹449', category: 'Stationery', img: 'https://images.unsplash.com/photo-1520334304892-db5cb579457a?auto=format&fit=crop&w=600&q=80', desc: 'Keep your workspace tidy with this wooden organizer.' },
  { id: 3, name: 'Cozy Scented Candle', price: '₹399', category: 'Lifestyle', img: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=600&q=80', desc: 'Soy wax candle with relaxing lavender notes.' },
  { id: 4, name: 'Everyday Planner', price: '₹299', category: 'Stationery', img: 'https://images.unsplash.com/photo-1506784926709-22f1ec395907?auto=format&fit=crop&w=600&q=80', desc: 'Undated daily planner to organize your life.' },
  { id: 5, name: 'Artisan Gift Box', price: '₹799', category: 'Gifts', img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80', desc: 'Curated box of our best-selling mini items.' },
  { id: 6, name: 'Woven Storage Basket', price: '₹699', category: 'Essentials', img: 'https://images.unsplash.com/photo-1590725140246-2003c20058b7?auto=format&fit=crop&w=600&q=80', desc: 'Natural cotton rope basket for any room.' },
  { id: 7, name: 'Minimal Photo Frame', price: '₹349', category: 'Home Décor', img: 'https://images.unsplash.com/photo-1518385317616-0f781ce13d09?auto=format&fit=crop&w=600&q=80', desc: 'Sleek black metal frame for 5x7 photos.' },
  { id: 8, name: 'Ceramic Coffee Mug', price: '₹299', category: 'Essentials', img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80', desc: 'A perfectly sized mug for your morning brew.' }
];

const categories = ['All', 'Home Décor', 'Gifts', 'Stationery', 'Lifestyle', 'Essentials'];

const ProductCard = ({ product }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('');

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth < 768) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Very subtle tilt
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth < 768) return;
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div 
      className="product-card" 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
    >
      <div className="product-img-wrapper">
        <img 
          src={product.img} 
          alt={product.name} 
          className="product-img img-cover" 
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 100 100"><rect width="100%" height="100%" fill="%23E9DED0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%2328231F">Product Image</text></svg>';
          }}
        />
        <button className="add-to-cart-btn" aria-label="Add to cart">
          <ShoppingCart size={18} /> <span>Add</span>
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc-small">{product.desc}</p>
        <div className="product-bottom">
          <span className="product-price">{product.price}</span>
          <button className="view-details">View Details</button>
        </div>
      </div>
    </div>
  );
};

const FeaturedProducts = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesFilter = filter === 'All' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="shop" className="featured-section">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '60px' }}>
          <span className="eyebrow">The UrbanNest Edit</span>
          <h2 className="heading-lg" style={{ marginBottom: '0' }}>Objects chosen to make everyday spaces feel extraordinary.</h2>
        </div>
        
        <div className="product-controls">
          <div className="category-filters">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filteredProducts.length === 0 && (
            <div className="no-products">
              <p>No objects found in this collection.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
