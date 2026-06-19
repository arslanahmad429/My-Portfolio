import React, { useRef, useEffect } from 'react';
import { techStack } from '../mock';
import gsap from 'gsap';
import '../styles/TechStack.css';

const TechStack = () => {
  const scrollRef1 = useRef();
  const scrollRef2 = useRef();

  useEffect(() => {
    // Infinite horizontal scroll - left direction
    gsap.to(scrollRef1.current, {
      x: '-50%',
      duration: 30,
      ease: 'none',
      repeat: -1,
    });

    // Infinite horizontal scroll - right direction
    gsap.to(scrollRef2.current, {
      x: '50%',
      duration: 35,
      ease: 'none',
      repeat: -1,
    });
  }, []);

  // Duplicate array for seamless loop
  const duplicatedStack = [...techStack, ...techStack];

  return (
    <section id="techstack" className="techstack-section">
      <div className="techstack-container">
        <div className="section-header">
          <span className="section-number">04</span>
          <h2 className="section-title">Tech Stack</h2>
        </div>

        <div className="marquee-container">
          {/* First Row - Left Scroll */}
          <div className="marquee" ref={scrollRef1}>
            {duplicatedStack.map((tech, index) => (
              <div key={`left-${index}`} className="tech-item">
                <span className="tech-name">{tech.name}</span>
                <span className="tech-category">{tech.category}</span>
              </div>
            ))}
          </div>

          {/* Second Row - Right Scroll */}
          <div className="marquee marquee-reverse" ref={scrollRef2}>
            {duplicatedStack.map((tech, index) => (
              <div key={`right-${index}`} className="tech-item">
                <span className="tech-name">{tech.name}</span>
                <span className="tech-category">{tech.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
