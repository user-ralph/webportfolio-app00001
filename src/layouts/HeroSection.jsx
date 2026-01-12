import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText'; // Club GreenSock plugin
import './HeroSection.css';
import SeeProjectsButton from '../components/SeeProjectsButton.jsx';
import DownloadResume from '../components/DownloadResume.jsx';

// Register the GSAP plugin
gsap.registerPlugin(SplitText);

const HeroSection = () => {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonsRef = useRef(null);

  useLayoutEffect(() => {
    // gsap.context() is the modern way to handle cleanup in React
    let ctx = gsap.context(() => {
      // Create a timeline for a controlled, sequential animation
      const tl = gsap.timeline({
        defaults: { ease: 'power4.out', duration: 1.5 }
      });

      // Split the headline into words for the reveal animation
      const splitHeadline = new SplitText(headlineRef.current, { type: 'words' });
      
      tl
        // 1. Fade in the whole section and start a subtle zoom on the background
        .fromTo(heroRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
        .fromTo('.hero-bg-content', { scale: 1.15 }, { scale: 1, duration: 2.5 }, 0)

        // 2. Animate the headline words up into view
        .from(splitHeadline.words, {
          y: '110%',
          opacity: 0,
          stagger: 0.05,
          duration: 1,
        }, "-=2") // Overlap with previous animation

        // 3. Animate the description paragraph
        .from(descriptionRef.current, {
          y: 50,
          autoAlpha: 0,
          duration: 1.2
        }, "-=1.5")

        // 4. Animate the buttons
        .from(buttonsRef.current, {
          y: 50,
          autoAlpha: 0,
          duration: 1.2
        }, "<0.2"); // Start 0.2s after the description animation starts

    }, heroRef); // Scope the context to the hero section

    // Cleanup function
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={heroRef} id="home">
      <div className="hero-bg-content">
        <div className="hero-subcontent">
          {/* A wrapper is needed for the 'y' transform reveal effect */}
          <div className="headline-wrapper">
            <h2 className="hero-subheadline" ref={headlineRef}>
              Ralph Vincent Arienza <br className="mobile-break" />
              Frontend Developer
            </h2>
          </div>
          <p className="hero-description" ref={descriptionRef}>
            I build digital solutions designed for growth, transforming your web presence into a meaningful connection with your users.
          </p>
          <div className="hero-buttons" ref={buttonsRef}>
            <SeeProjectsButton />
            <DownloadResume />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;