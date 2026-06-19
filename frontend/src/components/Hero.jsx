import React, { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '../mock';
import '../styles/Hero.css';

gsap.registerPlugin(ScrollTrigger);

// Placeholder 3D Object - will be replaced with actual GLTF model
const PlaceholderModel = () => {
  const meshRef = useRef();
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Gentle floating animation
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.1;
    meshRef.current.rotation.y += 0.003;
    
    // Subtle breathing scale
    const scale = 1 + Math.sin(t * 0.8) * 0.02;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        {/* Abstract geometric shape - placeholder */}
        <torusKnotGeometry args={[1, 0.3, 128, 16, 3, 4]} />
        <meshStandardMaterial
          color="#8A7CB8"
          metalness={0.7}
          roughness={0.2}
          emissive="#6B5B95"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Accent ring */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#C0C0C0"
          metalness={0.9}
          roughness={0.1}
          emissive="#C0C0C0"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
};

const Scene = () => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
        autoRotate
        autoRotateSpeed={0.5}
      />
      
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8A7CB8" />
      
      <Suspense fallback={null}>
        <PlaceholderModel />
        <Environment preset="city" />
      </Suspense>
    </>
  );
};

const Hero = () => {
  const sectionRef = useRef();
  const titleRef = useRef();
  const subtitleRef = useRef();
  const taglineRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    // Scroll-driven animations
    tl.to(titleRef.current, { y: -100, opacity: 0 }, 0)
      .to(subtitleRef.current, { y: -80, opacity: 0 }, 0)
      .to(taglineRef.current, { y: -60, opacity: 0 }, 0);

    // Entrance animations
    gsap.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      delay: 0.3,
    });

    gsap.from(subtitleRef.current, {
      y: 80,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      delay: 0.5,
    });

    gsap.from(taglineRef.current, {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      delay: 0.7,
    });
  }, []);

  return (
    <section id="hero" className="hero-section" ref={sectionRef}>
      <div className="hero-canvas">
        <Canvas>
          <Scene />
        </Canvas>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 ref={titleRef} className="hero-title">
            {personalInfo.name}
          </h1>
          <h2 ref={subtitleRef} className="hero-subtitle">
            {personalInfo.title}
          </h2>
          <p ref={taglineRef} className="hero-tagline">
            {personalInfo.tagline}
          </p>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p>Scroll to explore</p>
      </div>
    </section>
  );
};

export default Hero;
