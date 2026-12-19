import { useId } from 'react';
import ArrowIcon from './ArrowIcon.jsx';

function ServiceRow({ service, open, onToggle }) {
  const panelId = useId();

  return (
    <article className={`service-row${open ? ' open' : ''}`}>
      <button
        className="service-header"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="service-index">{service.index}</span>
        <span className="service-title">{service.title}</span>
        <ArrowIcon open={open} />
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={service.title}
        aria-hidden={!open}
        inert={!open}
        className="service-panel"
      >
        <div className="service-panel-inner">
          {service.caption && (
            <p className="service-caption">{service.caption}</p>
          )}
          <div className="service-details">
            <div className="service-copy">
              <p className="service-summary">{service.summary}</p>
              {service.forWho && (
                <p className="service-for-who">{service.forWho}</p>
              )}
            </div>
            {service.points && (
              <ul
                className="service-points"
                data-cols={service.points.length >= 5 ? 3 : 2}
              >
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            <a
              href={service.ctaHref || '#contact'}
              className="btn btn-primary cta-frame"
              target={service.ctaTarget}
              rel={service.ctaRel}
            >
              {service.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ServiceRow;
