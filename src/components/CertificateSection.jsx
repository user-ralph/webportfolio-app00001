import React, { useState, useRef, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import gsap from 'gsap';
import './CertificateSection.css';

const certificates = [
  // ... your certificate data remains the same
  {
    title: 'Meta Front-End Developer',
    description: 'Acquired skills in React, JavaScript, and UI/UX to build and deploy modern, responsive web applications from the ground up.',
    image: '/certificates/cert1.png',
    issuer: 'Meta',
  },
  {
    title: 'Google UX Design',
    description: 'Mastered the user-centered design process: empathizing with users, defining pain points, ideating solutions, and creating wireframes and prototypes.',
    image: '/certificates/cert2.png',
    issuer: 'Google',
  },
  {
    title: 'Google Project Management',
    description: 'Learned the foundations of traditional and agile project management, focusing on successful project initiation, planning, and execution.',
    image: '/certificates/cert3.png',
    issuer: 'Google',
  },
  {
    title: 'Google Digital Marketing & E-commerce',
    description: 'Gained expertise in online marketing strategies, including SEO, SEM, content marketing, and building successful e-commerce stores.',
    image: '/certificates/cert4.png',
    issuer: 'Google',
  },
  {
    title: 'Microsoft PR & Communications Associate',
    description: 'Developed skills in crafting compelling brand stories, managing media relations, and executing effective corporate communication campaigns.',
    image: '/certificates/cert5.png',
    issuer: 'Microsoft',
  },
  {
    title: 'Google IT Support',
    description: 'Acquired a range of skills for IT roles, including troubleshooting, customer service, networking, operating systems, and security.',
    image: '/certificates/cert6.png',
    issuer: 'Google',
  },
  {
    title: 'IBM IT Support',
    description: 'Learned core IT support concepts, from hardware and software setup to cybersecurity fundamentals and cloud computing.',
    image: '/certificates/cert7.png',
    issuer: 'IBM',
  },
];

const CertificateSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const trackRef = useRef(null);
  const cardRef = useRef(null);
  // **NEW**: Ref for the carousel container to get its width on mobile
  const containerRef = useRef(null);

  const prev = () => {
    if (activeIndex > 0) {
      setActiveIndex((prevIndex) => prevIndex - 1);
    }
  };

  const next = () => {
    if (activeIndex < certificates.length - 1) {
      setActiveIndex((prevIndex) => prevIndex + 1);
    }
  };

  // **REFINED**: Calculate card width based on screen size
  const updateCardWidth = () => {
    if (containerRef.current && cardRef.current) {
      const isMobile = window.innerWidth <= 768;

      if (isMobile) {
        // On mobile, the width is the full width of the container
        setCardWidth(containerRef.current.offsetWidth);
      } else {
        // On desktop, use the original logic with the card's width and margin
        const style = window.getComputedStyle(cardRef.current);
        const marginRight = parseFloat(style.marginRight || '0');
        const width = cardRef.current.offsetWidth + marginRight;
        setCardWidth(width);
      }
    }
  };

  useEffect(() => {
    // Initial calculation and setup
    updateCardWidth();
    setIsMounted(true);
    window.addEventListener('resize', updateCardWidth);

    return () => window.removeEventListener('resize', updateCardWidth);
  }, []); // Empty dependency array ensures this runs only once on mount and unmount

  useEffect(() => {
    // Animation effect
    if (isMounted && trackRef.current && cardWidth > 0) {
      gsap.to(trackRef.current, {
        x: -activeIndex * cardWidth,
        duration: 0.8,
        ease: 'power3.inOut',
      });
    }
  }, [activeIndex, cardWidth, isMounted]);

  // Optional mobile swipe (no changes needed here)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let startX = 0;
    let isDragging = false;

    const handleTouchStart = (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    };

    const handleTouchMove = (e) => {
      if (!isDragging) return;
      const currentX = e.touches[0].clientX;
      const deltaX = currentX - startX;
      if (deltaX > 50) { // Swipe right
        prev();
        isDragging = false;
      } else if (deltaX < -50) { // Swipe left
        next();
        isDragging = false;
      }
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    track.addEventListener('touchstart', handleTouchStart, { passive: true });
    track.addEventListener('touchmove', handleTouchMove, { passive: true });
    track.addEventListener('touchend', handleTouchEnd);

    return () => {
      track.removeEventListener('touchstart', handleTouchStart);
      track.removeEventListener('touchmove',handleTouchMove);
      track.removeEventListener('touchend', handleTouchEnd);
    };
  }, [activeIndex]); // Re-add listeners if needed, depends on prev/next implementation

  return (
    <section className="certificate-section">
      <div
        className="showcase-container"
        style={{ backgroundImage: "url('/certificates/certbg.jpg')" }}
      >
        <div className="section-overlay"></div>
        <div className="content-wrapper">
          <div className="section-intro">
            <h2 className="section-title">
              My Professional Blueprint: Certifications
            </h2>
          </div>

          {/* **MODIFIED**: Added containerRef */}
          <div className="carousel-container" ref={containerRef}>
            <div className="carousel-track" ref={trackRef}>
              {certificates.map((cert, index) => (
                <div
                  className="certificate-card"
                  key={index}
                  ref={index === 0 ? cardRef : null}
                >
                  <div className="certificate-image-wrapper">
                    <div
                      className="certificate-image"
                      style={{ backgroundImage: `url(${cert.image})` }}
                    />
                  </div>
                  <div className="certificate-info">
                    <h3>{cert.title}</h3>
                    <p>{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="navigation-controls">
              <button
                className={`nav-btn ${activeIndex === 0 ? 'disabled' : ''}`}
                onClick={prev}
                aria-label="Previous certificate"
                disabled={activeIndex === 0}
              >
                <FiChevronLeft size={22} />
              </button>
              <button
                className={`nav-btn ${activeIndex === certificates.length - 1 ? 'disabled' : ''}`}
                onClick={next}
                aria-label="Next certificate"
                disabled={activeIndex === certificates.length - 1}
              >
                <FiChevronRight size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificateSection;