/* About: Raman Patra, Backend Developer portfolio - Three Editorial Panels with GSAP ScrollTrigger */

import './about.css';
import whoAmI from '../../assets/images/who_am_i.jpg';
import whatIDo from '../../assets/images/what_i_do.jpg';
import howIWork from '../../assets/images/how_i_work_process.png';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

function About() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.about-panel');
      if (panels.length < 2) return;

      panels.forEach((panel, index) => {
        const isLast = index === panels.length - 1;
        panel.style.zIndex = index + 1;

        ScrollTrigger.create({
          trigger: panel,
          start: 'top top+=60',
          end: isLast ? 'bottom bottom' : 'bottom top',
          pin: !isLast,
          pinSpacing: !isLast,
          pinType: 'transform',
          scrub: true,
          id: `about-panel-pin-${index + 1}`,
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about-section">
      <div className="about-panels">
        {/* Panel 01: WHO I AM - IMAGE | TEXT */}
        <div className="about-panel">
          <div className="about-panel-inner">
            <div className="about-panel-image">
              <img
                src={whoAmI}
                alt="Raman Patra - backend developer from Kolkata"
                loading="eager"
              />
            </div>
            <div className="about-panel-content">
              <h2 className="about-word">
                <span>WHO I AM</span>raman. backend developer from kolkata. i build whole backends: auth, databases, real-time stuff, the lot.
              </h2>
            </div>
          </div>
        </div>

        {/* Panel 02: WHAT I DO - TEXT | IMAGE */}
        <div className="about-panel about-panel--reverse">
          <div className="about-panel-inner">
            <div className="about-panel-content">
              <h2 className="about-word">
                <span>WHAT I DO</span>i build the part of your software nobody sees but everybody feels. when it works, you forget it's there. that's the goal.
              </h2>
            </div>
            <div className="about-panel-image">
              <img
                src={whatIDo}
                alt="Raman Patra - backend development work"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Panel 03: HOW I WORK - IMAGE | TEXT */}
        <div className="about-panel about-panel--hero">
          <div className="about-panel-inner">
            <div className="about-panel-image">
              <img
                src={howIWork}
                alt="Raman Patra working - backend development process"
                loading="eager"
              />
            </div>
            <div className="about-panel-content">
              <h2 className="about-word">
                <span>HOW I WORK</span>scope first. small milestones. honest updates. tested code. docs you can actually read. i don't ghost.
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;