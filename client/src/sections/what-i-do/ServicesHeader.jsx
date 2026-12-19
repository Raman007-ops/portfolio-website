function ServicesHeader({ count }) {
  return (
    <header className="services-header">
      <div className="services-heading">
        <span className="services-count">({count} products)</span>
        <h2 className="services-title">what can i do for you?</h2>
        <p className="services-sub">three things, pick one, all three, i don't judge.</p>
      </div>
    </header>
  );
}

export default ServicesHeader;
