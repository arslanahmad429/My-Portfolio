import React from 'react';
import { experience } from '../mock';
import '../styles/GrafficoExperience.css';

const GrafficoExperience = () => {
  return (
    <section id="experience" className="graffico-experience">
      <div className="graffico-experience-container">
        <div className="section-label">02 — Experience</div>
        
        <h2 className="section-title">Professional Journey</h2>

        <div className="experience-list">
          {experience.map((exp) => (
            <div key={exp.id} className="experience-item">
              <div className="exp-header">
                <div>
                  <h3 className="exp-position">{exp.position}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <span className="exp-duration">{exp.duration}</span>
              </div>
              
              <p className="exp-description">{exp.description}</p>
              
              <div className="exp-tech">
                {exp.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GrafficoExperience;
