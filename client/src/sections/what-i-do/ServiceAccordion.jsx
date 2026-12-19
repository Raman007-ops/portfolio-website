import ServiceRow from './ServiceRow.jsx';

function ServiceAccordion({ services, activeId, onToggle }) {
  return (
    <div className="service-accordion">
      {services.map((service) => (
        <ServiceRow
          key={service.id}
          service={service}
          open={activeId === service.id}
          onToggle={() => onToggle(service.id)}
        />
      ))}
    </div>
  );
}

export default ServiceAccordion;
