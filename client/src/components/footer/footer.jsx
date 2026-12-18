import './footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <a href="#top" className="footer-wordmark">RAMANPATRA</a>
          <p className="footer-text">
            RAMANPATRA · backend developer
            made in kolkata. powered by chai. probably.
            © 2026
          </p>
          <div className="footer-links">
            <a href="https://github.com/Raman007-ops" className="footer-link" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/in/ramanpatra" className="footer-link" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="mailto:raman007@example.com" className="footer-link">
              email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;