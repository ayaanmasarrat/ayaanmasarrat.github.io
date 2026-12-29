const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
}

export const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" {...base} aria-hidden="true">
    <path d="M3 11L11 3M4.5 3H11v6.5" />
  </svg>
)

export const ArrowRight = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 15 15" {...base} aria-hidden="true">
    <path d="M1.5 7.5h12M8.5 2.5l5 5-5 5" />
  </svg>
)

export const ArrowUp = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" {...base} aria-hidden="true">
    <path d="M7 12.5v-11M2.5 6L7 1.5 11.5 6" />
  </svg>
)

export const MailIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" {...base} aria-hidden="true">
    <rect x="2" y="4" width="16" height="12" rx="2" />
    <path d="M3 6l7 5.2L17 6" />
  </svg>
)

export const DownloadIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" {...base} aria-hidden="true">
    <path d="M10 2.5v10M5.8 8.7L10 12.9l4.2-4.2M3 16.5h14" />
  </svg>
)

export const CopyIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" {...base} aria-hidden="true">
    <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
    <path d="M13.5 6.5v-2a2 2 0 00-2-2h-7a2 2 0 00-2 2v7a2 2 0 002 2h2" />
  </svg>
)

export const CheckIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base} aria-hidden="true">
    <path d="M2.5 8.5l3.8 3.8 7.2-8.6" />
  </svg>
)

export const SparkIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 22 22" {...base} aria-hidden="true">
    <path d="M11 2.5c.9 4.4 2.6 6.1 7 7-4.4.9-6.1 2.6-7 7-.9-4.4-2.6-6.1-7-7 4.4-.9 6.1-2.6 7-7z" />
    <path d="M17.5 15.5c.35 1.7 1 2.35 2.7 2.7-1.7.35-2.35 1-2.7 2.7-.35-1.7-1-2.35-2.7-2.7 1.7-.35 2.35-1 2.7-2.7z" transform="scale(0.62) translate(9 9)" />
  </svg>
)

export const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

export const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)
