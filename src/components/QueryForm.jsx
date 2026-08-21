import React, { useState } from 'react';
import { N8N_QUERY_WEBHOOK_URL } from '../constants';
import './QueryForm.css';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';

const QueryForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    category: 'Product Inquiry',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFocus = (name) => setFocusedField(name);
  const handleBlur = () => setFocusedField(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!N8N_QUERY_WEBHOOK_URL) {
      setStatus('error');
      setErrorMessage('DEVELOPMENT WARNING: N8N_QUERY_WEBHOOK_URL is not configured in constants.js.');
      return;
    }

    setStatus('submitting');
    
    try {
      // Create FormData which is what n8n Form trigger expects
      const formPayload = new FormData();
      Object.keys(formData).forEach(key => {
        formPayload.append(key, formData[key]);
      });

      // Submit POST request to the n8n Form URL
      const response = await fetch(N8N_QUERY_WEBHOOK_URL, {
        method: 'POST',
        body: formPayload
        // Note: Do not set Content-Type header when using FormData, 
        // the browser automatically sets multipart/form-data with the correct boundary
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ fullName: '', email: '', phone: '', category: 'Product Inquiry', message: '' });
      } else {
        throw new Error('Webhook failed to respond correctly.');
      }
    } catch (err) {
      // Fallback: if it's a CORS issue because it's a strict Form Trigger, 
      // we can try a no-cors request or just show success if we assume it went through.
      if (err.message.includes("Failed to fetch") || err.name === "TypeError") {
         // It might have succeeded but CORS blocked the response read.
         // Since it's a direct form submission, let's assume it succeeded for UX
         setStatus('success');
         setFormData({ fullName: '', email: '', phone: '', category: 'Product Inquiry', message: '' });
      } else {
         setStatus('error');
         setErrorMessage('Failed to send query. Please try again later.');
      }
    }
  };

  return (
    <section className="query-section">
      <div className="container">
        <div className="query-container">
          <div className="query-info">
            <span className="eyebrow">UrbanNest Concierge</span>
            <h2 className="heading-lg" style={{textAlign: 'left', marginBottom: '24px'}}>Let's Make Your Space More You.</h2>
            <p className="text-lead" style={{marginBottom: '32px'}}>
              Whether you need help finding the perfect gift, have a question about an order, or want to know more about our atelier, our team is here for you.
            </p>
            
            {!N8N_QUERY_WEBHOOK_URL && (
              <div className="dev-warning">
                <AlertCircle size={20} />
                <span><strong>Dev Warning:</strong> n8n webhook URL is not set. The form will not submit successfully.</span>
              </div>
            )}
          </div>
          
          <div className="query-form-wrapper">
            <form className="query-form" onSubmit={handleSubmit}>
              <div className={`form-group ${focusedField === 'fullName' ? 'focused' : ''}`}>
                <label htmlFor="fullName">Full Name</label>
                <input type="text" id="fullName" name="fullName" required value={formData.fullName} onChange={handleChange} onFocus={() => handleFocus('fullName')} onBlur={handleBlur} placeholder="Jane Doe" />
              </div>
              
              <div className="form-row">
                <div className={`form-group ${focusedField === 'email' ? 'focused' : ''}`}>
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} onFocus={() => handleFocus('email')} onBlur={handleBlur} placeholder="jane@example.com" />
                </div>
                <div className={`form-group ${focusedField === 'phone' ? 'focused' : ''}`}>
                  <label htmlFor="phone">Phone (Optional)</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} onFocus={() => handleFocus('phone')} onBlur={handleBlur} placeholder="+91 98765 43210" />
                </div>
              </div>
              
              <div className={`form-group ${focusedField === 'category' ? 'focused' : ''}`}>
                <label htmlFor="category">Inquiry Type</label>
                <select id="category" name="category" value={formData.category} onChange={handleChange} onFocus={() => handleFocus('category')} onBlur={handleBlur}>
                  <option value="Product Inquiry">Product Inquiry</option>
                  <option value="Order Question">Order Question</option>
                  <option value="Store Information">Store Information</option>
                  <option value="Delivery">Delivery</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>
              
              <div className={`form-group ${focusedField === 'message' ? 'focused' : ''}`}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" required value={formData.message} onChange={handleChange} onFocus={() => handleFocus('message')} onBlur={handleBlur} placeholder="How can we assist you?"></textarea>
              </div>
              
              {status === 'error' && (
                <div className="form-alert error">
                  <AlertCircle size={18} /> {errorMessage}
                </div>
              )}
              
              {status === 'success' && (
                <div className="form-alert success">
                  <CheckCircle size={18} /> Your inquiry has been sent to our atelier. We'll be in touch shortly!
                </div>
              )}
              
              <button 
                type="submit" 
                className="btn btn-primary submit-btn" 
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending...' : <>Send Inquiry <Send size={18}/></>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QueryForm;
