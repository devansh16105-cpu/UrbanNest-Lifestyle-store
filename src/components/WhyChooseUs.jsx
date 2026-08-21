import React from 'react';
import { ShieldCheck, Tags, HeartHandshake, Truck } from 'lucide-react';
import './WhyChooseUs.css';

const features = [
  {
    icon: <ShieldCheck size={28} strokeWidth={1.5} />,
    title: 'Curated Quality',
    desc: 'Every item is meticulously hand-selected and quality-checked before it reaches your home.'
  },
  {
    icon: <Tags size={28} strokeWidth={1.5} />,
    title: 'Attainable Luxury',
    desc: 'Premium lifestyle aesthetics without the uncompromising premium price tag.'
  },
  {
    icon: <HeartHandshake size={28} strokeWidth={1.5} />,
    title: 'Personalized Service',
    desc: 'We treat every customer like an honored guest in our own atelier.'
  },
  {
    icon: <Truck size={28} strokeWidth={1.5} />,
    title: 'Swift Delivery',
    desc: 'Questions? Issues? Our local team is always here to help you swiftly.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="why-us-section">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '80px' }}>
          <span className="eyebrow">The UrbanNest Standard</span>
          <h2 className="heading-lg">Why Choose Us</h2>
        </div>
        
        <div className="features-grid">
          {features.map((feat, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon-wrapper">
                {feat.icon}
              </div>
              <h3 className="feature-title">{feat.title}</h3>
              <p className="feature-desc">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
