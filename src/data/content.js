export const profile = {
  firstName: "Ayaan",
  lastName: "Masarrat",
  fullName: "Ayaan Masarrat",
  location: "McKinney, Texas",
  coordinates: "33.19° N — 96.64° W",
  roleLine: ["Data Engineering", "Analytics", "Infrastructure & Security"],
  headline: "CIS @ UT Dallas",
  intro:
    "I build client analytics pipelines and the infrastructure around research systems. Computer Information Systems student at UT Dallas, working from McKinney.",
  email: "ayaanm1346@gmail.com",
  github: "https://github.com/ayaanmasarrat",
  linkedin: "https://www.linkedin.com/in/ayaanmasarrat",
  resume: "/resume.pdf",
  resumeFilename: "ayaan-masarrat-resume.pdf",
  liveUrl: "https://ayaanmasarrat.github.io",
}

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
]

export const aboutCopy = [
  "I started building computers when I was around 11. What began as a fascination with hardware eventually turned into a small side hustle. Over the next few years, I built PCs for roughly 25 to 30 people, starting with friends and eventually taking on customers who were willing to put their trust in me.",
  "It taught me how the pieces fit together, how they work, and how to fix things when they don't.",
  "I originally pursued computer engineering at Collin College, but realized early on that I wanted business to be part of my future, too. Information systems gave me the opportunity to explore both, eventually leading me to UT Dallas.",
]

export const lookingAhead = [
  "What I enjoy most about my work is solving a real problem for someone, presenting a solution, and seeing them succeed because of it.",
  "My next goal is to become a systems engineer, with a growing interest in cybersecurity. Long term, I hope to lead a technology company of my own.",
]

export const outsideWork = [
  "I've always had a soft spot for European cars, particularly Aston Martin, Porsche, and Ferrari. If I had to pick a dream car today, it would be the Aston Martin Vanquish.",
  "I also love traveling and photography. I've explored much of New Zealand's North and South Islands, and I'd go back in a heartbeat. I'm planning on backpacking through Europe in 2028, and Switzerland is currently at the top of my list to visit.",
]

export const coursework = [
  "Network Information Security",
  "Data Architectures",
  "Data Governance",
  "Statistical Methods in Decision Making",
  "Quantitative Business Analysis",
]

export const experience = [
  {
    period: "May 2026 — Present",
    type: "Consulting",
    role: "Data Science Consultant",
    company: "TWSS Gaming LLC",
    location: "Remote",
    points: [
      "Present analytics findings to client CEOs and leadership, translating technical results into business recommendations.",
      "Scope open-ended client questions with the lead data scientist into reproducible Python solutions across multiple engagements.",
      "Built a parameterized Python notebook to recreate a manually prepared report. My supervisor **reviewed and accepted the notebook** as a learning exercise.",
    ],
    tags: ["Python", "pandas", "openpyxl", "SQL", "Reporting"],
  },
  {
    period: "Nov 2026 — Present",
    type: "Technical leadership",
    role: "Director of Infrastructure",
    company: "AAIR Labs, UT Dallas",
    location: "Richardson, Texas",
    points: [
      "Appointed to the founding executive board; responsible for designing the lab's technical infrastructure.",
      "Building the Next.js member portal and CI/CD pipelines, including database, authentication, and admin tooling for **8 student research teams**. This work is in progress.",
      "Designing access control for repositories, research datasets, and model tooling with least-privilege, role-based permissions. Recruiting Infrastructure Specialists.",
    ],
    tags: ["Next.js", "CI/CD", "Access control", "Portal"],
  },
  {
    period: "Nov 2025 — Present",
    type: "Business leadership",
    role: "Chief Financial Officer",
    company: "JANA Café",
    location: "McKinney, Texas",
    points: [
      "Negotiated funding and supply terms with investors and distributors, using financial models to cut ingredient costs by **15%**.",
      "Designed a pricing strategy from ingredient costs, competitor pricing, and margin thresholds, with an **estimated 30% gross margin**.",
      "Built Excel models for startup costs, break-even, and monthly cash flow, plus a rolling P&L tracker.",
    ],
    tags: ["Excel", "P&L", "Pricing", "Cash flow"],
  },
]

const quasarLinks = [
    { href: "https://github.com/ayaanmasarrat/Quasar", label: "View repository" },
    {
      href: "https://github.com/ayaanmasarrat/Quasar/commits/ayaanamasarrat/okaloosa-mapped-susceptibility?author=ayaanmasarrat",
      label: "My commits",
    },
  ]

export const projects = [
  {
    id: "aegis",
    featured: true,
    category: "Featured project",
    title: "Aegis",
    description: "I built an isolated Linux lab to test whether a firewall actually enforces its rules across employee, guest, and server networks.",
    tags: ["Linux", "nftables", "Python"],
    caseStudy: "/projects/aegis",
    links: [{ href: "https://github.com/ayaanmasarrat/aegis-network-security", label: "GitHub" }],
  },
  {
    id: "reporting",
    category: "Data engineering",
    title: "Automated Reporting Pipeline",
    description: "I worked backward from a finished report to build a Python notebook that generates an Excel workbook for a selected period.",
    tags: ["Python", "Data transformation", "Reporting"],
    caseStudy: "/projects/reporting",
  },
  {
    id: "notebook",
    category: "Data analytics",
    title: "Jupyter Notebook Consolidation",
    description: "I organized overlapping analysis notebooks into one workflow, preserved the team’s existing code and tested the data preparation steps.",
    tags: ["Python", "Jupyter", "pandas"],
    caseStudy: "/projects/client-analytics",
  },
  {
    id: "quasar",
    category: "Geospatial analytics",
    title: "Quasar",
    description: "Built for the IBM Z Datathon, Quasar used IBM LinuxONE to serve parcel data and flood exposure estimates for an interactive map of Okaloosa County, Florida.",
    tags: ["Python", "GIS", "IBM LinuxONE"],
    caseStudy: "/projects/quasar",
    links: quasarLinks,
  },
]

export const toolkit = [
  {
    title: "Data Engineering",
    work: "I build reproducible Python pipelines to prepare client data for analysis.",
    tools: "Python · SQL · pandas · NumPy · openpyxl",
    href: "/projects/client-analytics",
    label: "View Client Analytics",
  },
  {
    title: "Analytics",
    work: "For Quasar, I updated terrain checks to handle elevations in meters and wrote a flood risk scoring function in Python.",
    tools: "R · Jupyter · scikit-learn · Excel · Tableau · Power BI",
    href: quasarLinks[0].href,
    label: "Explore Quasar on GitHub",
  },
  {
    title: "Infrastructure",
    work: "I'm designing the research portal, deployment workflows and access controls for AAIR Labs.",
    tools: "Git · GitHub · Next.js · Vercel · CI/CD",
    href: "/experience",
    label: "View experience",
  },
  {
    title: "Security",
    work: "I built Aegis to test firewall policies and network segmentation in an isolated Linux lab.",
    tools: "Linux · nftables · Networking · Access control",
    href: "/projects/aegis",
    label: "Explore Aegis",
  },
]

export const homeHero = {
  greeting: "Hi, I'm Ayaan.",
  goal: "I’m working toward a career in systems engineering, with a growing interest in cybersecurity.",
  roles: "I study Computer Information Systems & Technology at UT Dallas. I lead infrastructure development at AAIR Labs and work as a data science consultant at TWSS Gaming LLC.",
  graduation: "Graduating December 2027",
}

export const aegisFeature = {
  title: "Did the firewall block the packet for the right reason?",
  summary: "I built an isolated Linux lab to test a firewall between three networks, then wrote a Python analyzer to trace each decision back to a rule.",
  example: "When I weakened an anti-spoofing rule in an offline copy of the policy, the verdict stayed the same. The analyzer showed that the test packet would slip past that rule and hit the default deny rule instead.",
  ownership: "I designed the lab and ran the tests independently. AI tools helped with implementation and review.",
  tableCaption: "Firewall policy for new TCP/443 connections",
  tableNote:
    "The table describes new forwarded TCP connections to destination port 443, not independently verified HTTPS application traffic.",
  returnTraffic:
    "Established and related return traffic is also permitted.",
  results: [
    {
      value: "31/31",
      label: "runtime scenarios passed in the final recorded VM runs.",
    },
    {
      value: "68/68",
      label: "analyzer unit tests passed.",
    },
  ],
  policy: [
    { from: "Employee", to: "Server", verdict: "Allow" },
    { from: "Employee", to: "Guest", verdict: "Deny" },
    { from: "Guest", to: "Server", verdict: "Deny" },
    { from: "Guest", to: "Employee", verdict: "Deny" },
    { from: "Server", to: "Employee", verdict: "Deny" },
    { from: "Server", to: "Guest", verdict: "Deny" },
  ],
  repo: "https://github.com/ayaanmasarrat/aegis-network-security",
}

export const homeSupportingProjects = [
  {
    id: "quasar",
    title: "Quasar",
    tags: ["IBM Z Datathon", "LinuxONE", "Python"],
    studies: [{ href: "/projects/quasar", label: "Explore Quasar" }],
    links: quasarLinks,
    summary: "For the IBM Z Datathon, our team of five built a map of flood exposure in Okaloosa County, Florida. I was responsible for how we stored and accessed parcel data on IBM LinuxONE. I also updated the terrain checks and wrote an alternative Python scoring function.",
  },
  {
    id: "client-analytics",
    title: "Reporting and analytics",
    tags: ["Python", "Jupyter", "pandas", "Excel"],
    studies: [
      { href: "/projects/reporting", label: "Report automation" },
      { href: "/projects/client-analytics", label: "Notebook consolidation" },
    ],
    summary: "As a learning exercise, I worked backward from a finished Excel report to recreate it in Python. In a separate project, I organized the team’s existing analysis notebooks into one workflow.",
  },
]

export const homeExperience = [
  {
    role: "Director of Infrastructure",
    meta: "AAIR Labs, UT Dallas · Nov 2026 – Present",
    summary: "I’m designing access controls for research data and building the lab’s member portal and deployment workflows.",
  },
  {
    role: "Data Science Consultant",
    meta: "TWSS Gaming LLC · May 2026 – Present",
    summary: "I work with the lead data scientist to turn client questions into Python analyses and present findings to client leadership.",
  },
  {
    role: "Chief Financial Officer",
    meta: "JANA Café · Nov 2025 – Present",
    summary: "I negotiated funding and supplier terms and built financial models to guide pricing and cash flow.",
  },
]

export const pageMeta = {
  "/": "Ayaan Masarrat — Systems Engineering & Network Security",
  "/about": "About — Ayaan Masarrat",
  "/experience": "Experience — Ayaan Masarrat",
  "/projects": "Projects — Ayaan Masarrat",
  "/projects/aegis": "Aegis Case Study — Ayaan Masarrat",
  "/projects/quasar": "Quasar — IBM Z Datathon — Ayaan Masarrat",
  "/projects/reporting": "Automating a recurring report — Ayaan Masarrat",
  "/projects/client-analytics": "Bringing the notebooks together — Ayaan Masarrat",
  "/contact": "Contact — Ayaan Masarrat",
}
