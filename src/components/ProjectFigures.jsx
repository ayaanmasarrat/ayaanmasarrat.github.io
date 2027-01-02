import { useState } from "react"
import { aegisFeature } from "../data/content"

const mint = "#8de1d3"
const blue = "#b4ceee"
const amber = "#f5bf86"

function Diagram({ title, detail, description, children, controls }) {
  return (
    <figure className="project-figure">
      <figcaption><span>{title}</span><span>{detail}</span></figcaption>
      <svg viewBox="0 0 520 262" role="img" aria-label={description}>
        {children}
      </svg>
      {controls}
    </figure>
  )
}

function Stack({ x, y, count, scale = 1, color }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={color}>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(0 ${-14 * i}) scale(${scale})`}>
          <path d="M-50 0L0 -23 50 0V10L0 33 -50 10Z" fill="#0a1e3e" />
          <path d="M-50 0L0 23 50 0 0 -23Z" fill={color} fillOpacity=".18" />
          <path d="M0 23v10 M-39 10l21 10" />
          <circle cx="33" cy="13" r="2" fill={color} />
        </g>
      ))}
    </g>
  )
}

const routes = aegisFeature.policy.filter(({ to }) => to === "Server")

export function NetworkPolicy() {
  const [source, setSource] = useState("Employee")
  const { verdict } = routes.find(({ from }) => from === source)
  const allowed = verdict === "Allow"
  const accent = allowed ? mint : amber
  const employee = source === "Employee" ? accent : blue
  const guest = source === "Guest" ? accent : blue
  const server = allowed ? mint : "#819fc6"

  return (
    <Diagram
      title="Network policy"
      detail="New TCP/443"
      description="Employee and guest networks connect through an nftables firewall to the server network."
      controls={
        <div className="policy-controls">
          <div role="group" aria-label="Source network">
            {routes.map(({ from }) => (
              <button key={from} type="button" aria-pressed={source === from} onClick={() => setSource(from)}>
                {from}
              </button>
            ))}
          </div>
          <span role="status" style={{ color: accent }}>{source} → Server · {verdict}</span>
        </div>
      }
    >
      <g fill="none" strokeWidth="2">
        <path d="M85 70L260 149" stroke={employee} />
        <path d="M85 210L260 149" stroke={guest} />
        <path d="M260 149L439 78" stroke={server} strokeDasharray={allowed ? undefined : "5 6"} />
        {!allowed && <path d="M343 106l14 14m-14 0l14 -14" stroke={amber} strokeWidth="4" />}
      </g>
      <Stack x={85} y={70} count={1} scale={0.74} color={employee} />
      <Stack x={85} y={210} count={1} scale={0.74} color={guest} />
      <Stack x={439} y={78} count={3} scale={0.81} color={server} />
      <Stack x={260} y={149} count={4} scale={1.13} color="#faf8f3" />
      <text x="85" y="34" fill={employee}>Employee</text>
      <text x="85" y="253" fill={guest}>Guest</text>
      <text x="439" y="134">Server</text>
      <text x="260" y="213">Firewall</text>
      <text x="260" y="236" fill={blue}>nftables</text>
    </Diagram>
  )
}

export function Reporting() {
  return (
    <Diagram title="Reporting workflow" detail="Conceptual"
      description="Illustrative inputs are standardized and combined into a report.">
      {[3, 4].map((cols, index) => (
        <g key={cols} transform={`translate(42 ${index ? 163 : 31})`} fill={index ? blue : mint}>
          {Array.from({ length: cols * 3 }, (_, i) => (
            <rect key={i} x={(i % cols) * 72 / cols} y={Math.floor(i / cols) * 16}
              width={72 / cols - 4} height="12" opacity={1 - Math.floor(i / cols) * 0.22} />
          ))}
          <text x="36" y="76" fill="#faf8f3">Source {index ? "B" : "A"}</text>
        </g>
      ))}
      <g fill="none" strokeWidth="2">
        <path d="M114 53H165Q181 53 181 69V115Q181 131 197 131H396" stroke={mint} />
        <path d="M114 185H165Q181 185 181 169V147Q181 131 197 131H222" stroke={blue} />
        <path d="M396 78h88v102h-88Z M409 95h40M409 104h25" stroke={blue} />
        <path d="M414 165v-14M431 165v-32M448 165v-22M465 165v-45" stroke={mint} strokeWidth="10" />
      </g>
      <Stack x={260} y={147} count={3} color={mint} />
      <text x="260" y="216">Normalize</text>
      <text x="440" y="216">Excel report</text>
    </Diagram>
  )
}

export function Notebook() {
  return (
    <Diagram title="Notebook consolidation" detail="Conceptual"
      description="Overlapping code cells from separate notebooks are organized into one notebook.">
      {[mint, blue, amber].map((color, index) => (
        <g key={color} transform={`translate(72 ${24 + index * 64})`}>
          <rect width="96" height="48" rx="4" fill="none" stroke={blue} />
          <path d="M12 13h52M12 23h72" stroke={blue} strokeWidth="3" />
          <path d="M12 34h38" stroke={color} strokeWidth="3" />
        </g>
      ))}
      <path d="M168 48h44q24 0 24 24v80q0 24-24 24h-44M168 112h132m-10-10 10 10-10 10"
        fill="none" stroke={blue} strokeWidth="2" />
      <rect x="324" y="24" width="124" height="176" rx="5" fill="none" stroke={mint} />
      {[mint, blue, amber].map((color, index) => (
        <g key={color} transform={`translate(340 ${40 + index * 52})`}>
          <path d="M0 0h44" stroke={color} strokeWidth="5" />
          <path d="M0 12h90M0 21h74M0 30h82" stroke={blue} strokeWidth="2" />
        </g>
      ))}
      <text x="120" y="233">Originals</text>
      <text x="386" y="233">One notebook</text>
    </Diagram>
  )
}

// Decorative contours only, independent of the project's geographic data.
const contours = Array.from({ length: 31 }, (_, i) =>
  Array.from({ length: 130 }, (_, j) => {
    const t = j * Math.PI / 65
    const radius = (i * 6 + 7) * (1 + 0.14 * Math.sin(3 * t + 0.05 * i)
      + 0.08 * Math.cos(6 * t) + 0.06 * Math.sin(8 * t))
    return [214 + radius * 1.4 * Math.cos(t) + i * 1.8, 137 + radius * 0.73 * Math.sin(t) - i * 0.7]
      .map(value => value.toFixed(1)).join(",")
  }).join(" ")
)

export function Terrain() {
  return (
    <Diagram title="Terrain contours" detail="Illustration"
      description="Illustrative elevation contours, not a map of measured flood risk.">
      {contours.map((points, i) => (
        <polygon key={i} points={points} fill="none" stroke={i % 5 ? "#84b2db88" : mint}
          strokeWidth={i % 5 ? 0.8 : 1.6} />
      ))}
      <circle cx="214" cy="137" r="5" />
      <path d="M214 137l72 -70h94" fill="none" stroke="white" />
      <text x="338" y="56">Elevation</text>
    </Diagram>
  )
}
