import './contact.css';

function Contact() {
  return (
    <section id="contact" className="section section-light">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="contact-heading">say hi 👋</h2>
            <p className="contact-intro">got a project? a job? an internship? or just a weird idea? drop it here.</p>
            <form className="contact-form">
              <div className="form-group">
                <label htmlFor="name">name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="your name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">email or whatsapp</label>
                <input
                  type="text"
                  id="email"
                  name="email"
                  required
                  placeholder="where should i reply?"
                />
              </div>
              <div className="form-group">
                <label htmlFor="i-need">i need</label>
                <select id="i-need" name="i-need" required>
                  <option value="">select an option</option>
                  <option value="customer-website">customer website</option>
                  <option value="business-os">business os</option>
                  <option value="clientflow">clientflow</option>
                  <option value="hire">hire (job or internship)</option>
                  <option value="hi">just saying hi</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  placeholder="tell me what's going on..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                send it →
              </button>
            </form>
          </div>
          <div className="contact-links">
            <h3>direct links</h3>
            <ul>
              <li>
                <a href="mailto:raman007@example.com" className="contact-link">
                  email
                </a>
              </li>
              <li>
                <a href="https://wa.me/919876543210" className="contact-link">
                  whatsapp
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/ramanpatra" className="contact-link">
                  linkedin
                </a>
              </li>
              <li>
                <a href="https://github.com/Raman007-ops" className="contact-link">
                  github
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;