import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export default function CaseStudyLayout({ kicker, title, headline, lead, actions, children, className = "" }) {
  const location = useLocation()

  useEffect(() => {
    if (location.key === "default") return undefined
    const timer = window.setTimeout(() => {
      document.getElementById("main")?.focus({ preventScroll: true })
    }, 0)
    return () => window.clearTimeout(timer)
  }, [location.key])

  return (
    <article className={`case-study ${className}`.trim()}>
      <header className="case-study-hero">
        <div className="container">
          {kicker ? <p className="home-kicker">{kicker}</p> : null}
          <h1>{title}</h1>
          {headline ? <p className="case-study-headline">{headline}</p> : null}
          {lead ? <p className="case-study-lead">{lead}</p> : null}
          {actions ? <div className="case-study-actions">{actions}</div> : null}
        </div>
      </header>
      {children}
    </article>
  )
}
