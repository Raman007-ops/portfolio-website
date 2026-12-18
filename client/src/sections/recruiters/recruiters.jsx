
import "./recruiters.css";

function Recruiters() {
  const quickFacts = [
    ["role", "Backend Developer (Fresher, B.Tech CS '26)"],
    ["based in", "Kolkata, India"],
    [
      "stack",
      "Node.js · TypeScript · Express · NestJS · PostgreSQL · MongoDB · Redis",
    ],
    ["open to", "Full-time roles + Internships"],
  ];

  const projects = [
    {
      name: "ProjectFlow",
      description:
        "A multi-tenant project management SaaS. I built the entire backend, including authentication, organizations, tasks, comments, invites, and real-time notifications.",
      link: "https://github.com/Raman007-ops/project_manageent-saas",
    },
    {
      name: "SecureBrowserGuard",
      description:
        "A browser extension that detects suspicious and malicious links before you click them.",
      link: "https://github.com/Raman007-ops/phishing-detection-Extension",
    },
    {
      name: "RetailOS",
      description:
        "A multi-tenant SaaS for retail inventory and order management.",
      link: "https://github.com/Raman007-ops/retailos-saas",
    },
  ];

  return (
    <section id="recruiters" className="section section-dark">
      <div className="container">

        {/* Header */}
        <div className="recruiters-header">
          <h2 className="recruiters-heading">
            Are you a recruiter? 👀
          </h2>

          <p className="recruiters-intro">
            Hi!! Skip the scroll. Here's everything you need.
          </p>
        </div>

        {/* Quick Facts */}
        <div className="recruiters-quick-facts">
          <ul>
            {quickFacts.map(([label, value]) => (
              <li key={label}>
                <strong>{label}:</strong> {value}
              </li>
            ))}
          </ul>
        </div>

        {/* Important Links */}
        <div className="recruiters-links">
          <div className="link-row">
            <a
              href="https://drive.google.com/file/d/1example/resume"
              className="recruiters-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume ↗
            </a>

            <a
              href="https://github.com/Raman007-ops"
              className="recruiters-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/ramanpatra"
              className="recruiters-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:raman007@example.com"
              className="recruiters-link"
            >
              Email Me ↗
            </a>
          </div>
        </div>

        {/* Projects */}
        <div className="recruiters-projects">
          <h3>Things I've Built</h3>

          <ul>
            {projects.map((project) => (
              <li key={project.name}>
                <strong>{project.name}:</strong>{" "}
                {project.description}{" "}

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Closing Message */}
        <div className="recruiters-closing">
          <p>
            &gt; Yes, I'm actually open to work. No, this isn't a bit.
          </p>

          <p>
            &gt; PS: The resume is a real PDF. Your ATS can relax. 📄
          </p>
        </div>

      </div>
    </section>
  );
}

export default Recruiters;
