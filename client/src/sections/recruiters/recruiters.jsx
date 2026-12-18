import "./recruiters.css";

function Recruiters() {
  const links = [
    // TODO(resume): docs mark this [RESUME_PDF_URL] — swap when the pdf is uploaded
    { label: "resume ↗", href: "#", todo: true },
    { label: "github ↗", href: "https://github.com/Raman007-ops" },
    // TODO(linkedin): docs mark this [LINKEDIN_URL] — add the real URL
    { label: "linkedin ↗", href: "#", todo: true },
    // TODO(email): docs mark this [EMAIL] — swap when the address is confirmed
    { label: "email me", href: "mailto:raman007@example.com", todo: true },
  ];

  const projects = [
    {
      name: "projectflow",
      blurb:
        "a multi-tenant project management saas. i built the whole backend: auth, organizations, tasks, comments, invites, real-time notifications.",
      href: "https://github.com/Raman007-ops/project_manageent-saas",
    },
    {
      name: "securebrowserguard",
      blurb: "a browser extension that catches suspicious and malicious links before you click them.",
      href: "https://github.com/Raman007-ops/phishing-detection-Extension",
    },
    {
      // TODO(retailos): docs mark both the link and the one-liner as placeholders
      name: "retailos",
      blurb: "[RETAILOS_ONE_LINER]",
      href: "#",
      todo: true,
    },
  ];

  return (
    <section id="recruiters" className="recruiters">
      <div className="recruiters-inner">
        <header className="recruiters-header">
          <h2>are you a recruiter? 👀</h2>
          <p className="recruiters-intro">
            hi!! skip the scroll. here's everything you need.
          </p>
        </header>

        <div className="recruiters-grid">
          <div className="recruiters-left">
            <dl className="recruiters-facts">
              <div>
                <dt>role</dt>
                <dd>backend developer (fresher, btech cs '26)</dd>
              </div>
              <div>
                <dt>based in</dt>
                <dd>kolkata, india</dd>
              </div>
              <div>
                <dt>open to</dt>
                <dd>full-time roles + internships</dd>
              </div>
            </dl>

            <h3 className="recruiters-stack-title">stack</h3>
            <p>languages &amp; frameworks — node.js, typescript, express, nestjs</p>
            <p>databases — postgresql, mongodb, redis, cassandra</p>
            <p>tools — postman, vitest, docker, git, linux, grafana, prometheus</p>

            <h3 className="recruiters-links-title">links</h3>
            <ul className="recruiters-links">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.todo ? undefined : "_blank"}
                    rel={link.todo ? undefined : "noopener noreferrer"}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="recruiters-right">
            <h3>things i've built</h3>
            <ul className="recruiters-projects">
              {projects.map((project) => (
                <li key={project.name}>
                  <p className="recruiters-project-head">
                    <strong>{project.name}</strong> — {project.blurb}
                  </p>
                  <p className="recruiters-project-meta">
                    <a
                      href={project.href}
                      target={project.todo ? undefined : "_blank"}
                      rel={project.todo ? undefined : "noopener noreferrer"}
                    >
                      github ↗
                    </a>
                  </p>
                </li>
              ))}
            </ul>

            <p className="recruiters-closing">
              yes, i'm actually open to work. no, this isn't a bit.
              <br />
              ps: the resume is a real pdf. your ats can relax. 📄
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Recruiters;
