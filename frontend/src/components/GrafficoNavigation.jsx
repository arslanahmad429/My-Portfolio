import React, { useState, useEffect } from 'react';
import '../styles/GrafficoNavigation.css';

const GrafficoNavigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`graffico-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="graffico-nav-container">
        <div className="nav-logo">AR</div>
        
        <div className="nav-links">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>
        
        <a href="#contact">
          <button className="btn-graffico-primary">
            Get in Touch
          </button>
        </a>
      </div>
    </nav>
  );
};

export default GrafficoNavigation;
