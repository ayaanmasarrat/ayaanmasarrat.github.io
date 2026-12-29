import { Link } from "react-router-dom"
import { projects } from "../data/content"
import SectionHeader from "../components/SectionHeader"
import { Reveal } from "../components/Reveal"
import { ArrowUpRight } from "../components/Icons"

export default function Projects() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          index="04"
          label="Projects"
          title="Security, data engineering & analytics."
          lead="Start with the Aegis lab for firewall test results or Client Analytics Pipelines for a walkthrough of my consulting work."
          watermark="Builds"
        />

        <div className="projects-grid" style={{ marginTop: "clamp(48px, 6vw, 72px)" }}>
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.08} className={project.featured ? "featured-wrap" : undefined}>
              <article className={`project-card${project.featured ? " featured" : ""}`}>
                <div className="project-top">
                  <span>{`№ ${project.index}`}</span>
                  <span className="year">{project.year}</span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-foot">
                  {project.caseStudy ? (
                    <Link to={project.caseStudy} className="project-link" aria-label={`View Case Study for ${project.title}`}>
                      View Case Study
                    </Link>
                  ) : null}
                  {project.links?.length ? (
                    project.links.map((item) => (
                      <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="project-link">
                        {item.label}
                        <ArrowUpRight size={14} />
                      </a>
                    ))
                  ) : project.caseStudy ? null : (
                    <span className="project-link muted">{project.unpublishedLabel}</span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
