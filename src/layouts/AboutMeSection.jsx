import React, { useLayoutEffect, useRef } from 'react';
import './AboutMeSection.css';
import FrontendImage from '/GradPic-01A.png';
import ContactMeButton from '../components/ContactMeButton.jsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutMeSection = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const sections = gsap.utils.toArray('.about-row');
    const scrollPerSection = window.innerHeight * 3;

    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: `+=${scrollPerSection * (sections.length - 1)}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }, []);

  return (
    <section className="about-me-section" ref={containerRef} id="about">
      <p className="about-subheading">ABOUT ME</p>
      <h1 className="about-heading">
        <span className="secondary-heading">
          Building Digital Solutions That Evolve and Thrive
        </span>
      </h1>

      <div className="about-horizontal-wrapper">
        <div className="about-row first-column">
          <div className="about-row-text">
            <h2 className="row-heading">
              Complete frontend solutions, designed around your vision.
            </h2>
            <p className="row-description">
              As a UI/UX Designer and Frontend Developer, I deliver clean, high-performance, and engaging digital solutions. I build the experiences that connect you with your audience.
            </p>
          </div>
          <div className="about-row-image">
            <img src={FrontendImage} alt="Frontend Solutions" />
          </div>
        </div>

        <div className="about-row second-column">
          <div className="about-row-text">
            <h2 className="row-heading">
              A partner for digital experience, designed for intuitive interaction.
            </h2>
            <p className="row-description">
              I engineer these connections with precision. Using Figma, I map the user's path, and with JavaScript and React, I build fast, responsive interfaces that adapt seamlessly to user needs.
            </p>
          </div>
          <div className="about-row-image">
            <img src={FrontendImage} alt="Frontend Solutions" />
          </div>
        </div>

        <div className="about-row third-column">
          <div className="about-row-text">
            <h2 className="row-heading">
              Frontend Development Centered On Your User.
            </h2>
            <p className="row-description">
              Prioritizing user needs at every stage of development, let's build something your users will love and your business can count on.
            </p>
            <div className="contact-button-wrapper">
              <ContactMeButton />
            </div>
          </div>
          <div className="about-row-image">
            <img src={FrontendImage} alt="Frontend Solutions" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
