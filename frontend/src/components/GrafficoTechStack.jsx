import React, { useRef, useEffect } from 'react';
import { techStack } from '../mock';
import gsap from 'gsap';
import '../styles/GrafficoTechStack.css';

const GrafficoTechStack = () => {
  const scrollRef = useRef();

  useEffect(() => {
    const scrollElement = scrollRef.current;
    
    gsap.to(scrollElement, {
      x: '-50%',
      duration: 40,
      ease: 'none',
      repeat: -1,
    });
  }, []);

  const duplicatedStack = [...techStack, ...techStack, ...techStack];

  return (
    <section id="techstack" className="graffico-techstack">
      <div className="graffico-techstack-container">
        <div className="section-label">04 — Tech Stack</div>
        
        <h2 className="section-title">Technologies I Master</h2>
      </div>

      <div className="tech-marquee-wrapper">
        <div className="tech-marquee" ref={scrollRef}>
          {duplicatedStack.map((tech, index) => (
            <div key={`tech-${index}`} className="tech-pill">
              {tech.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GrafficoTechStack;
