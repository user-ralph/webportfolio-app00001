import React, { useState, useLayoutEffect, useEffect, useRef } from 'react';
import UseAnimations from 'react-useanimations';
import menu3 from 'react-useanimations/lib/menu3';
import loading2 from 'react-useanimations/lib/loading2';
import gsap from 'gsap';

import ContactMeButton from '../components/ContactMeButton.jsx';
import './NavBar.css';

const navItems = ['Home', 'About', 'Projects', 'Skills', 'Services'];

export const Navbar = () => {
  const navRef = useRef(null);
  const brandRef = useRef(null);
  const linksRef = useRef(null);
  const ctaRef = useRef(null);
  const iconWrapperRef = useRef(null);

  const tlRef = useRef(null);
  const lastScrollY = useRef(0);
  const scrollYRef = useRef(0);

  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [isShrunk, setIsShrunk] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useLayoutEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (tlRef.current) {
      tlRef.current.kill();
    }

    const collapsedWidth = isMobile ? 104 : 56;
    const tl = gsap.timeline({ paused: true });
    tlRef.current = tl;

    tl.to(navRef.current, {
      width: collapsedWidth,
      height: 56,
      borderRadius: 12,
      left: '50%',
      transform: 'translateX(-50%)',
      ease: 'power2.inOut',
      duration: 0.4,
    }, 0)
      .to([brandRef.current, linksRef.current, ctaRef.current], {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.3,
      }, 0)
      .to(iconWrapperRef.current, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.3,
      }, 0);

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY > 50) {
        if (currentY > lastScrollY.current) {
          tl.play();
          setIsShrunk(true);
        } else {
          tl.reverse();
          setIsShrunk(false);
        }
        navRef.current.classList.add('custom-navbar-scrolled');
      } else {
        tl.reverse();
        setIsShrunk(false);
        navRef.current.classList.remove('custom-navbar-scrolled');
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile]);

  // ♻️ REFINED FUNCTION
  const toggleMenu = () => {
    // Guards to prevent toggle in invalid states
    if (!isMobile && !menuOpen) return;
    if (!isShrunk && !menuOpen) return;
    
    // Check if the action will be to CLOSE the menu.
    // This is true if the menu is currently open.
    const isClosing = menuOpen;

    setMenuOpen(prev => !prev);

    // If we just closed the menu, explicitly command the navbar to be shrunk.
    if (isClosing) {
      tlRef.current?.play();
      setIsShrunk(true);
    }
  };

  useLayoutEffect(() => {
    const bodyStyle = document.body.style;

    if (menuOpen) {
      scrollYRef.current = window.scrollY;
      bodyStyle.position = 'fixed';
      bodyStyle.top = `-${scrollYRef.current}px`;
      bodyStyle.width = '100%';
      bodyStyle.overflowY = 'scroll';
    } else {
      bodyStyle.position = '';
      bodyStyle.top = '';
      bodyStyle.width = '';
      bodyStyle.overflowY = '';
      window.scrollTo(0, scrollYRef.current);
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!isMobile && menuOpen) {
      setMenuOpen(false);
    }
  }, [isMobile, menuOpen]);

  return (
    <>
      <nav ref={navRef} className="custom-navbar" aria-label="Primary navigation">
        <div className="custom-navbar-container">
          <div className="custom-navbar-flex">
            <div ref={brandRef} className="custom-navbar-brand">
              <span className="custom-navbar-logo-purple">RV</span>
              <span className="custom-navbar-logo-white">Studio</span>
            </div>

            <div ref={linksRef} className="custom-navbar-links">
              {navItems.map((item, i) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="custom-navbar-link"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {item}
                  <span className="custom-navbar-link-underline" />
                </a>
              ))}
            </div>

            <div ref={ctaRef} className="custom-navbar-cta">
              <ContactMeButton />
            </div>

            <div
              ref={iconWrapperRef}
              className="navbar-icons-wrapper"
              style={{ opacity: 0, pointerEvents: 'none' }}
            >
              <button
                className="navbar-icon-btn navbar-menu-icon"
                onClick={toggleMenu}
                aria-expanded={menuOpen}
                aria-controls="mobile-overlay"
                title="Open menu"
              >
                <UseAnimations
                  animation={menu3}
                  size={38}
                  strokeColor="#222"
                  reverse={menuOpen}
                />
              </button>

              {!menuOpen && (
                <button
                  className="navbar-icon-btn navbar-loading-icon loading-icon"
                  aria-hidden="true"
                  title="Status"
                >
                  <UseAnimations
                    animation={loading2}
                    size={38}
                    strokeColor="#222"
                    autoplay={false}
                    loop={false}
                  />
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {isMobile && (
        <div
          id="mobile-overlay"
          className={`mobile-overlay ${menuOpen ? 'open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-hidden={!menuOpen}
        >
          <button
            className="mobile-overlay-close-btn"
            onClick={toggleMenu}
            aria-label="Close menu"
            title="Close menu"
          >
            <UseAnimations
              animation={menu3}
              size={38}
              strokeColor="#222"
              reverse={true}
            />
          </button>
          
          <div className="mobile-overlay-content" onClick={(e) => e.stopPropagation()}>
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="mobile-overlay-link"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}

            <div className="mobile-overlay-cta">
              <ContactMeButton />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;