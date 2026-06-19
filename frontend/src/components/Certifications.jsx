import React from 'react';
import { certifications } from '../mock';
import '../styles/Certifications.css';

const Certifications = () => {
  return (
    <section id="certifications" className="certifications-section">
      <div className="certifications-container">
        <div className="section-header">
          <span className="section-number">03</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="cert-card">
              <div className="cert-icon">{cert.icon}</div>
              <h3 className="cert-name">{cert.name}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              <span className="cert-year">{cert.year}</span>
              <div className="cert-shine"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
