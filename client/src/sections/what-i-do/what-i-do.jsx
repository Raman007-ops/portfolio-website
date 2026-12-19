import { useState } from 'react';
import './what-i-do.css';
import { services } from './services.js';
import SectionLabel from './SectionLabel.jsx';
import ServicesHeader from './ServicesHeader.jsx';
import ServiceAccordion from './ServiceAccordion.jsx';

function WhatIDo() {
  const [activeId, setActiveId] = useState(services[0].id);
  const toggle = (id) => setActiveId((current) => (current === id ? null : id));

  return (
    <section id="what-i-do" className="section section-dark what-i-do">
      <SectionLabel />
      <div className="container">
        <div className="services-box">
          <ServicesHeader count={services.length} />
          <ServiceAccordion
            services={services}
            activeId={activeId}
            onToggle={toggle}
          />
        </div>
      </div>
    </section>
  );
}

export default WhatIDo;
