import { motion } from "framer-motion"
import { experience, education } from "../data/content"
import SectionHeader from "../components/SectionHeader"
import { Reveal } from "../components/Reveal"

export default function Experience() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label="Experience"
          title="Consulting, café finance, and lab infrastructure."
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
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="job-tags">
                    {job.tags.map((tag) => (
                      <span className="chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="micro-label" style={{ marginTop: "clamp(56px, 8vw, 88px)", marginBottom: "22px" }}>
            Education
          </p>
          <div className="edu-grid">
            {education.map((school) => (
              <article className="edu-card" key={school.school}>
                <div className="edu-school">
                  <h3>{school.school}</h3>
                  {school.current ? (
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 16 }}
                      style={{
                        flexShrink: 0,
                        padding: "5px 12px",
                        borderRadius: 999,
                        background: "var(--navy)",
                        color: "var(--paper)",
                        fontSize: "0.66rem",
                        fontWeight: 600,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      Current
                    </motion.span>
                  ) : null}
                </div>
                <p className="edu-degree">{school.degree}</p>
                <p className="edu-dates">{school.dates}</p>
                <p style={{ marginTop: 10, fontSize: "var(--fs-small)", color: "var(--muted)" }}>{school.note}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
