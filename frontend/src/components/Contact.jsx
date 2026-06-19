import React from 'react';
import { personalInfo } from '../mock';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="section-header">
          <span className="section-number">06</span>
          <h2 className="section-title">Let's Connect</h2>
        </div>

        <div className="contact-content">
          <div className="contact-text">
            <h3 className="contact-heading">Ready to build something amazing?</h3>
            <p className="contact-description">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Let's create something extraordinary together.
            </p>
          </div>

          <div className="contact-cards">
            <a href={`mailto:${personalInfo.email}`} className="contact-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="card-content">
                <span className="card-label">Email</span>
                <span className="card-value">{personalInfo.email}</span>
              </div>
              <div className="card-arrow">→</div>
            </a>

            <a href={`tel:${personalInfo.phone}`} className="contact-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="card-content">
                <span className="card-label">Phone</span>
                <span className="card-value">{personalInfo.phone}</span>
              </div>
              <div className="card-arrow">→</div>
            </a>

            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="card-content">
                <span className="card-label">GitHub</span>
                <span className="card-value">@alexrodriguez</span>
              </div>
              <div className="card-arrow">→</div>
            </a>

            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <div className="card-content">
                <span className="card-label">LinkedIn</span>
                <span className="card-value">Alex Rodriguez</span>
              </div>
              <div className="card-arrow">→</div>
            </a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            © 2025 {personalInfo.name}. Crafted with passion and code.
          </p>
          <div className="footer-links">
            <a href="#hero" className="footer-link">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
