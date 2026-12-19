import { useState } from "react";
import "./contact.css";
import { contact } from "../../data/contact.js";

const options = [
  ["customer-website", "customer website"],
  ["business-os", "business os"],
  ["clientflow", "clientflow"],
  ["hire", "job or internship"],
  ["something-else", "something else"],
];

function Contact() {
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const first = String(d.get("first-name")).trim();
    const last = String(d.get("last-name")).trim();
    const email = String(d.get("email")).trim();
    const message = String(d.get("message")).trim();

    const errs = {};
    if (!first || !last) errs.name = "both name boxes, please.";
    // shortcut: also accepts a number, since the field is "email or whatsapp"
    if (!/^(\+\d{7,15}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(email))
      errs.email = "that doesn't look like an email or a number.";
    if (!message) errs.message = "tell me what's going on.";
    setErrors(errs);

    if (errs.name) {
      setNote("");
      document.getElementById(first ? "last-name" : "first-name").focus();
    } else if (errs.email) {
      setNote("");
      document.getElementById("email").focus();
    } else if (errs.message) {
      setNote("");
      document.getElementById("message").focus();
    } else {
      // no backend wired yet: a valid submit can't go anywhere
      setNote(`no backend wired yet. email me at ${contact.email} instead.`);
    }
  };

  const grow = (e) => {
    const t = e.target;
    t.style.height = "auto";
    t.style.height = t.scrollHeight + "px";
  };

  const error = (id, key) =>
    errors[key] ? (
      <p className="form-error" id={id}>{errors[key]}</p>
    ) : null;

  return (
    <section id="contact" className="section section-dark contact">
      <div className="container">
        <h2 className="contact-title">Contact me</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <p>got a project? a job? an internship? or just a weird idea? drop it here.</p>
            <p>kolkata, india</p>
            <p>open to full-time roles, internships and freelance</p>
          </div>
          <form className="contact-form" noValidate onSubmit={onSubmit}>
            <div className="form-group form-group--name">
              <div>
                <label htmlFor="first-name">first name <span aria-hidden="true">*</span></label>
                <input
                  id="first-name"
                  name="first-name"
                  type="text"
                  aria-required="true"
                  aria-invalid={errors.name || undefined}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
              </div>
              <div>
                <label htmlFor="last-name">last name <span aria-hidden="true">*</span></label>
                <input
                  id="last-name"
                  name="last-name"
                  type="text"
                  aria-required="true"
                  aria-invalid={errors.name || undefined}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
              </div>
              {error("name-error", "name")}
            </div>
            <div className="form-group">
              <label htmlFor="i-need">what do you need?</label>
              <div className="select-wrap">
                <select id="i-need" name="i-need" defaultValue="">
                  <option value="">select an option</option>
                  {options.map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                <svg className="select-chevron" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">email or whatsapp <span aria-hidden="true">*</span></label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="where should i reply?"
                aria-required="true"
                aria-invalid={errors.email || undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {error("email-error", "email")}
            </div>
            <div className="form-group">
              <label htmlFor="message">project description <span aria-hidden="true">*</span></label>
              <textarea
                id="message"
                name="message"
                rows="3"
                placeholder="tell me what's going on..."
                onInput={grow}
                aria-required="true"
                aria-invalid={errors.message || undefined}
                aria-describedby={errors.message ? "message-error" : undefined}
              ></textarea>
              {error("message-error", "message")}
            </div>
            <button type="submit" className="btn btn-primary contact-send">
              send it
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <p className="contact-status" role="status">{note}</p>
          </form>
        </div>
        <div className="contact-large">
          <a className="contact-big" href={contact.emailHref}>{contact.email}</a>
          <a className="contact-big" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={`whatsapp ${contact.whatsappDisplay}`}>
            {contact.whatsappDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
