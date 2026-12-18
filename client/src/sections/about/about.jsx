/* About: Raman Patra, Backend Developer portfolio - Three Editorial Panels with GSAP ScrollTrigger */

import './about.css';
import whoAmI from '../../assets/images/who_am_i.jpg';
import whatIDo from '../../assets/images/what_i_do.jpg';
import howIWork from '../../assets/images/how_i_work_process.png';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    label: 'WHO I AM',
    statement: 'raman. backend developer from kolkata. i build whole backends: auth, databases, real-time stuff, the lot.',
    paragraph: 'i work with service businesses that need software that just works, and with teams that need a backend dev who ships. node.js, typescript, clean apis, no drama.',
    image: whoAmI,
    alt: 'Raman Patra - backend developer from Kolkata',
    corners: [
      { h3: 'based in', p: 'kolkata, india' },
      { h3: 'focus', p: 'backend for service businesses' },
      { h3: 'stack', p: 'node.js, typescript, express, nestjs' },
      { h3: 'open to', p: 'jobs, internships, freelance' },
    ],
  },
  {
    label: 'WHAT I DO',
    statement: 'i build the part of your software nobody sees but everybody feels.',
    paragraph: "when it works, you forget it's there. that's the goal. apis, logins, data, live updates: the stuff behind every order, booking and bill.",
    image: whatIDo,
    alt: 'Raman Patra - backend development work',
    corners: [
      { h3: 'apis', p: 'clean rest apis your frontend can trust' },
      { h3: 'databases', p: 'mongodb, postgresql and redis, built to scale' },
      { h3: 'auth + real-time', p: 'logins, roles, live updates and notifications' },
      { h3: 'monitoring', p: 'grafana and prometheus, so problems show up before you do' },
    ],
  },
  {
    label: 'HOW I WORK',
    statement: 'scope first. small milestones. honest updates. tested code. docs you can actually read. i don\'t ghost.',
    paragraph: 'you always know what\'s built, what\'s next and what\'s blocked. no surprises, no disappearing acts.',
    image: howIWork,
    alt: 'Raman Patra working - backend development process',
    corners: [
      { h3: '01 scope', p: 'we agree what\'s being built before any code' },
      { h3: '02 milestones', p: 'small drops you can see and review' },
      { h3: '03 tested', p: 'postman and vitest before anything ships' },
      { h3: '04 docs', p: 'readable docs and honest updates' },
    ],
  },
];

function About() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Skip animation for users with reduced motion preference
      if (gsap.getProperty) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (prefersReducedMotion.matches) return;
      }

      const panels = gsap.utils.toArray('.about-panel');
      if (panels.length < 2) return;

      panels.forEach((panel, index) => {
        // Last panel lags less: with the full 250px sink its bottom corners cross
        // the panel's bottom edge mid-scroll and the next section slides over them.
        // 20px keeps the corners on-screen at every width (mobile bottom padding is 24px).
        const y = index === panels.length - 1 ? 20 : 250;
        gsap.to(panel.querySelector('.about-panel-inner'), {
          y,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'bottom bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="about-panels">
        {PANELS.map((panel, index) => (
          <div key={panel.label} className="about-panel">
            <div className="about-panel-inner">
              <div className="about-panel-image">
                <img src={panel.image} alt={panel.alt} loading="eager" />
              </div>
              <div className="about-panel-content">
                <div className="about-corners-top">
                  <div className="about-corner about-corner--tl">
                    <h3>{panel.corners[0].h3}</h3>
                    <p>{panel.corners[0].p}</p>
                  </div>
                  <div className="about-corner about-corner--tr">
                    <h3>{panel.corners[1].h3}</h3>
                    <p>{panel.corners[1].p}</p>
                  </div>
                </div>

                <div className="about-main">
                  <span className="about-eyebrow">{panel.label}</span>
                  <h2 className="about-statement">{panel.statement}</h2>
                  <p className="about-paragraph">{panel.paragraph}</p>
                </div>

                <div className="about-corners-bottom">
                  <div className="about-corner about-corner--bl">
                    <h3>{panel.corners[2].h3}</h3>
                    <p>{panel.corners[2].p}</p>
                  </div>
                  <div className="about-corner about-corner--br">
                    <h3>{panel.corners[3].h3}</h3>
                    <p>{panel.corners[3].p}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;