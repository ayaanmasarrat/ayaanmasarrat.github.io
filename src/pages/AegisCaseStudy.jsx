import { Link } from "react-router-dom"
import CaseStudyLayout from "../components/case-study/CaseStudyLayout"
import CaseStudySection from "../components/case-study/CaseStudySection"
import EvidenceResults from "../components/case-study/EvidenceResults"
import CaseStudyLinks from "../components/case-study/CaseStudyLinks"
import AegisTopology from "../components/aegis/AegisTopology"
import AegisAnalyzerFlow from "../components/aegis/AegisAnalyzerFlow"
import { aegisCaseStudy as study } from "../data/aegisCaseStudy"

export default function AegisCaseStudy() {
  return (
    <CaseStudyLayout
      className="aegis-study"
      kicker={study.kicker}
      title={study.title}
      headline={study.headline}
      lead={study.intro}
      actions={
        <>
          <a href={study.repo} target="_blank" rel="noreferrer">
            View on GitHub
          </a>
          <a href="#architecture">Network architecture</a>
          <a href="#engineering">Engineering</a>
          <a href="#validation">Validation</a>
        </>
      }
    >
      <CaseStudySection id="overview" title="Lab results">
        <p className="case-study-copy">{study.ownershipLead}</p>
        <EvidenceResults
          primary={study.primaryResults}
          supporting={study.supportingResults}
          note={study.resultsNote}
        />
      </CaseStudySection>

      <CaseStudySection id="architecture" title="Network architecture">
        <p className="case-study-copy">{study.topologyIntro}</p>
        <AegisTopology zones={study.zones} />
        <div className="case-study-table-wrap">
          <table className="case-study-table">
            <caption>{study.policyCaption}</caption>
            <thead>
              <tr>
                <th scope="col">From</th>
                <th scope="col">To</th>
                <th scope="col">New TCP/443 connection</th>
              </tr>
            </thead>
            <tbody>
              {study.policy.map((row) => (
                <tr
                  key={`${row.from}-${row.to}`}
                  className={row.verdict === "Allow" ? "policy-allow" : undefined}
                >
                  <td>{row.from}</td>
                  <td>{row.to}</td>
                  <td>{row.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {study.policyNotes.map((note) => (
          <p className="case-study-note" key={note}>
            {note}
          </p>
        ))}
      </CaseStudySection>

      <CaseStudySection id="engineering" title="Engineering">
        <p className="case-study-copy">{study.analyzerIntro}</p>
        <AegisAnalyzerFlow />
        <h3>Offline mutation test</h3>
        <p className="case-study-copy">{study.mutation.summary}</p>
        <ul className="case-study-compare">
          <li>{study.mutation.approved}</li>
          <li>{study.mutation.weakened}</li>
        </ul>
        <p className="case-study-copy">{study.spoofScope}</p>
      </CaseStudySection>

      <CaseStudySection id="validation" title="Validation">
        <p className="case-study-copy">{study.validationIntro}</p>
        <p className="case-study-copy">{study.scenarioBreakdown}</p>
        <p className="case-study-copy">{study.firstRun}</p>
        <p className="case-study-copy">{study.structural}</p>
        <p className="case-study-copy">{study.methodology}</p>
        <h3>Limitations</h3>
        <ul className="case-study-list">
          {study.limitations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection id="lessons" title="What I learned">
        <p className="case-study-copy">{study.setup}</p>
        <p className="case-study-copy">{study.takeaway}</p>
      </CaseStudySection>

      <CaseStudySection id="ownership" title="Ownership and resources">
        <p className="case-study-copy">{study.ownership}</p>
        <p className="case-study-copy">{study.aiWorkflow}</p>
        <h3>Documentation and source</h3>
        <CaseStudyLinks items={study.resources} />
        <p className="case-study-back">
          <Link to="/projects">Back to Projects</Link>
        </p>
      </CaseStudySection>
    </CaseStudyLayout>
  )
}
