import React, { useRef, useEffect } from 'react';
import { projects } from '../mock';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/GrafficoProjects.css';

gsap.registerPlugin(ScrollTrigger);

const GrafficoProjects = () => {
  const sectionRef = useRef();
  const scrollContainerRef = useRef();

  useEffect(() => {
    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;
    
    const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

    const horizontalScroll = gsap.to(scrollContainer, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${scrollWidth + window.innerHeight}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      horizontalScroll.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section id="projects" className="graffico-projects-horizontal" ref={sectionRef}>
      <div className="projects-sticky-wrapper">
        <div className="section-header-fixed">
          <div className="section-label">05 — Projects</div>
          <h2 className="section-title">Featured Work</h2>
        </div>

        <div className="projects-horizontal-container" ref={scrollContainerRef}>
          {projects.map((project) => (
            <div key={project.id} className="project-showcase">
              <div className="devices-wrapper">
                {/* Laptop Mockup */}
                <div className="laptop-mockup">
                  <div className="laptop-screen">
                    <div className="laptop-camera"></div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-screenshot"
                    />
                  </div>
                  <div className="laptop-bottom">
                    <div className="laptop-keyboard"></div>
                    <div className="laptop-trackpad"></div>
                  </div>
                </div>
                
                {/* Mobile Mockup */}
                <div className="mobile-mockup">
                  <div className="mobile-frame">
                    <div className="mobile-notch"></div>
                    <div className="mobile-screen">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-screenshot"
                      />
                    </div>
                    <div className="mobile-home-indicator"></div>
                  </div>
                </div>
              </div>
              
              <div className="project-info-horizontal">
                <h3 className="project-title-horizontal">{project.title}</h3>
                <p className="project-description-horizontal">{project.description}</p>
                
                <div className="project-tech-horizontal">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="tech-tag-horizontal">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <button className="btn-graffico-primary">
                  View Project →
                </button>
              </div>
            </div>
          ))}
          
          <div className="scroll-end-marker">
            <p>End of Projects</p>
            <span>Scroll down to continue ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrafficoProjects;
