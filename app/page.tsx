import {
  earlierExperience,
  education,
  experience,
  projects,
  recognition,
  site,
  skills,
} from "@/lib/content";

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-label="Introduction">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Neuro AI / BCI · Machine learning research</p>
            <h1>{site.name}</h1>
            <p className="hero-role">{site.role}</p>
            <p className="hero-summary">{site.summary}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`mailto:${site.email}`}>
                Email
              </a>
              <a className="btn" href={site.github} rel="me">
                GitHub
              </a>
              <a className="btn" href={site.linkedin} rel="me">
                LinkedIn
              </a>
            </div>
          </div>
          <aside className="hero-aside" aria-label="Contact details">
            <dl>
              <div>
                <dt>Based in</dt>
                <dd>{site.location}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={site.github}>Abhijit-Kadalli</a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a href={site.linkedin}>abhijitkadalli</a>
                </dd>
              </div>
              <div className="print-only">
                <dt>Phone</dt>
                <dd>+91 9049775722</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">01</p>
            <h2>Experience</h2>
          </header>

          <ol className="timeline">
            {experience.map((role) => (
              <li key={role.title} className="timeline-item">
                <div className="timeline-meta">
                  <p className="mono">{role.dates}</p>
                  <p className="muted">{role.location}</p>
                </div>
                <div className="timeline-body">
                  <h3>{role.title}</h3>
                  <p className="org">{role.org}</p>
                  <ul>
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="tags">
                    {role.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="earlier">
            <h3>Earlier experience</h3>
            <ul>
              {earlierExperience.map((item) => (
                <li key={item.title}>
                  <div>
                    <p className="earlier-title">{item.title}</p>
                    <p className="muted">{item.detail}</p>
                  </div>
                  <p className="mono">{item.dates}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">02</p>
            <h2>Selected work</h2>
          </header>
          <ul className="project-list">
            {projects.map((project) => (
              <li key={project.href}>
                <a href={project.href} className="project-row">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                  <p className="mono project-lang">{project.language}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">03</p>
            <h2>Technical skills</h2>
          </header>
          <div className="skills">
            {skills.map((group) => (
              <div key={group.label} className="skill-group">
                <h3>{group.label}</h3>
                <p>{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section">
        <div className="wrap split">
          <div>
            <header className="section-head">
              <p className="kicker">04</p>
              <h2>Education</h2>
            </header>
            <article className="plain-block">
              <p className="mono">{education.dates}</p>
              <h3>{education.school}</h3>
              <p>
                {education.credential}
                <span className="muted">
                  {" "}
                  · {education.detail} · {education.location}
                </span>
              </p>
            </article>
          </div>
          <div>
            <header className="section-head">
              <p className="kicker">05</p>
              <h2>Recognition</h2>
            </header>
            <article className="plain-block">
              <p className="mono">{recognition.year}</p>
              <h3>{recognition.title}</h3>
              <p className="muted">{recognition.detail}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className="section section-contact">
        <div className="wrap">
          <header className="section-head">
            <p className="kicker">06</p>
            <h2>Contact</h2>
          </header>
          <p className="contact-lead">{site.availability}</p>
          <ul className="contact-list">
            <li>
              <span className="mono">Email</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <span className="mono">GitHub</span>
              <a href={site.github}>github.com/Abhijit-Kadalli</a>
            </li>
            <li>
              <span className="mono">LinkedIn</span>
              <a href={site.linkedin}>linkedin.com/in/abhijitkadalli</a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
