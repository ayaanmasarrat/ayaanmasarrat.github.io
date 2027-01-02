import { experience } from "../data/content"
import SectionHeader from "../components/SectionHeader"
import { Reveal } from "../components/Reveal"

export default function Experience() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label="Experience"
          title="What I'm working on these days."
          wideTitle
          watermark="Work"
        />

        <div className="timeline" style={{ marginTop: "clamp(44px, 6vw, 68px)" }}>
          {experience.map((job, i) => (
            <Reveal key={job.role} delay={i * 0.06}>
              <article className="job">
                <p className="job-period">
                  {job.period}
                  <span>{job.type}</span>
                </p>

                <div>
                  <div className="job-title">
                    <h3>{job.role}</h3>
                  </div>
                  <p className="job-company">
                    <b>{job.company}</b> · {job.location}
                  </p>
                  <ul className="job-points">
                    {job.points.map((point) => (
                      <li key={point}>
                        {point.split("**").map((part, index) =>
                          index % 2 ? <strong key={index}>{part}</strong> : part
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="job-tags">{job.tags.join(" · ")}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
