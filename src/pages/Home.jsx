import { Link } from "react-router-dom"
import {
  aegisFeature,
  homeExperience,
  homeHero,
  homeSupportingProjects,
  profile,
} from "../data/content"

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-inner">
          <h1>{homeHero.positioning}</h1>
          <p className="home-hero-meta">
            {homeHero.education}
            <span aria-hidden="true"> · </span>
            {homeHero.graduation}
            <span aria-hidden="true"> · </span>
            {profile.location}
          </p>
          <div className="home-hero-actions">
            <a className="home-btn home-btn-solid" href={profile.resume} target="_blank" rel="noreferrer">
              View Resume
            </a>
            <a className="home-btn home-btn-outline" href="#featured-work">
              Explore My Work
            </a>
          </div>
        </div>
      </section>

      <section className="home-feature-section" id="featured-work" aria-labelledby="aegis-heading">
        <div className="container home-feature">
          <div className="home-feature-copy">
            <p className="home-kicker">Featured project</p>
            <h2 id="aegis-heading">{aegisFeature.title}</h2>
            <p>{aegisFeature.summary}</p>
            <div className="home-results">
              {aegisFeature.results.map((item) => (
                <p key={item.value}>
                  <span className="home-result-value">{item.value}</span>
                  <span className="home-result-label">{item.label}</span>
                </p>
              ))}
            </div>
            <div className="home-inline-links">
              <Link to="/projects/aegis">View Case Study</Link>
              <a href={aegisFeature.repo} target="_blank" rel="noreferrer">
                View on GitHub
              </a>
            </div>
          </div>

          <div className="home-table-wrap">
            <table className="policy-table">
              <caption>{aegisFeature.tableCaption}</caption>
              <thead>
                <tr>
                  <th scope="col">From</th>
                  <th scope="col">To</th>
                  <th scope="col">New TCP/443 connection</th>
                </tr>
              </thead>
              <tbody>
                {aegisFeature.policy.map((row) => (
                  <tr
                    key={`${row.from}-${row.to}`}
                    className={row.verdict === "Allow" ? "policy-allow" : "policy-deny"}
                  >
                    <td>{row.from}</td>
                    <td>{row.to}</td>
                    <td>{row.verdict}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="home-feature-note">{aegisFeature.tableNote}</p>
            <p className="home-feature-note">{aegisFeature.returnTraffic}</p>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="supporting-heading">
        <div className="container">
          <h2 id="supporting-heading">More projects</h2>
          <div className="home-rows">
            {homeSupportingProjects.map((project) => (
              <article className="home-row" key={project.id}>
                <div>
                  <h3>{project.title}</h3>
                  <p className="home-tags">{project.tags.join(" · ")}</p>
                </div>
                <div>
                  {project.statements.map((statement) => (
                    <p key={statement}>{statement}</p>
                  ))}
                  {project.caseStudy || project.links.length ? (
                    <div className="home-inline-links">
                      {project.caseStudy ? (
                        <Link to={project.caseStudy}>View analytics case study</Link>
                      ) : null}
                      {project.links.map((item) => (
                        <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                          {item.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="experience-heading">
        <div className="container">
          <h2 id="experience-heading">Experience</h2>
          <div className="home-rows">
            {homeExperience.map((job) => (
              <article className="home-row" key={job.role}>
                <div>
                  <h3>{job.role}</h3>
                  <p className="home-tags">{job.meta}</p>
                </div>
                <p>{job.summary}</p>
              </article>
            ))}
          </div>
          <p className="home-more">
            <Link to="/experience">View experience details</Link>
          </p>
        </div>
      </section>
    </>
  )
}
