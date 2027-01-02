import { Link } from "react-router-dom"
import { projects } from "../data/content"
import SectionHeader from "../components/SectionHeader"
import { ArrowRight, ArrowUpRight } from "../components/Icons"
import { NetworkPolicy, Reporting, Notebook, Terrain } from "../components/ProjectFigures"

const figures = { aegis: NetworkPolicy, reporting: Reporting, notebook: Notebook, quasar: Terrain }

export default function Projects() {
  return (
    <section className="showcase">
      <div className="container showcase-intro">
        <SectionHeader index="04" label="Projects" wideTitle title="A few things I've built." />
      </div>
      {projects.map((project, i) => {
        const Figure = figures[project.id]
        return (
          <article key={project.id} className={project.featured ? "showcase-feature" : undefined}>
            <div className="container showcase-row">
              <div>
                <p className="showcase-label">
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {project.category}
                </p>
                <h2>{project.title}</h2>
                <p className="showcase-description">{project.description}</p>
                <p className="showcase-tools">{project.tags.join(" · ")}</p>
                <div className="showcase-links">
                  {project.caseStudy && (
                    <Link to={project.caseStudy} aria-label={`Explore case study for ${project.title}`}>
                      Explore case study <ArrowRight />
                    </Link>
                  )}
                  {project.links?.map(({ href, label }) => (
                    <a key={href} href={href} target="_blank" rel="noreferrer">
                      {label} <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
              <Figure />
            </div>
          </article>
        )
      })}
    </section>
  )
}
