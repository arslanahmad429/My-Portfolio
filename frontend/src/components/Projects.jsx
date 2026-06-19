import React, { useRef, useEffect, useState } from 'react';
import { projects } from '../mock';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Projects.css';

gsap.registerPlugin(Draggable, ScrollTrigger);

const Projects = () => {
  const containerRef = useRef();
  const scrollerRef = useRef();
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    const scroller = scrollerRef.current;

    // Horizontal scroll with mouse wheel
    const horizontalScroll = (e) => {
      e.preventDefault();
      gsap.to(scroller, {
        x: `-=${e.deltaY * 2}`,
        duration: 0.5,
        ease: 'power2.out',
        onUpdate: () => {
          const maxScroll = -(scroller.scrollWidth - container.offsetWidth);
          const currentX = gsap.getProperty(scroller, 'x');
          if (currentX > 0) gsap.set(scroller, { x: 0 });
          if (currentX < maxScroll) gsap.set(scroller, { x: maxScroll });
        },
      });
    };

    container.addEventListener('wheel', horizontalScroll, { passive: false });

    // Make draggable
    Draggable.create(scroller, {
      type: 'x',
      bounds: container,
      inertia: true,
      dragResistance: 0.3,
    });

    return () => {
      container.removeEventListener('wheel', horizontalScroll);
    };
  }, []);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <div className="section-header">
          <span className="section-number">05</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>
        <p className="projects-hint">Scroll horizontally or drag →</p>
      </div>

      <div className="projects-container" ref={containerRef}>
        <div className="projects-scroller" ref={scrollerRef}>
          {projects.map((project) => (
            <div
              key={project.id}
              className={`project-card ${hoveredProject === project.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
                <div className="project-overlay"></div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <button className="project-link">
                  View Project
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
