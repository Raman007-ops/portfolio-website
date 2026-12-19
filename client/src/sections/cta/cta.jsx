import { useRef } from 'react';
import useInView from '../../hooks/useInView';
import './cta.css';

function Cta() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section ref={ref} id="lets-build" className={`section cta${inView ? ' in-view' : ''}`}>
      <div className="container">
        <div className="cta-card">
          <h2>got a business idea?</h2>
          <p>
            let's turn it into something real. free to talk. no pressure. no
            jargon.
          </p>
          <div className="cta-action">
            <a href="#contact" className="btn btn-primary cta-btn">
              start a project
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8h9m0 0-3-3m3 3-3 3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cta;
