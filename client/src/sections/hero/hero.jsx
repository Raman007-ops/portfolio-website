/* Hero: Raman Patra, Backend Developer portfolio - Editorial Engineering Architecture */

import heroImg from '../../assets/images/Hero.jpg';
import './hero.css';
import { contact } from '../../data/contact.js';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

function Hero() {
  const marqueeRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!marqueeRef.current) return;

      const marquee = marqueeRef.current;
      const items = marquee.querySelectorAll('.hero-name-group');

      if (items.length < 2) return;

      // Ensure layout is stable
      const updateMarquee = () => {
        const firstGroup = items[0];
        const groupWidth = firstGroup.offsetWidth;

        // Kill existing to prevent overlap on resize
        gsap.killTweensOf(marquee);

        // Calculate velocity (pixels per second) for consistent feel across sizes
        const speed = 80; // pixels per second
        const duration = groupWidth / speed;

        // The seamless loop:
        // We have two identical groups.
        // We move the container by exactly the width of one group.
        // Then we snap back to 0.
        // Direction: Left to Right.
        // Start position: -groupWidth (one group hidden to the left)
        // End position: 0 (one group hidden to the right)

        gsap.set(marquee, { x: -groupWidth });

        gsap.to(marquee, {
          x: 0,
          duration: duration,
          ease: "none",
          repeat: -1,
          onReverseComplete: () => {
             // Logic for reverse if needed, but we go LTR
          }
        });
      };

      updateMarquee();

      // Handle Resize
      window.addEventListener('resize', updateMarquee);
      return () => window.removeEventListener('resize', updateMarquee);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Reduced motion handling
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleMotion = (e) => {
      if (e.matches) {
        gsap.globalTimeline.pause();
      } else {
        gsap.globalTimeline.resume();
      }
    };

    mq.addEventListener('change', handleMotion);
    return () => mq.removeEventListener('change', handleMotion);
  }, []);

  const marqueeItems = [
    { text: "RAMAN", isStroke: false },
  ];

  return (
    <section id="top" className="section section-dark" ref={containerRef}>
      <div className="hero">
        {/* Four Corner Information System */}
        <span className="hero-corner hero-corner-tl">
          Backend Developer<br />
          APIs, Auth, Databases
        </span>
        <span className="hero-corner hero-corner-tr">
          Node.js, TypeScript, Express<br />
          NestJS, PostgreSQL, Redis
        </span>
        <span className="hero-corner hero-corner-bl">
          BTech CS '26 · Open to Work<br />
          Full-time · Internships · Freelance
        </span>
        <span className="hero-corner hero-corner-br">
          Kolkata, India<br />
          {contact.email}
        </span>

        {/* Visually hidden page heading — one h1 for SEO and screen readers */}
        <h1 className="sr-only">RAMANPATRA · backend developer</h1>

        {/* Marquee Track (Behind portrait) */}
        <div className="hero-marquee-viewport" aria-hidden="true">
          <div className="hero-marquee-track" ref={marqueeRef}>
            {/* We need two groups for a perfect seamless loop */}
            {[1, 2].map((group) => (
              <div key={group} className="hero-name-group">
                {marqueeItems.map((item, idx) => (
                  <span
                    key={idx}
                    className={`hero-name-item ${item.isStroke ? '-stroke' : ''}`}
                  >
                    {item.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Region 03: Foreground Image */}
        <div className="hero-subject-wrapper">
          <img
            className="hero-portrait"
            src={heroImg}
            alt="Raman"
            loading="eager"
          />
          <div className="hero-shadow"></div>
        </div>

        {/* Region 05: Frosted-Glass Bottom Dock */}
        <div className="hero-dock">
          <span className="hero-dock-name">RAMAN</span>
          <span className="hero-dock-role">backend developer</span>
          <a href="#contact" className="hero-dock-action">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;