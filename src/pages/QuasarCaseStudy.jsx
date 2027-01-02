import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import CaseStudyLayout from "../components/case-study/CaseStudyLayout"
import "../styles/reporting.css"
import "../styles/quasar.css"

// Illustrative surfaces only. Neither view uses county measurements.
const range = n => Array.from({ length: n }, (_, i) => i)
const points = coordinates => coordinates.map(([x, y]) => x.toFixed(1) + "," + y.toFixed(1)).join(" ")

function project(x, y) {
  const peak = (u, v, r) => Math.exp(-((x-u)**2 + (y-v)**2) / r)
  const z = 94 * peak(.35,.38,.045) + 58 * peak(.78,.5,.038) + 40 * peak(.54,.82,.03)
  return [175 + 158 * (x-y), 91 + 69 * (x+y) - z]
}

function Landscape() {
  const [x, y] = project(.35, .38)
  return (
    <g fill="none">
      {range(37).map(i => (
        <g key={i}>
          <polyline points={points(range(61).map(j => project(j/60, i/36)))}
            stroke={i % 6 ? "#82aede" : "#93e4d5"} strokeWidth={i % 6 ? .76 : 1.55} />
          <polyline points={points(range(61).map(j => project(i/36, j/60)))}
            stroke="#a2ceed88" strokeWidth=".6" />
        </g>
      ))}
      <path d={`M${x} ${y}l27-28h68`} stroke="white" strokeWidth="1.2" />
      <circle cx={x} cy={y} r="4" fill="#93e4d5" />
      <text x={x+30} y={y-35} fontSize="13" fill="white">Elevation</text>
    </g>
  )
}

const contours = range(36).map(i => {
  const line = range(161).map(j => {
    const t = j * Math.PI / 80
    const r = (10 + i*7) * (1 + .14*Math.sin(3*t + .08*i) + .09*Math.sin(5*t - .12*i))
    return [110 + 1.12*r*Math.cos(t), 115 + .87*r*Math.sin(t)]
  })
  return <polygon key={i} points={points(line)} fill="none"
    stroke={i % 5 ? "#91bad877" : "#93e4d5"} strokeWidth={i % 5 ? .8 : 1.25} />
})

const stages = [
 ['Request a map area','As the user browsed the map, the browser asked the Vercel API for parcels in a selected grid cell. The API authenticated the request to LinuxONE. The credentials stayed on the server.'],
 ['Look up the parcels on LinuxONE','The Python service on LinuxONE used the grid cell ID to find parcel boundaries in SQLite. It read the inventory in pages of up to 100 parcels, so the app could retrieve just the area in view.'],
 ['Draw the map','Vercel relayed each page back to the browser. The dashboard drew the parcel boundaries and displayed exposure information when the results matched the parcel inventory and selected forecast window.']
]

function Bridge() {
  const [stage, setStage] = useState(0)
  return (
    <div className="bridge">
      <div className="toolbar"><small>Follow the data</small>
        <div className="modes" role="group" aria-label="Data flow">
          {["Request", "Lookup", "Display"].map((label, index) => (
            <button key={label} aria-pressed={stage === index} onClick={() => setStage(index)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="systems" aria-hidden="true">
        <div className={stage === 2 ? "active" : undefined}><svg viewBox="0 0 144 100">
          <rect x="14" y="12" width="116" height="75" rx="5"/><path d="M14 27h116M23 20h2m6 0h2m6 0h2"/>
          <path opacity=".55" d="M39 27v60m0-44 34 9 10-25M54 87l9-18 42 11 6-18 19 5M14 60l25 5m55-38 13 23 23-8"/>
          <path fill="currentColor" fillOpacity=".2" d="M73 52l17-8 17 6-6 18-11 8-27-7z"/>
          <circle cx="85" cy="60" r="3" fill="currentColor"/>
        </svg>Browser</div>
        <span>{stage === 2 ? "←" : "→"}</span>
        <div className={stage === 0 ? "active" : undefined}><svg viewBox="0 0 144 100">
          <path d="M22 49l50-26 50 26-50 26z" fill="currentColor" fillOpacity=".1"/>
          <path d="M22 60l50 26 50-26M22 38l50-26 50 26"/>
          <path d="M60 47l-6 5 6 4m24-9 6 5-6 4M76 43l-8 17"/>
        </svg>Vercel API</div>
        <span>{stage === 2 ? "←" : "→"}</span>
        <div className={stage === 1 ? "active" : undefined}><svg viewBox="0 0 144 100">
          <path d="M36 19l24-10h48v71L84 91H36zM36 19h48v72m0-72 24-10" fill="currentColor" fillOpacity=".08"/>
          <path d="M43 29h34M43 36h34M43 43h34M43 50h34M43 57h34M43 64h34M43 71h34M43 78h34M93 25v50m7-53v50"/>
        </svg>IBM LinuxONE</div>
      </div>
      <div className="readout" role="status" aria-atomic="true"><h3>{stages[stage][0]}</h3><p>{stages[stage][1]}</p></div>
    </div>
  )
}

function TerrainCheck() {
  const [unit, setUnit] = useState("meters")
  const original = unit === "m"
  const revised = original || unit === "meters"
  const message = original
    ? ["Both accept m.", "The shorthand already worked. Keeping it preserves compatibility with earlier files."]
    : revised
      ? ["Only the revised check accepts meters.", "The spelling changed, but the measurement is still in meters. The number can stay as it is."]
      : ["Both reject ft.", "Feet use a different scale. Relabeling the number as meters would change the meaning of the elevation."]
  return (
    <div className={revised ? "lab" : "lab invalid"}>
      <div className="toolbar"><small>Terrain unit label</small><div className="modes" role="group" aria-label="Terrain unit label">
        {["m", "meters", "ft"].map(label => (
          <button key={label} aria-pressed={unit === label} onClick={() => setUnit(label)}>{label}</button>
        ))}
      </div></div>
      <div className="canvas">
        <div className="sample">
          <svg viewBox="0 0 300 200" role="img" aria-label="Illustrative contour lines around a fictional sample point">
            {contours}
            <path d="M22 20h13M22 20v13M278 180h-13M278 180v-13" stroke="#d7e7ff" fill="none"/>
            <circle cx="110" cy="115" r="12" stroke="var(--accent)" fill="none"/>
            <circle cx="110" cy="115" r="4" fill="var(--accent)"/>
            <path d="M110 115l50-52h98" stroke="var(--accent)" fill="none"/>
            <rect x="154" y="31" width="112" height="30" fill="#10244a" rx="3"/>
            <text x="210" y="52" fill="white" font-size="16" textAnchor="middle" >18 {unit}</text>
          </svg>
        </div>
        <div className="results">
          <small>Manifest entry</small>
          <div className="value"><code >units = "{unit}"</code></div>
          <div className="row">Original check <b data-pass={original}>{original ? "Accepted" : "Rejected"}</b></div>
          <div className="row">Revised check <b data-pass={revised}>{revised ? "Accepted" : "Rejected"}</b></div>
        </div>
      </div>
      <div className="readout" role="status" aria-atomic="true"><strong>{message[0]}</strong> {message[1]}</div>
    </div>
  )
}

export default function QuasarCaseStudy() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" })
  }, [hash])

  return (
    <CaseStudyLayout
      className="reporting-study quasar-study"
      kicker="Quasar  /  IBM Z Datathon"
      title="Mapping flood exposure with IBM LinuxONE."
      lead="For the IBM Z Datathon, our team connected an interactive map of Okaloosa County, Florida, to an IBM LinuxONE server. The challenge was getting the right parcel data and rainfall estimates to the map as someone explored a storm."
      actions={
        <>
          <a href="#integration">Data integration</a>
          <a href="#terrain">Terrain check</a>
          <a href="#scoring">Python scoring</a>
          <a href="#evidence">Evidence</a>
        </>
      }
    >
      <aside aria-label="Project overview"><div className="wrap">
        <div className="overview">
          <div><small>Okaloosa County, Florida</small>
            <h2>Quasar</h2>
            <p>For the IBM Z Datathon, our team of five built a prototype that combined county parcel boundaries, terrain and archived rainfall forecasts. I was responsible for how we stored parcel data on IBM LinuxONE and how the application retrieved it. The API on LinuxONE served the parcel data and exposure estimates behind the map.</p>
          </div>
          <svg viewBox="0 0 350 246" role="img" aria-label="Conceptual wireframe of a hilly landscape with a marked sample point">
            <Landscape />
          </svg>
        </div>
        <div className="tools">IBM LinuxONE &nbsp; · &nbsp; Python &nbsp; · &nbsp; SQLite &nbsp; · &nbsp; Vercel</div>
      </div></aside>
      <section id="integration">
        <div className="label">System architecture &nbsp; / &nbsp; Team project</div>
        <h2>What happened when someone selected a parcel?</h2>
        <p>The map ran in the browser. The county’s parcel inventory lived in an indexed SQLite database on LinuxONE. A server-side API on Vercel connected the two, so the browser could request a small part of the county at a time.</p>
        <Bridge />
        <p className="fine">This diagram illustrates the request path. It doesn’t connect to the datathon server.</p>
        <h3>Keeping the forecast and the map in sync</h3>
        <p>The storm replay had 25 hourly positions. Each position had its own six-hour rainfall window. LinuxONE served the prepared exposure estimates for that window, so moving the timeline changed which results belonged on the map.</p>
        <p>Some parcels lacked complete terrain inputs. Others fell outside the model’s training ranges. We kept those results unknown so a missing estimate wouldn’t look like low exposure.</p>
        <a id="rollout" href="https://github.com/ayaanmasarrat/Quasar/blob/f0f0ae57fe0b93fecaa88f84a3d9f2ca3c4b5f12/docs/real-data-rollout.md#exposure-activation">Read the LinuxONE activation record ↗</a>
      </section>
      <section id="terrain">
        <div className="label">My contribution &nbsp; / &nbsp; Data validation</div>
        <h2>Two labels for the same unit</h2>
        <p>Before the terrain data could be used, it had to pass an audit. The dataset’s description file listed elevations in <code>meters</code>. The audit expected <code>m</code> and rejected the file. I changed the check to accept both spellings and kept the safeguard against incompatible units.</p>
        <p>Try each label on the same fictional elevation sample. Watch which labels get past the original and revised checks.</p>
        <TerrainCheck />
        <p className="fine">This illustration checks the unit label only. It doesn’t convert elevations or show actual county terrain. The full audit also checks the elevation reference system and source records.</p>
      </section>
      <section id="scoring">
        <h2>Running the same trees two ways</h2>
        <p>I also worked on how to score parcels using only the Python standard library on LinuxONE. The model combines decisions from many trees. Each branch asks a question about an input and sends the calculation left or right.</p>
        <div className="path">
          <div className="route">
            <svg viewBox="0 0 210 104" role="img" aria-label="A path through a decision tree, from the root to one leaf">
              <path d="M105 10L55 50 25 90M55 50L85 90M105 10l50 40-30 40M155 50l30 40" fill="none" stroke="#acb9c8" strokeWidth="2"/>
              <path d="M105 10L55 50 85 90" fill="none" stroke="#183f73" strokeWidth="3"/>
              <g fill="#183f73"><circle cx="105" cy="10" r="8"/><circle cx="55" cy="50" r="8"/><circle cx="85" cy="90" r="8"/></g>
              <g fill="#faf8f3" stroke="#8296ab" strokeWidth="2"><circle cx="155" cy="50" r="7"/><circle cx="25" cy="90" r="7"/><circle cx="125" cy="90" r="7"/><circle cx="185" cy="90" r="7"/></g>
            </svg>
            <div><h3>Follow the tree</h3><p>The default scorer reads one decision at a time, looks up the next node and repeats until it reaches a value.</p></div>
          </div>
          <div className="route">
            <svg viewBox="0 0 210 104" role="img" aria-label="Nested conditions inside a reusable Python function">
              <g fill="none" stroke="#8195aa"><path d="M27 20v71m21-54v26m0 12v16"/></g>
              <g stroke="#183f73" strokeWidth="7"><path d="M24 12h127M45 30h73M66 48h103M45 66h44M66 84h72"/></g>
              <path d="M158 84h24V31h-20m7-7-7 7 7 7" fill="none" stroke="#277569" strokeWidth="2"/>
            </svg>
            <div><h3>Generate a Python function</h3><p>I wrote an alternative that turns the same decisions into nested <code>if</code> statements and caches the function so it can be reused for the next parcel.</p></div>
          </div>
        </div>
        <p>We kept both approaches on the project branch. The tree walk remained the default. I don’t have a verified comparison of their runtime on LinuxONE.</p>
      </section>
      <section id="evidence" className="evidence">
        <h2>My contributions and the team’s architecture</h2>
        <p>The public commits show the unit check, its tests and the alternative scorer. The terrain and merge commits credit Cursor as a co-author.</p>
        <a href="https://github.com/ayaanmasarrat/Quasar/blob/f0f0ae57fe0b93fecaa88f84a3d9f2ca3c4b5f12/docs/data-bridge.md#county-parcel-lookup">LinuxONE data bridge <code>Team docs ↗</code></a>
        <a href="https://github.com/ayaanmasarrat/Quasar/commit/3f262345d6c2cf991dd97e46730438d7dc956a2a">Terrain validation and tests <code>3f26234 ↗</code></a>
        <a href="https://github.com/ayaanmasarrat/Quasar/commit/d1bbebda7b71fdbc2759c15510496775d0a73c49">Reusable scoring function <code>d1bbebd ↗</code></a>
        <a href="https://github.com/ayaanmasarrat/Quasar/commit/f0f0ae57fe0b93fecaa88f84a3d9f2ca3c4b5f12">Keeping both scoring paths <code>f0f0ae5 ↗</code></a>
      </section>
      <section>
        <h2>What the model can tell us</h2>
        <p>The model estimates what fraction of a parcel falls within a FEMA Special Flood Hazard Area. It learns from features such as terrain and distance to mapped streams. A score of zero doesn’t establish that a property is safe, and the score can’t predict whether a particular storm will flood a home.</p>
        <a href="https://github.com/ayaanmasarrat/Quasar/blob/f0f0ae57fe0b93fecaa88f84a3d9f2ca3c4b5f12/docs/modeling.md">Read the modeling notes ↗</a>
      </section>
      <div className="wrap case-study-actions">
        <Link to="/projects">← Back to Projects</Link>
        <a href="https://github.com/ayaanmasarrat/Quasar">Quasar on GitHub ↗</a>
      </div>
    </CaseStudyLayout>
  )
}
