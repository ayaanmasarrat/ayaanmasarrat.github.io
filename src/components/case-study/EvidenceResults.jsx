function ResultList({ items, className }) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.value + item.label}>
          <dt>{item.value}</dt>
          <dd>{item.label}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function EvidenceResults({ primary, supporting, note }) {
  return (
    <div className="case-study-evidence">
      <ResultList items={primary} className="case-study-results case-study-results-primary" />
      {note ? <p className="case-study-note">{note}</p> : null}
      {supporting?.length ? (
        <ResultList items={supporting} className="case-study-results case-study-results-supporting" />
      ) : null}
    </div>
  )
}
