export default function CaseStudySection({ id, title, children }) {
  const headingId = `${id}-heading`

  return (
    <section className="case-study-section" id={id} aria-labelledby={headingId}>
      <div className="container">
        <h2 id={headingId}>{title}</h2>
        {children}
      </div>
    </section>
  )
}
