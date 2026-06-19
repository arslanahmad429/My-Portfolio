import React from 'react';
import './App.css';
import SmoothScroll from './components/SmoothScroll';
import Navigation from './components/GrafficoNavigation';
import Hero from './components/GrafficoHero';
import About from './components/GrafficoAbout';
import Experience from './components/GrafficoExperience';
import Certifications from './components/GrafficoCertifications';
import TechStack from './components/GrafficoTechStack';
import Projects from './components/GrafficoProjects';
import Contact from './components/GrafficoContact';

function App() {
  return (
    <SmoothScroll>
      <div className="App">
        <Navigation />
        <Hero />
        <About />
        <Experience />
        <Certifications />
        <TechStack />
        <Projects />
        <Contact />
      </div>
    </SmoothScroll>
  );
}

export default App;
