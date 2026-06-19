import React from 'react';
import { certifications } from '../mock';
import '../styles/GrafficoCertifications.css';

const GrafficoCertifications = () => {
  return (
    <section id="certifications" className="graffico-certifications">
      <div className="graffico-certifications-container">
        <div className="section-label">03 — Certifications</div>
        
        <h2 className="section-title">Industry Recognition</h2>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="cert-card">
              <div className="cert-year">{cert.year}</div>
              <h3 className="cert-name">{cert.name}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GrafficoCertifications;
