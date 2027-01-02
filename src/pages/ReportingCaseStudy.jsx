import { Fragment, useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import CaseStudyLayout from "../components/case-study/CaseStudyLayout"
import "../styles/reporting.css"

const stages = [
  {
    label: "Sources",
    path: "M5 5h20v22H5z M9 11h12M9 16h12M9 21h7 M26 9h3v21H9",
    title: "Choose the reporting period",
    detail: "I set the period once and loaded the inputs needed for that run.",
  },
  {
    label: "Normalize",
    path: "M4 6h10M19 6h11M4 12h21M4 20h26M4 26h26M12 20v6M22 20v6",
    title: "Make the inputs consistent",
    detail: "I standardized fields such as dates before comparing or combining records. That kept formatting differences out of the calculations.",
  },
  {
    label: "Combine",
    path: "M4 5h7q6 0 6 6v6h13M4 29h7q6 0 6-6v-6M25 12l5 5-5 5",
    title: "Bring records together",
    detail: "I combined the prepared inputs and checked which records appeared in the resulting dataset.",
  },
  {
    label: "Aggregate",
    path: "M27 6H7l11 11L7 28h20",
    title: "Calculate report values",
    detail: "I grouped records for the selected period and compared the calculated values with the reference.",
  },
  {
    label: "Export",
    path: "M6 4h16l6 6v20H6z M22 4v7h6M10 16h14M10 21h14M10 26h14M17 16v10",
    title: "Prepare the workbook",
    detail: "I exported the results to Excel and applied consistent formatting so I could inspect the report alongside the reference.",
  },
]

function Pipeline() {
  const [selected, setSelected] = useState(1)
  const stage = stages[selected]

  return (
    <div className="pipeline">
      <div className="flow" role="group" aria-label="Select a pipeline stage">
        {stages.map(({ label, path }, index) => (
          <Fragment key={label}>
            {index > 0 && <span aria-hidden="true">→</span>}
            <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <svg viewBox="0 0 34 34" aria-hidden="true"><path d={path} /></svg>
              {label}
            </button>
          </Fragment>
        ))}
      </div>
      <div className="stage" aria-live="polite" aria-atomic="true">
        <small>Stage 0{selected + 1} / 0{stages.length}</small>
        <h3>{stage.title}</h3>
        <p>{stage.detail}</p>
      </div>
    </div>
  )
}

const batches = [
  ["Cedar", "Morning", 6],
  ["Cedar", "Afternoon", 9],
  ["Willow", "Morning", 5],
  ["Willow", "Afternoon", 3],
]

const totals = [...new Set(batches.map(([branch]) => branch))].map(branch => {
  const rows = batches.filter(([name]) => name === branch)
  return [branch, rows.length, rows.reduce((sum, [, , count]) => sum + count, 0)]
})

function LibraryExample() {
  const [summary, setSummary] = useState(false)

  return (
    <div className="demo">
      <div className="demo-header">
        <small>Invented data · Week 1</small>
        <div className="switch" role="group" aria-label="Example view">
          <button type="button" aria-pressed={!summary} onClick={() => setSummary(false)}>Input</button>
          <button type="button" aria-pressed={summary} onClick={() => setSummary(true)}>Summary</button>
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <table aria-label="Fictional library checkouts">
          <thead>
            <tr>
              <th scope="col">Branch</th>
              <th scope="col">{summary ? "Rows" : "Batch"}</th>
              <th scope="col">Checkouts</th>
            </tr>
          </thead>
          <tbody>
            {(summary ? totals : batches).map(([branch, batch, count]) => (
              <tr key={branch + batch}>
                <td>{branch}</td>
                <td>{batch}</td>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="explanation">
          {summary ? (
            <><strong>Cedar recorded 15 checkouts.</strong> Adding 6 and 9 gives the total. Counting the rows gives the number of batches.</>
          ) : "Both branches recorded two batches. Did they lend the same number of books?"}
        </p>
      </div>
    </div>
  )
}

export default function ReportingCaseStudy() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" })
  }, [hash])

  return (
    <CaseStudyLayout
      className="reporting-study"
      kicker="Data engineering  /  Learning project"
      title="Automating a recurring report."
      lead="My supervisor gave me a finished report and a challenge. Could I figure out how it was built and reproduce the calculations in Python?"
      actions={
        <>
          <a href="#pipeline">Pipeline walkthrough</a>
          <a href="#example">Try the example</a>
          <a href="#validation">Validation</a>
        </>
      }
    >
      <aside aria-label="Project overview">
        <div className="wrap">
          <small>Project overview</small>
          <div className="stats">
            <div><span className="big">Python</span>Parameterized notebook</div>
            <div><span className="big">Excel</span>Formatted workbook</div>
            <div><span className="big">Reviewed</span>By my supervisor</div>
          </div>
          <div className="tools">Jupyter &nbsp; · &nbsp; pandas &nbsp; · &nbsp; openpyxl</div>
        </div>
      </aside>
      <section id="pipeline">
        <h2>Working backward from the report</h2>
        <p>The workbook showed the results, but it didn’t spell out every calculation. I had to work out what each value represented, test my assumptions and trace differences back to the inputs.</p>
        <p>I made the reporting period a notebook parameter so I could change it without rewriting the calculations.</p>
        <Pipeline />
      </section>
      <section id="example">
        <div className="label">Synthetic example &nbsp; / &nbsp; Library checkouts</div>
        <h2>Do two rows mean two checkouts?</h2>
        <p>Each row in this fictional library log records a batch of checkouts. Switch to the summary to see how counting rows and adding the values answer different questions.</p>
        <LibraryExample />
        <p className="fine">I created this example from scratch. Its fields, numbers and rules are fictional.</p>
      </section>
      <section id="validation">
        <h2>How I checked my work</h2>
        <div className="step">
          <span className="num">01</span>
          <p><b>Compare the calculations.</b> I used Python to compare the generated values with the reference report and flag differences for investigation.</p>
        </div>
        <div className="step">
          <span className="num">02</span>
          <p><b>Inspect the workbook.</b> I checked the exported results in Excel. I used openpyxl to format dates, set column widths and add filters.</p>
        </div>
        <div className="step">
          <span className="num">03</span>
          <p><b>Review the differences.</b> I checked where the generated output diverged from the reference. I couldn't confirm the cause of every difference. My supervisor reviewed and accepted the notebook as a learning exercise.</p>
        </div>
      </section>
      <section>
        <h2>What I learned</h2>
        <p>I was still learning Python while trying to reverse-engineer someone else’s work. The hardest part was deciding what to check when two results disagreed.</p>
        <p>The most rewarding moments came when I could explain a difference and see how changing one assumption affected the report.</p>
      </section>
      <section>
        <h2>Ownership and confidentiality</h2>
        <p>I built the notebook, investigated the calculations and checked the output. I occasionally used Cursor for troubleshooting when I got stuck.</p>
        <p className="fine">The original workbook, source data, internal reporting rules and client details remain private. This walkthrough illustrates the approach.</p>
        <p className="case-study-back"><Link to="/projects">← Back to Projects</Link></p>
      </section>
    </CaseStudyLayout>
  )
}
