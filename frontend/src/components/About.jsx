import React from 'react';
import { personalInfo } from '../mock';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="section-header">
          <span className="section-number">01</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-bio">{personalInfo.bio}</p>
            
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">{personalInfo.location}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">{personalInfo.email}</span>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="visual-card">
              <div className="card-glow"></div>
              <div className="card-content">
                <div className="stat">
                  <h3 className="stat-number">8+</h3>
                  <p className="stat-label">Years Experience</p>
                </div>
                <div className="stat">
                  <h3 className="stat-number">50+</h3>
                  <p className="stat-label">Projects Delivered</p>
                </div>
                <div className="stat">
                  <h3 className="stat-number">10M+</h3>
                  <p className="stat-label">Users Served</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
