import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  aegisFeature,
  homeExperience,
  homeHero,
  homeSupportingProjects,
  profile,
} from "../data/content"

function PolicyDetails() {
  const [desktop, setDesktop] = useState(() => window.matchMedia("(min-width: 861px)").matches)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(min-width: 861px)")
    const sync = () => setDesktop(media.matches)
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  return (
    <div className="home-policy">
      {!desktop && (
        <button type="button" aria-controls="policy-grid" aria-expanded={expanded}
          onClick={() => setExpanded(value => !value)}>
          {expanded ? "Hide" : "View"} firewall policy
          <span aria-hidden="true">{expanded ? "−" : "+"}</span>
        </button>
      )}
      <div id="policy-grid" className="home-table-wrap" hidden={!desktop && !expanded}>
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
  )
}

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-inner">
          <h1>{homeHero.greeting}</h1>
          <div className="home-intro">
            <p className="goal">{homeHero.goal}</p>
            <p>{homeHero.roles}</p>
          </div>
          <p className="home-hero-meta">
            {homeHero.graduation}
            <span aria-hidden="true"> · </span>
            {profile.location}
          </p>
          <div className="home-hero-actions">
            <a className="home-btn home-btn-solid" href={profile.resume} target="_blank" rel="noreferrer">
              View résumé
            </a>
            <a className="home-btn home-btn-outline" href="#featured-work">
              Explore my work
            </a>
          </div>
        </div>
      </section>

      <section className="home-feature-section" id="featured-work" aria-labelledby="aegis-heading">
        <div className="container home-feature">
          <div className="home-feature-copy">
            <p className="home-kicker">Featured project &nbsp; / &nbsp; Aegis</p>
            <h2 id="aegis-heading">{aegisFeature.title}</h2>
            <p>{aegisFeature.summary}</p>
            <p>{aegisFeature.example}</p>
            <div className="home-results">
              {aegisFeature.results.map((item) => (
                <p key={item.value}>
                  <span className="home-result-value">{item.value}</span>
                  <span className="home-result-label">{item.label}</span>
                </p>
              ))}
            </div>
            <p className="home-feature-note">{aegisFeature.ownership}</p>
            <div className="home-inline-links">
              <Link to="/projects/aegis">Explore Aegis</Link>
              <a href={aegisFeature.repo} target="_blank" rel="noreferrer">
                View on GitHub ↗
              </a>
            </div>
          </div>

          <PolicyDetails />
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
                  <p>{project.summary}</p>
                  <div className="home-inline-links">
                    {project.studies.map(({ href, label }) => (
                      <Link key={href} to={href}>{label}</Link>
                    ))}
                    {project.links?.map(({ href, label }) => (
                      <a key={href} href={href} target="_blank" rel="noreferrer">
                        {label} ↗
                      </a>
                    ))}
                  </div>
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
