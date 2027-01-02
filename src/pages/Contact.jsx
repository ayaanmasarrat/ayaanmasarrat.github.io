import { useEffect, useRef, useState } from "react"
import { profile } from "../data/content"
import SectionHeader from "../components/SectionHeader"
import useResumeAvailable from "../hooks/useResumeAvailable"
import { ArrowUpRight, CopyIcon, DownloadIcon, MailIcon } from "../components/Icons"

const central = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago", hour: "numeric", minute: "2-digit", hour12: true,
})

function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setTimeout(() => setNow(new Date()), 60000 - Date.now() % 60000)
    return () => clearTimeout(timer)
  }, [now])
  const parts = Object.fromEntries(central.formatToParts(now).map(p => [p.type, p.value]))
  return (
    <div className="time">
      <svg width="43" height="43" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" />
        <path d="M22 5v3m17 14h-3M22 39v-3M5 22h3" />
        <path d="M22 22V13" strokeWidth="2.2" transform={`rotate(${parts.hour * 30 + parts.minute / 2} 22 22)`} />
        <path d="M22 22V9" transform={`rotate(${parts.minute * 6} 22 22)`} />
        <circle cx="22" cy="22" r="1.5" fill="currentColor" />
      </svg>
      <div>
        <strong>{profile.location}</strong>
        <time dateTime={now.toISOString()}>{central.format(now)} · Central Time</time>
      </div>
    </div>
  )
}

function Email() {
  const [feedback, setFeedback] = useState("")
  const address = useRef(null)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback("Email address copied.")
    } catch {
      if (!address.current) return
      window.getSelection()?.selectAllChildren(address.current)
      setFeedback("Email selected. Use your device’s Copy command.")
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setFeedback(""), 4000)
  }

  return (
    <div className="action">
      <a className="mail" href={`mailto:${profile.email}`}>
        <MailIcon size={20} /><span ref={address}>{profile.email}</span>
      </a>
      <button type="button" id="copy" aria-label="Copy email address" title="Copy email address" onClick={copy}>
        <CopyIcon size={19} /><span>Copy</span>
      </button>
      <div role="status" id="feedback">{feedback}</div>
    </div>
  )
}

export default function Contact() {
  const resumeReady = useResumeAvailable()
  return (
    <section className="container contact-page">
      <div className="grid">
        <div>
          <SectionHeader index="05" label="Contact" />
          <h1>Let’s get in touch.</h1>
          <p className="intro">Have a question about one of my projects or a role you think I’d be a good fit for? I’d love to hear from you.</p>
          <Email />
          <LocalTime />
        </div>
        <div className="links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <span><b>LinkedIn</b><small>Connect with me</small></span>
            <ArrowUpRight size={24} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <span><b>GitHub</b><small>Explore my repositories</small></span>
            <ArrowUpRight size={24} />
          </a>
          {resumeReady && (
            <a href={profile.resume} download={profile.resumeFilename}>
              <span><b>Download résumé</b><small>PDF · One page</small></span>
              <DownloadIcon size={24} />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
