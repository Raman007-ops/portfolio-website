import { useState } from "react";
import "./contact.css";
import { contact } from "../../data/contact.js";
import { sendContact } from "../../lib/sendContact.js";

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  const onSubmit = async (e) => {
    e.preventDefault();

    // Check cooldown - don't allow submit if still in cooldown period
    if (cooldownRemaining > 0) {
      setNote(`Please wait ${Math.ceil(cooldownRemaining / 1000)} more seconds before sending again.`);
      return;
    }

    const d = new FormData(e.target);
    const first = String(d.get("first-name")).trim();
    const last = String(d.get("last-name")).trim();
    const email = String(d.get("email")).trim();
    const message = String(d.get("message")).trim();
    const need = String(d.get("i-need")).trim();
    const botcheck = d.get("botcheck"); // honeypot checkbox

    const errs = {};
    if (!first || !last) errs.name = "both name boxes, please.";
    if (!/^(\+\d{7,15}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(email))
      errs.email = "that doesn't look like an email or a number.";
    if (message.length < 10) errs.message = "message must be at least 10 characters.";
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
      // Call Web3Forms API
      setIsSubmitting(true);
      setNote("");

      const abortCtrl = new AbortController();
      const timeoutId = setTimeout(() => abortCtrl.abort(), 15000);

      try {
        const result = await sendContact(
          {
            name: first + " " + last,
            email,
            need,
            message,
            botcheck: botcheck === 'on', // honeypot is checked by bots, not humans
          },
          { signal: abortCtrl.signal }
        );

        if (!result.ok) {
          // Missing key or API rejected without throwing
          setNote(`Could not send. Email me directly at ${contact.email} instead.`);
          clearTimeout(timeoutId);
          return;
        }

        // Success - show confirmation, reset form, start cooldown
        setNote(`Thanks! I'll get back to you at ${contact.email}.`);
        e.target.reset();
        setCooldownRemaining(30000); // 30 seconds
        clearTimeout(timeoutId);

        // Start cooldown timer
        const cooldownInterval = setInterval(() => {
          setCooldownRemaining(prev => Math.max(0, prev - 1000));
        }, 1000);

        // Stop cooldown after 30 seconds
        setTimeout(() => {
          clearInterval(cooldownInterval);
          setCooldownRemaining(0);
        }, 30000);
      } catch (error) {
        // Failure - show friendly error with fallback email
        if (error.name === 'AbortError') {
          setNote(`Request timed out. Email me directly at ${contact.email} instead.`);
        } else if (error.message && error.message.includes('VITE_WEB3FORMS_ACCESS_KEY')) {
          setNote(`Contact form is misconfigured. Email me directly at ${contact.email} instead.`);
        } else {
          setNote(`Could not send. Email me directly at ${contact.email} as a fallback.`);
        }
      } finally {
        setIsSubmitting(false);
      }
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

  // Countdown text for cooldown
  const cooldownText = cooldownRemaining > 0
    ? `Please wait ${Math.ceil(cooldownRemaining / 1000)} more second${cooldownRemaining !== 1000 ? 's' : ''}.`
    : '';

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

            {/* Web3Forms honeypot: hidden checkbox to trap bots - value included via FormData */}
            <input
              type="checkbox"
              name="botcheck"
              style={{ display: 'none', position: 'absolute', left: '-9999px' }}
              aria-hidden="true"
              tabIndex="-1"
            />

            <button type="submit" className="btn btn-primary contact-send" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "send it"}
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <p className="contact-status" role="status">{note}</p>
            <p className="contact-cooldown" style={{ color: '#666', fontSize: '0.75rem' }}>
              {cooldownText}
            </p>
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