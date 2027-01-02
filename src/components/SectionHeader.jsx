export default function SectionHeader({ index, label, title, lead, watermark, wideTitle = false }) {
  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      {watermark ? <span className="watermark" aria-hidden="true">{watermark}</span> : null}
      <p className="kicker">
        <span className="kicker-no">{index}</span>
        <span className="kicker-rule" />
        {label}
      </p>
      {title ? (
        <h1 className="h-serif" style={wideTitle ? { textWrap: "balance" } : { maxWidth: "22ch" }}>
          {title}
        </h1>
      ) : null}
      {lead ? <p className="lead" style={{ marginTop: "22px" }}>{lead}</p> : null}
    </div>
  )
}
