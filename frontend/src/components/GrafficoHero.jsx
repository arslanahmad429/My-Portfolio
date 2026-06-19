import React, { useEffect, useRef } from 'react';
import { personalInfo } from '../mock';
import gsap from 'gsap';
import '../styles/GrafficoHero.css';

const GrafficoHero = () => {
  const titleRef = useRef();
  const subtitleRef = useRef();
  const taglineRef = useRef();
  const ctaRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power4.out'
    })
    .from(subtitleRef.current, {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: 'power4.out'
    }, '-=0.7')
    .from(taglineRef.current, {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power4.out'
    }, '-=0.7')
    .from(ctaRef.current, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power4.out'
    }, '-=0.5');
  }, []);

  return (
    <section id="hero" className="graffico-hero">
      <div className="hero-glow"></div>
      
      <div className="graffico-hero-container">
        <div className="hero-content">
          <h1 ref={titleRef} className="hero-title">
            We craft digital
            <br />
            <span className="title-accent">experiences</span>
          </h1>
          
          <h2 ref={subtitleRef} className="hero-subtitle">
            {personalInfo.title}
          </h2>
          
          <p ref={taglineRef} className="hero-tagline">
            {personalInfo.tagline}
          </p>
          
          <div ref={ctaRef} className="hero-cta">
            <a href="#projects">
              <button className="btn-graffico-primary btn-hero">
                View My Work
              </button>
            </a>
            <a href="#about">
              <button className="btn-graffico-ghost btn-hero-ghost">
                Learn More →
              </button>
            </a>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default GrafficoHero;
