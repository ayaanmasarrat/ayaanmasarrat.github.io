import { profile } from "../data/content"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {year} Ayaan Masarrat</span>
        <nav className="footer-links" aria-label="Footer">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
        </nav>
      </div>
    </footer>
  )
}
