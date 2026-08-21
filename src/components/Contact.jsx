import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '60px' }}>
          <span className="eyebrow">Find Us</span>
          <h2 className="heading-lg">Visit Our Atelier</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info-card">
            <div className="contact-icon-wrapper">
              <MapPin size={24} strokeWidth={1.5} />
            </div>
            <h3 className="contact-title">Location</h3>
            <p>124 Heritage Lane, Market District<br/>New Delhi, 110001</p>
          </div>
          <div className="contact-info-card">
            <div className="contact-icon-wrapper">
              <Clock size={24} strokeWidth={1.5} />
            </div>
            <h3 className="contact-title">Timings</h3>
            <p>Monday - Saturday: 10:00 AM - 8:00 PM<br/>Sunday: 11:00 AM - 6:00 PM</p>
          </div>
          <div className="contact-info-card">
            <div className="contact-icon-wrapper">
              <Phone size={24} strokeWidth={1.5} />
            </div>
            <h3 className="contact-title">Contact Us</h3>
            <p>+91 98765 43210<br/>atelier@urbannest.in</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
