import './cta.css';

function Cta() {
  return (
    <section id="lets-build" className="section" style={{ background: 'var(--color-accent)', color: 'var(--color-main)' }}>
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-headline">got a business idea?</h2>
          <p className="cta-supporting">let's turn it into something real.</p>
          <div className="cta-actions">
            <a href="#contact" className="btn btn-primary">start a project →</a>
            <a href="https://wa.me/919876543210" className="btn btn-secondary">or just whatsapp me</a>
          </div>
          <p className="cta-note">free to talk. no pressure. no jargon.</p>
        </div>
      </div>
    </section>
  );
}

export default Cta;