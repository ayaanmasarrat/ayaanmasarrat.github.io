import { useEffect, useState } from "react"
import { Link, Navigate, useLocation } from "react-router-dom"
import CaseStudyLayout from "../components/case-study/CaseStudyLayout"
import "../styles/reporting.css"
import "../styles/notebook.css"

// Each row is a week. Columns represent three fictional branches.
const records = {
  April: [[18,10,12],[9,11,8],[13,15,21],[10,9,8],[5,4,3]],
  May: [[8,12,11],[21,14,16],[16,19,9],[18,17,20],[3,7,4]],
  June: [[19,8,10],[12,14,12],[10,9,11],[16,13,14],[4,5,6]]
}

const months = Object.keys(records)
const sum = values => values.reduce((total, value) => total + value, 0)

function Month({ id, label, value, onChange }) {
  return (
    <label className="setting">
      month =
      <select id={id} aria-label={label} value={value} onChange={event => onChange(event.target.value)}>
        {months.map(month => <option key={month}>{month}</option>)}
      </select>
    </label>
  )
}

function Chart({ id, title, month, labels, values, color }) {
  const step = 260 / labels.length
  const description = labels.map((label, i) => label + " " + values[i]).join(", ")
  return (
    <div className="output">
      <h3>{title}</h3>
      <svg id={id} viewBox="0 0 260 154" role="img" aria-label={month + " visits. " + description}>
        <path d="M0 120H260" stroke="#839aba" />
        {labels.map((label, i) => {
          const height = values[i] * 1.22
          return (
            <g key={label} transform={`translate(${step * (i + 0.5)} 0)`} textAnchor="middle">
              <rect x={-step * 0.26} width={step * 0.52} rx="2" fill={color} height={height} y={120 - height} />
              <text y="145">{label}</text>
              <text className="value" y={109 - height}>{values[i]}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function NotebookDemo() {
  const [shared, setShared] = useState(false)
  const [left, setLeft] = useState(months[0])
  const [right, setRight] = useState(months[0])
  const [last, setLast] = useState(months[0])
  const [both, setBoth] = useState(months[0])
  const a = shared ? both : left
  const b = shared ? both : right
  const weeks = records[a].map(sum)
  const branches = records[b][0].map((_, i) => sum(records[b].map(row => row[i])))
  const total = sum(weeks)
  const [heading, detail] = shared
    ? ["One setting, two charts.", `Both charts show the same ${total} visits in ${a}. Change the shared month to update them together.`]
    : a !== b
      ? ["Different months.", `The weekly chart shows ${total} visits in ${a}. The branch chart shows ${sum(branches)} in ${b}. Select After to apply ${last} to both.`]
      : ["Two separate settings.", `Both charts show ${total} visits in ${a}. Change one month and the other chart will stay in ${a}.`]

  return (
    <div className="lab">
      <div className="toolbar">
        <small>Notebook settings</small>
        <div className="modes" role="group" aria-label="Notebook organization">
          <button id="before" aria-pressed={!shared} onClick={() => setShared(false)}>Before</button>
          <button id="after" aria-pressed={shared} onClick={() => {
            if (!shared) setBoth(last)
            setShared(true)
          }}>After</button>
        </div>
      </div>
      <div className="canvas">
        {shared ? (
          <div className="shared">
            <Month id="both" label="Month for both charts" value={both} onChange={setBoth} />
          </div>
        ) : (
          <div className="pair">
            <Month id="left" label="Month for visits by week" value={left} onChange={month => {
              setLeft(month)
              setLast(month)
            }} />
            <Month id="right" label="Month for visits by branch" value={right} onChange={month => {
              setRight(month)
              setLast(month)
            }} />
          </div>
        )}
        <svg className="wires" aria-hidden="true" viewBox="0 0 400 40" preserveAspectRatio="none">
          <path vectorEffect="non-scaling-stroke" d={shared
            ? "M200 0v10q0 9-9 9h-85q-9 0-9 9v12M200 10q0 9 9 9h85q9 0 9 9v12"
            : "M97 0v40M303 0v40"} />
          <path d="M93 34l4 5 4-5m198 0 4 5 4-5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="pair">
          <Chart id="weekly" title="Visits by week" month={a} labels={["W1","W2","W3","W4","W5"]} values={weeks} color="#93e4d5" />
          <Chart id="branches" title="Visits by branch" month={b} labels={["East","West","North"]} values={branches} color="#b4ceee" />
        </div>
      </div>
      <div className="readout" role="status" aria-atomic="true"><strong>{heading}</strong> {detail}</div>
    </div>
  )
}

export default function ClientAnalyticsCaseStudy() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" })
  }, [hash])

  if (hash === "#weekly-report") return <Navigate to="/projects/reporting" replace />
  if (hash === "#individual-analysis") return <Navigate to="/projects/client-analytics" replace />

  return (
    <CaseStudyLayout
      className="reporting-study notebook-study"
      kicker="Data analytics  /  Jupyter"
      title="Bringing the notebooks together."
      lead="My supervisor handed me several Jupyter notebooks with overlapping code. Could I turn them into one notebook that someone else could pick up and follow?"
      actions={
        <>
          <a href="#example">Before and after</a>
          <a href="#approach">My approach</a>
          <a href="#validation">Validation</a>
        </>
      }
    >
      <aside aria-label="Project overview"><div className="wrap">
        <div className="overview">
          <div><small>Project overview</small>
          <h2>One notebook for the team</h2>
          <p>I reorganized the lead data scientist’s existing analysis. My supervisor reviewed and accepted the notebook, then presented it to the client.</p></div>
          <svg viewBox="0 0 300 156" role="img" aria-label="Illustration of overlapping notebooks feeding one ordered sequence of cells">
            <defs><g id="notebook-page" strokeWidth="1.3"><rect x="1" y="1" width="67" height="39" rx="3" fill="#102143" stroke="#9fbedf"/><path d="M12 11h33m-33 8h45" stroke="#adc9eb"/><path d="M12 28h25" stroke="currentColor" strokeWidth="3"/></g></defs>
            <g fill="none" stroke="#9cbce3" strokeWidth="1.4"><path d="M68 25h35q15 0 15 15v76q0 15-15 15H68M68 78H180m-7-7 7 7-7 7"/></g>
            <use href="#notebook-page" y="4" color="#93e4d5"/><use href="#notebook-page" y="57" color="#b4ceee"/><use href="#notebook-page" y="110" color="#f5bf86"/>
            <circle cx="118" cy="78" r="4" fill="#93e4d5"/>
            <rect x="193" y="4" width="103" height="147" rx="5" fill="#0e2143" stroke="#93e4d5" strokeWidth="1.5"/>
            <path d="M209 22h32" stroke="#93e4d5" strokeWidth="4"/><path d="M209 66h32" stroke="#b4ceee" strokeWidth="4"/><path d="M209 110h32" stroke="#f5bf86" strokeWidth="4"/>
            <path d="M209 32h70m-70 8h49m-49 8h60M209 76h70m-70 8h54m-54 8h63M209 120h70m-70 8h49m-49 8h60" stroke="#b4ceee" strokeWidth="1.7"/>
          </svg>
        </div>
        <div className="tools">Python &nbsp; · &nbsp; Jupyter &nbsp; · &nbsp; pandas</div>
      </div></aside>
      <section id="example">
        <div className="label">Synthetic example &nbsp; / &nbsp; Library visits</div>
        <h2>What happens when the dates change?</h2>
        <p>Imagine two charts that describe the same library visits. Each has its own month setting. Change the month above one chart, then choose <b>After</b> to try a shared setting.</p>
        <NotebookDemo />
        <p className="fine">I made up the library records and charts for this demonstration. They illustrate how a shared setting works without showing any client material.</p>
      </section>
      <section id="approach">
        <h2>Reading the code before moving it</h2>
        <p>In Jupyter, a cell can create a table that another cell uses much later. Two blocks of code can look almost identical and still produce different inputs for the next step.</p>
        <div className="step"><span className="num">01</span><p><b>Trace the dependencies.</b> I looked at what each section needed and where its output went. That helped me decide which steps belonged together.</p></div>
        <div className="step"><span className="num">02</span><p><b>Put the steps in order.</b> I started with loading and preparing the data, then grouped the exploratory charts and the later analysis into sections. I kept the existing calculations and cleaned up the formatting.</p></div>
        <div className="step"><span className="num">03</span><p><b>Make settings easy to find.</b> My supervisor suggested moving parameters to the top of each section. That gave the next reader a place to start before working through the calculations.</p></div>
      </section>
      <section id="validation">
        <h2>What I could verify</h2>
        <p>I ran the data preparation cells and inspected the tables they produced as I revised the notebook. Some inputs for the later analysis weren’t available to me, so I couldn’t run the entire notebook myself.</p>
        <p>My supervisor had the remaining inputs and reviewed the full workflow. His final feedback focused on the layout.</p>
      </section>
      <section>
        <h2>What I learned</h2>
        <p>I wrote very little new code on this project. The hard part was understanding someone else’s work well enough to move it around. I learned to ask two questions before moving a cell. What needs to run first? What will use its output later?</p>
      </section>
      <section>
        <h2>Ownership and confidentiality</h2>
        <p>The lead data scientist wrote most of the original analysis. I consolidated the notebooks, tested the preparation steps and used Cursor to cross-check my work.</p>
        <p className="fine">The original notebooks, client identity, records and findings remain private.</p>
      </section>
      <div className="wrap case-study-actions">
        <Link to="/projects">← Back to Projects</Link>
        <Link to="/projects/reporting">Reporting automation →</Link>
      </div>
    </CaseStudyLayout>
  )
}
