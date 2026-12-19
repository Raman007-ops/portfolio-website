import { useState } from "react";
import "./recruiters.css";
import ServiceAccordion from "../what-i-do/ServiceAccordion.jsx";
import "../what-i-do/what-i-do.css";
import { contact } from "../../data/contact.js";

const projects = [
  {
    id: "projectflow",
    index: "01",
    title: "ProjectFlow",
    summary:
      "a multi-tenant project management saas. i built the whole backend: auth, organizations, tasks, comments, invites, real-time notifications.",
    ctaLabel: "github ↗",
    ctaHref: contact.projects.projectFlow,
    ctaTarget: "_blank",
    ctaRel: "noopener noreferrer",
  },
  {
    id: "securebrowserguard",
    index: "02",
    title: "SecureBrowserGuard",
    summary:
      "a browser extension that catches suspicious and malicious links before you click them.",
    ctaLabel: "github ↗",
    ctaHref: contact.projects.secureBrowserGuard,
    ctaTarget: "_blank",
    ctaRel: "noopener noreferrer",
  },
  {
    id: "retailos",
    index: "03",
    title: "RetailOS",
    summary:
      "a enterprise-grade retail operations platform for distributors, wholesalers and retailers. i built the full backend: inventory, billing, multi-tenant access, real-time notifications, and dashboards.",
    ctaLabel: "github ↗",
    ctaHref: contact.projects.retailOS,
    ctaTarget: "_blank",
    ctaRel: "noopener noreferrer",
  },
];

const links = [
  { label: "resume ↗", href: contact.resume, target: "_blank", rel: "noopener noreferrer" },
  { label: "github ↗", href: contact.github, external: true },
  { label: "linkedin ↗", href: contact.linkedin, external: true },
  { label: "email me", href: contact.emailHref },
];

const facts = [
  { label: "role", value: "backend developer (fresher, btech cs '26)" },
  { label: "based in", value: "kolkata, india" },
  { label: "open to", value: "full-time roles + internships" },
];

const stack = [
  {
    label: "languages & frameworks",
    value: "node.js / typescript / express / nestjs",
  },
  {
    label: "databases",
    value: "postgresql / mongodb / redis / cassandra",
  },
  {
    label: "tools",
    value: "postman / vitest / docker / git / linux / grafana / prometheus",
  },
];

function Recruiters() {
  const [activeId, setActiveId] = useState(null);
  const toggle = (id) => setActiveId((c) => (c === id ? null : id));

  return (
    <section id="recruiters" className="recruiters">
      <div className="container">
        <div className="services-box">
          <header className="services-header">
            <div className="services-heading">
              <h2 className="services-title">are you a recruiter? 👀</h2>
              <p className="services-sub">
                hi!! skip the scroll. here's everything you need.
              </p>
            </div>
          </header>

          <h3 className="recruiters-band-label">things i've built</h3>
          <ServiceAccordion
            services={projects}
            activeId={activeId}
            onToggle={toggle}
          />

          <div className="recruiters-info">
            <div className="recruiters-cols">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <span className="recruiters-label">{fact.label}</span>
                  <p>{fact.value}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="recruiters-label">stack</h3>
              <div className="recruiters-cols">
                {stack.map((item) => (
                  <div key={item.label}>
                    <span className="recruiters-label">{item.label}</span>
                    <p>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="recruiters-label">links</h3>
              <div className="recruiters-links">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <p className="recruiters-closing">
            yes, i'm actually open to work. no, this isn't a bit. ps: the
            resume is a real pdf. your ats can relax. 📄
          </p>
        </div>
      </div>
    </section>
  );
}

export default Recruiters;
