import React from 'react';
import './App.css';
import SmoothScroll from './components/SmoothScroll';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';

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
