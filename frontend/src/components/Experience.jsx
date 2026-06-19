import React, { useEffect, useRef } from 'react';
import { experience } from '../mock';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Experience.css';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef();
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      gsap.from(card, {
        y: 100,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          once: true,
        },
        delay: index * 0.1,
      });
    });
  }, []);

  return (
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="experience-container">
        <div className="section-header">
          <span className="section-number">02</span>
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="timeline">
          {experience.map((exp, index) => (
            <div
              key={exp.id}
              className="experience-card"
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="card-border"></div>
              <div className="card-inner">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-position">{exp.position}</h3>
                    <p className="exp-company">{exp.company}</p>
                  </div>
                  <span className="exp-duration">{exp.duration}</span>
                </div>
                
                <p className="exp-description">{exp.description}</p>
                
                <div className="tech-tags">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
