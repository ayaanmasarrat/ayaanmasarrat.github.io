import { useState } from "react"
import { profile } from "../data/content"
import SectionHeader from "../components/SectionHeader"
import Magnetic from "../components/Magnetic"
import { Reveal } from "../components/Reveal"
import useResumeAvailable from "../hooks/useResumeAvailable"
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "../components/Icons"

function CopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <button type="button" className="btn btn-outline" onClick={copy} aria-live="polite">
      {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
      {copied ? "Copied to clipboard" : profile.email}
    </button>
  )
}

export default function Contact() {
  const resumeReady = useResumeAvailable()

  return (
    <section className="section">
      <div className="container">
        <SectionHeader index="05" label="Contact" watermark="Hello" />

        <div className="contact-head">
          <Reveal>
            <h1 className="display" style={{ fontSize: "var(--fs-h1)", maxWidth: "16ch" }}>
              Let&apos;s talk pipelines, analysis, or <em>infrastructure</em>.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lead" style={{ marginTop: 26 }}>
              I'm always interested in connecting with people working in data engineering, analytics, and infrastructure security.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="contact-actions">
              <Magnetic>
                <a href={`mailto:${profile.email}`} className="btn btn-solid">
                  Say Hello
                  <span className="btn-orb">
                    <MailIcon size={15} />
                  </span>
                </a>
              </Magnetic>
              {resumeReady ? (
                <Magnetic>
                  <a href={profile.resume} download={profile.resumeFilename} className="btn btn-outline">
                    Download Resume
                    <span className="btn-orb">
                      <DownloadIcon size={14} />
                    </span>
                  </a>
                </Magnetic>
              ) : null}
              <CopyEmail />
            </div>
          </Reveal>
        </div>

        <div className="contact-links">
          <Reveal delay={0.05}>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-card">
              <span className="row">
                <GithubIcon />
                <ArrowUpRight size={15} />
              </span>
              <h3>GitHub</h3>
              <p>github.com/ayaanmasarrat</p>
            </a>
          </Reveal>

          <Reveal delay={0.12}>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-card">
              <span className="row">
                <LinkedinIcon />
                <ArrowUpRight size={15} />
              </span>
              <h3>LinkedIn</h3>
              <p>in/ayaanmasarrat</p>
            </a>
          </Reveal>

          <Reveal delay={0.19}>
            {resumeReady ? (
              <a href={profile.resume} download={profile.resumeFilename} className="contact-card">
                <span className="row">
                  <DownloadIcon />
                  <ArrowUpRight size={15} />
                </span>
                <h3>Resume</h3>
                <p>{profile.resumeFilename}</p>
              </a>
            ) : (
              <div className="contact-card pending" aria-live="polite">
                <span className="row">
                  <DownloadIcon />
                </span>
                <h3>Resume</h3>
                <p>Resume download will be available here.</p>
              </div>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="contact-meta">
            <span>Based in {profile.location}</span>
            <span>Open to professional connections</span>
            <span>{profile.email}</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
