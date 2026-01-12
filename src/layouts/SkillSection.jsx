import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import {
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaGithub, FaWordpress,
} from 'react-icons/fa';
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiFirebase, SiFigma, SiCanva, SiFramer,
} from 'react-icons/si';
import './SkillSection.css';
import CertificateSection from "../components/CertificateSection.jsx"

const SKILL_ROWS = [
  [
    { name: 'HTML', icon: <FaHtml5 /> },
    { name: 'CSS', icon: <FaCss3Alt /> },
    { name: 'JavaScript', icon: <FaJsSquare /> },
    { name: 'TypeScript', icon: <SiTypescript /> },
    { name: 'React JS', icon: <FaReact /> },
    { name: 'Next JS', icon: <SiNextdotjs /> },
    { name: 'Node.js', icon: <FaNodeJs /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
  ],
  [
    { name: 'GitHub', icon: <FaGithub /> },
    { name: 'Firebase', icon: <SiFirebase /> },
    { name: 'Figma', icon: <SiFigma /> },
    { name: 'Canva', icon: <SiCanva /> },
    { name: 'Framer', icon: <SiFramer /> },
    { name: 'WordPress', icon: <FaWordpress /> },
  ],
];

const SPEED_FACTORS = [41.25, 48.75];

export default function SkillSection() {
  const container = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrolls = gsap.utils.toArray('.skill-scroll');

      scrolls.forEach((el, i) => {
        const direction = i % 2 === 0 ? 1 : -1;
        const speed = SPEED_FACTORS[i % SPEED_FACTORS.length];

        const boxes = Array.from(el.children);
        el.append(...boxes.map(box => box.cloneNode(true)));

        const scrollWidth = el.scrollWidth / 2;
        const duration = scrollWidth / speed;

        if (direction > 0) {
          gsap.to(el, {
            x: -scrollWidth,
            duration,
            ease: 'none',
            repeat: -1,
          });
        } else {
          gsap.fromTo(
            el,
            { x: -scrollWidth },
            {
              x: 0,
              duration,
              ease: 'none',
              repeat: -1,
            }
          );
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div className="skill-section" ref={container} id="skills">
      <div className="skills-header">
        <p className="skills-intro">My Skill Index</p>
        <h2 className="skills-title">
          My stack and certifications refined<br />
          <span className="skills-highlight">to build seamless digital experiences.</span>
        </h2>
      </div>

      {SKILL_ROWS.map((row, idx) => (
        <div key={idx} className="skill-row">
          <div className="skill-scroll">
            {row.map((skill, j) => (
              <div key={`${skill.name}-${j}`} className="skill-box">
                <span className="icon">{skill.icon}</span>
                <span className="label">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <CertificateSection />  
    </div>
  );
}
