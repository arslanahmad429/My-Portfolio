import React, { useRef, useEffect } from 'react';
import { projects } from '../mock';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/GrafficoProjects.css';

gsap.registerPlugin(ScrollTrigger);

const GrafficoProjects = () => {
  const sectionRef = useRef();
  const scrollContainerRef = useRef();
  const projectRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;
    
    const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

    // Main horizontal scroll with delayed start (devices fully visible)
    const horizontalScroll = gsap.to(scrollContainer, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top -10%', // Start after section is 10% above viewport
        end: () => `+=${scrollWidth + window.innerHeight * 1.5}`,
        scrub: 1.5,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Curved path animation for each project
    projectRefs.current.forEach((project, index) => {
      if (!project) return;
      
      const devices = project.querySelector('.devices-wrapper');
      const info = project.querySelector('.project-info-horizontal');
      
      // Create wave/curve motion path
      gsap.fromTo(
        devices,
        {
          y: 100,
          rotation: -5,
          scale: 0.9,
          opacity: 0,
        },
        {
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: project,
            containerAnimation: horizontalScroll,
            start: 'left 80%',
            end: 'left 20%',
            scrub: 1,
          },
        }
      );

      // Add floating animation during scroll
      gsap.to(devices, {
        y: -30,
        ease: 'sine.inOut',
        scrollTrigger: {
          trigger: project,
          containerAnimation: horizontalScroll,
          start: 'left 60%',
          end: 'right 40%',
          scrub: 2,
        },
      });

      // Info animation
      gsap.fromTo(
        info,
        {
          y: 80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: project,
            containerAnimation: horizontalScroll,
            start: 'left 70%',
            end: 'left 30%',
            scrub: 1,
          },
        }
      );
    });

    return () => {
      horizontalScroll.scrollTrigger?.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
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
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="project-showcase"
              ref={(el) => (projectRefs.current[index] = el)}
            >
              <div className="devices-wrapper">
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
