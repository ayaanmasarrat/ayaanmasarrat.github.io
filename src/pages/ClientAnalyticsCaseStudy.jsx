import { Link } from "react-router-dom"
import CaseStudyLayout from "../components/case-study/CaseStudyLayout"
import CaseStudySection from "../components/case-study/CaseStudySection"

export default function ClientAnalyticsCaseStudy() {
  return (
    <CaseStudyLayout
      kicker="Consulting · Jul–Aug 2026"
      title="Client Analytics Pipelines"
      headline="One weekly report from two incompatible schemas"
      lead="The client’s weekly engagement report required manual work every time new records arrived. As a data science consultant at TWSS Gaming LLC, I rebuilt the report as a parameterized Python pipeline and prepared a separate dataset for individual-level analysis."
    >
      <CaseStudySection id="weekly-report" title="Making the report repeatable">
        <p className="case-study-copy">
          The two sources organized their records differently. I mapped both formats
          into a common structure so the same reporting logic could handle records
          from either source. With that transformation in the pipeline, each weekly
          run could reuse the same steps.
        </p>
      </CaseStudySection>

      <CaseStudySection id="individual-analysis" title="Matching individuals with similar profiles">
        <p className="case-study-copy">
          I combined demographic and activity data in Python to produce one
          record per person per day. That structure kept activity tied to the day
          it occurred and brought the sources together for analysis.
        </p>
        <p className="case-study-copy">
          I implemented propensity-score matching with scikit-learn. The method
          estimates how likely an individual is to belong to a group based on observed
          characteristics, then pairs individuals with similar scores across groups.
          Unmeasured differences can still affect the comparison.
        </p>
        <p className="case-study-note">
          The client’s identity, source records and findings are confidential.
        </p>
        <p className="case-study-back">
          <Link to="/projects">Back to projects</Link>
        </p>
      </CaseStudySection>
    </CaseStudyLayout>
  )
}
