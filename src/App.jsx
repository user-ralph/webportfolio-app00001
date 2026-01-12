import React, { useEffect, useRef } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Sections
import Navbar from "./layouts/NavBar.jsx";
import HeroSection from "./layouts/HeroSection.jsx";
import AboutSection from "./layouts/AboutMeSection.jsx";
import SkillSection from "./layouts/SkillSection.jsx";
import MyServicesSection from "./layouts/MyServicesSection.jsx";
import ContactSection from "./layouts/ContactSection.jsx";

gsap.registerPlugin(ScrollTrigger);

function LenisSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    // Update Loop via GSAP ticker with lag smoothing off
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger in sync
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      lenis.off("scroll", ScrollTrigger.update);
    };
  }, [lenis]);

  return null;
}

function App() {
  const lenisRef = useRef();

  return (
    <ReactLenis root options={{ autoRaf: false, duration: 1.8 }} ref={lenisRef}>
      <LenisSync />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillSection />
      <MyServicesSection />
      <ContactSection />
      {/* …other sections */}
    </ReactLenis>
  );
}

export default App;
