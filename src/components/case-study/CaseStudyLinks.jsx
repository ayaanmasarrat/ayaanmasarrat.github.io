export default function CaseStudyLinks({ items }) {
  return (
    <ul className="case-study-links">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} target="_blank" rel="noreferrer">
            {item.label}
          </a>
          {item.detail ? <span>{item.detail}</span> : null}
        </li>
      ))}
    </ul>
  )
}
