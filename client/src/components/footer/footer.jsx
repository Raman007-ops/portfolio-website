import './footer.css';
import { contact } from '../../data/contact.js';

const links = [
  { label: 'github ↗', href: contact.github },
  { label: 'linkedin ↗', href: contact.linkedin },
  { label: 'whatsapp ↗', href: contact.whatsappHref },
  { label: 'email', href: contact.emailHref },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bar">
        <p className="footer-copy">
          © {new Date().getFullYear()} Raman Patra · Kolkata, India
        </p>
        <div className="footer-links">
          {links.map((link) => (
            <a
              key={link.label}
              className="footer-link"
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {link.label}
            </a>
          ))}
          <a className="footer-link" href="#top" aria-label="back to top">
            back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
