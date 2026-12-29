import { aboutCopy, skillGroups, coursework } from "../data/content"
import SectionHeader from "../components/SectionHeader"
import { Reveal } from "../components/Reveal"
import { ArrowRight } from "../components/Icons"

export default function About() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          index="02"
          label="About"
          title="Pipelines, analysis, and the systems around them."
          watermark="About"
        />

        <div className="about-grid">
          <div className="about-sticky">
            <Reveal>
              <div className="about-copy">
                {aboutCopy.map((paragraph, i) => {
                  if (i === 0) {
                    const cut = paragraph.indexOf(".")
                    return (
                      <p key={i}>
                        <strong>{paragraph.slice(0, cut + 1)}</strong>
                        {paragraph.slice(cut + 1)}
                      </p>
                    )
                  }
                  return <p key={i}>{paragraph}</p>
                })}
              </div>
            </Reveal>
          </div>

          <div>
            {skillGroups.map((group, gi) => (
              <Reveal key={group.title} delay={gi * 0.08} className="skill-group">
                <h4>{group.title}</h4>
                <div className="skill-chips">
                  {group.skills.map((skill) => (
                    <span className="chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.15}>
              <p className="micro-label" style={{ marginTop: "clamp(40px, 5vw, 56px)", marginBottom: "18px" }}>
                Relevant Coursework — UT Dallas
              </p>
              <ul className="course-list">
                {coursework.map((course, i) => (
                  <li className="course-row" key={course}>
                    <span className="no">{String(i + 1).padStart(2, "0")}</span>
                    <span className="name">{course}</span>
                    <ArrowRight size={14} />
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="cert-card">
                <span className="cert-icon">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="9" r="5.5" />
                    <path d="M8.2 13.8L7 20l4-2.2L15 20l-1.2-6.2" />
                  </svg>
                </span>
                <div>
                  <h4>Comet Transfer Scholarship</h4>
                  <p>UT Dallas · after Collin College Roadmap for Information Systems &amp; Technology</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
