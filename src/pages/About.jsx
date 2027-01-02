import { Link } from "react-router-dom"
import { aboutCopy, coursework, lookingAhead, outsideWork, toolkit } from "../data/content"
import SectionHeader from "../components/SectionHeader"
import { ArrowRight } from "../components/Icons"

function Paragraphs({ copy }) {
  return <div className="about-copy">{copy.map((text) => <p key={text}>{text}</p>)}</div>
}

export default function About() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader index="02" label="About" title="It started with building PCs." watermark="About" />

        <div className="about-grid">
          <Paragraphs copy={aboutCopy} />
          <section className="about-education">
            <h2 className="micro-label">Education</h2>
            <h3>The University of Texas at Dallas</h3>
            <p>Computer Information Systems &amp; Technology</p>
            <p>2025 – December 2027 (expected)</p>
            <p className="about-award">Comet Transfer Scholarship</p>
            <details>
              <summary>Relevant coursework at UT Dallas</summary>
              <ul>{coursework.map((course) => <li key={course}>{course}</li>)}</ul>
            </details>
          </section>
        </div>

        <section className="about-block">
          <h2>Technical toolkit</h2>
          <p className="about-languages">Programming languages: Python, SQL, R and C</p>
          <div className="about-tools">
            {toolkit.map(({ title, work, tools, href, label }, index) => (
              <section key={title}>
                <h3><span aria-hidden="true">0{index + 1}</span>{title}</h3>
                <p>{work}</p>
                <p className="about-skills">{tools}</p>
                <Link to={href}>{label}<ArrowRight size={16} /></Link>
              </section>
            ))}
          </div>
        </section>

        <section className="about-block about-note">
          <h2>Looking ahead</h2>
          <Paragraphs copy={lookingAhead} />
        </section>

        <section className="about-block about-note">
          <h2>Outside of work</h2>
          <Paragraphs copy={outsideWork} />
        </section>
      </div>
    </section>
  )
}
