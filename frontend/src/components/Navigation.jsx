import React, { useState } from 'react';
import '../styles/Navigation.css';

const Navigation = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleClick = (index, href) => {
    setActiveIndex(index);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SVG Gooey Filter */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
            />
          </filter>
        </defs>
      </svg>

      <nav className="gooey-nav">
        <div className="nav-container">
          <div className="logo">AR</div>
          
          <div className="nav-items">
            {navItems.map((item, index) => (
              <button
                key={index}
                className={`nav-item ${activeIndex === index ? 'active' : ''}`}
                onClick={() => handleClick(index, item.href)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;
