import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent standard page redirect
    setStatus('sending');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData,
      });

      if (response.ok) {
        setStatus('success');
        form.reset(); // clear form
        setTimeout(() => setStatus('idle'), 5000); // Reset button after 5 seconds
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-info animate-fade-in">
            <h2 className="section-title">Get in Touch</h2>
            <p className="contact-text">
              I am always open to collaborating with individuals, organizations, and communities focused on growth through technology and education.
            </p>
            
            <div className="contact-details delay-200 animate-fade-in">
              <div className="contact-detail-item">
                <span className="detail-label">Email</span>
                <a href="mailto:shaldeen@kawerifytech.com" className="detail-value">shaldeen@kawerifytech.com</a>
              </div>
              <div className="contact-detail-item">
                <span className="detail-label">Phone</span>
                <a href="tel:+263716264988" className="detail-value">+263 71 626 4988</a>
              </div>
              <div className="contact-detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value text-default">Bulawayo, Zimbabwe</span>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container animate-fade-in delay-300">
            <form 
              className="minimal-form" 
              action="https://formsubmit.co/shaldeen@kawerifytech.com" 
              method="POST"
              onSubmit={handleSubmit}
            >
              {/* Disable Captcha for a smoother SPA experience (can be enabled later) */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="New Inquiry from Portfolio!" />
              
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="name" placeholder="Shaldeen Dube" required />
              </div>
              
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" placeholder="shaldeen@gmail.com" required />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea name="message" rows={4} placeholder="How can we help?" required></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary form-submit"
                disabled={status === 'sending'}
                style={{ opacity: status === 'sending' ? 0.7 : 1 }}
              >
                {status === 'sending' ? 'Sending Message...' : 
                 status === 'success' ? 'Message Sent Successfully!' : 
                 status === 'error' ? 'Connection Failed. Try Again.' : 
                 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
