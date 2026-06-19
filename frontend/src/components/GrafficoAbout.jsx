import React from 'react';
import { personalInfo } from '../mock';
import '../styles/GrafficoAbout.css';

const GrafficoAbout = () => {
  return (
    <section id="about" className="graffico-about">
      <div className="graffico-about-container">
        <div className="section-label">01 — About</div>
        
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">
              Engineering excellence through
              <span className="title-highlight"> innovation</span>
            </h2>
            <p className="about-bio">{personalInfo.bio}</p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <h3 className="stat-number">8+</h3>
              <p className="stat-label">Years Experience</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">50+</h3>
              <p className="stat-label">Projects Delivered</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">10M+</h3>
              <p className="stat-label">Users Served</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrafficoAbout;
