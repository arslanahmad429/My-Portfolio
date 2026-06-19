import React from 'react';
import { personalInfo } from '../mock';
import '../styles/GrafficoContact.css';

const GrafficoContact = () => {
  return (
    <section id="contact" className="graffico-contact">
      <div className="graffico-contact-container">
        <div className="section-label">06 — Contact</div>
        
        <div className="contact-content">
          <div className="contact-text">
            <h2 className="contact-title">
              Let's build something
              <br />
              <span className="title-accent">amazing together</span>
            </h2>
            <p className="contact-description">
              Ready to bring your vision to life? I'm always open to discussing
              new projects and creative opportunities.
            </p>
          </div>

          <div className="contact-methods">
            <a href={`mailto:${personalInfo.email}`} className="contact-method">
              <div className="method-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="method-info">
                <span className="method-label">Email</span>
                <span className="method-value">{personalInfo.email}</span>
              </div>
            </a>

            <a href={`tel:${personalInfo.phone}`} className="contact-method">
              <div className="method-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="method-info">
                <span className="method-label">Phone</span>
                <span className="method-value">{personalInfo.phone}</span>
              </div>
            </a>

            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-method">
              <div className="method-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="method-info">
                <span className="method-label">GitHub</span>
                <span className="method-value">@alexrodriguez</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      <footer className="graffico-footer">
        <div className="footer-container">
          <p className="footer-text">
            © 2025 {personalInfo.name}. Crafted with precision.
          </p>
          <a href="#hero" className="footer-link">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
};

export default GrafficoContact;
