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
  "I work at the intersection of data engineering, analytics, and infrastructure. In consulting I turn client questions into reproducible Python pipelines; at AAIR Labs I am building the lab portal, CI/CD, and access-control model, and that work is still in progress.",
  "Coursework at UT Dallas covers Network Information Security, Data Architectures, Data Governance, Statistical Methods in Decision Making, and Quantitative Business Analysis. I transferred with a Comet Transfer Scholarship after completing Collin College's Roadmap for Information Systems & Technology.",
]

export const skillGroups = [
  {
    title: "Languages",
    skills: ["Python", "SQL", "R", "C"],
  },
  {
    title: "Analytics",
    skills: ["pandas", "NumPy", "scikit-learn", "Jupyter", "Excel / openpyxl", "Tableau", "Power BI"],
  },
  {
    title: "Infrastructure & security",
    skills: ["Git / GitHub", "Access control", "Next.js (Vercel)", "CI/CD", "Linux", "nftables", "Networking Fundamentals"],
  },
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
    type: "Consulting · Remote",
    role: "Data Science Consultant",
    company: "TWSS Gaming LLC",
    location: "Remote",
    points: [
      "Present analytics findings to client CEOs and leadership, translating technical results into business recommendations.",
      "Scope open-ended client questions with the lead data scientist into reproducible Python solutions across multiple engagements.",
      "Built self-service reporting tools and a pandas/openpyxl pipeline that cut manual reporting from hours to minutes. Client source data is not published.",
    ],
    tags: ["Python", "pandas", "openpyxl", "SQL", "Reporting"],
  },
  {
    period: "Nov 2025 — Present",
    type: "Leadership · On-site",
    role: "Chief Financial Officer",
    company: "JANA Café",
    location: "McKinney, Texas",
    points: [
      "Negotiated funding and supply terms with investors and distributors, using financial models to cut ingredient costs by 15%.",
      "Designed a pricing strategy from ingredient costs, competitor pricing, and margin thresholds, with an estimated 30% gross margin.",
      "Built Excel models for startup costs, break-even, and monthly cash flow, plus a rolling P&L tracker.",
    ],
    tags: ["Excel", "P&L", "Pricing", "Cash flow"],
  },
  {
    period: "Nov 2026 — Present",
    type: "Leadership · Campus",
    role: "Director of Infrastructure",
    company: "AAIR Labs, UT Dallas",
    location: "Richardson, Texas",
    points: [
      "Appointed to the founding executive board; responsible for designing the lab's technical infrastructure.",
      "Building the Next.js member portal and CI/CD pipelines, including database, authentication, and admin tooling for 8 student research teams. This work is in progress.",
      "Designing access control for repositories, research datasets, and model tooling with least-privilege, role-based permissions. Recruiting Infrastructure Specialists.",
    ],
    tags: ["Next.js", "CI/CD", "Access control", "Portal"],
  },
]

export const education = [
  {
    school: "The University of Texas at Dallas",
    degree: "B.S. Computer Information Systems & Technology",
    dates: "Expected Dec 2027 · Richardson, TX",
    note: "Comet Transfer Scholarship",
    current: true,
  },
  {
    school: "Collin College",
    degree: "Roadmap for Information Systems & Technology",
    dates: "Aug 2024 — May 2025 · Frisco, TX",
    note: "Dean's List · Magna Cum Laude",
    current: false,
  },
]

export const projects = [
  {
    id: "aegis",
    index: "001",
    year: "2026",
    featured: true,
    title: "Aegis — Network Security Lab",
    description:
      "Isolated Linux lab that segments employee, server, and guest zones behind one nftables firewall. Employee-to-server TCP/443 is the only approved new forwarded service; established and related return traffic is also permitted. Recorded VM results include 31/31 runtime scenarios — 28 traffic probes, 2 policy snapshot comparisons, and 1 IPv6 forwarding configuration check — and 68/68 analyzer unit tests.",
    tags: ["Linux", "nftables", "Python", "Network security"],
    caseStudy: "/projects/aegis",
    links: [
      { href: "https://github.com/ayaanmasarrat/aegis-network-security", label: "View on GitHub" },
    ],
  },
  {
    id: "client-analytics",
    index: "002",
    year: "2026",
    featured: false,
    title: "Client Analytics Pipelines",
    description:
      "I automated a weekly engagement report across two incompatible data schemas and built a daily dataset for propensity-score matching. The case study covers my methods and keeps client records and findings private.",
    tags: ["Python", "scikit-learn", "ETL", "Matching"],
    caseStudy: "/projects/client-analytics",
    links: [],
  },
  {
    id: "quasar",
    index: "003",
    year: "2026",
    featured: false,
    title: "Quasar — County Flood-Risk Intelligence",
    description:
      "Isaac Berg and I built a flood-risk prototype for Okaloosa County, Florida, during the IBM Z Datathon. I updated the terrain checks to accept elevations in meters and wrote a scoring function that uses only the Python standard library for IBM LinuxONE.",
    tags: ["Python", "GIS", "IBM LinuxONE", "Team project"],
    links: [
      { href: "https://github.com/ayaanmasarrat/Quasar", label: "View repository" },
      {
        href: "https://github.com/ayaanmasarrat/Quasar/commits/ayaanamasarrat/okaloosa-mapped-susceptibility?author=ayaanmasarrat",
        label: "My commits",
      },
    ],
  },
  {
    id: "jana-pnl",
    index: "004",
    year: "2025",
    featured: false,
    title: "JANA Café P&L Tracker",
    description:
      "I built a rolling Excel profit and loss tracker to compare café revenue with the cost of goods sold and operating expenses. I also modeled monthly cash flow and break-even sales.",
    tags: ["Excel", "Finance", "Operations"],
    links: [],
    unpublishedLabel: "Internal tracker",
  },
]

export const homeHero = {
  positioning: "I build data pipelines and test network security policies.",
  education: "Computer Information Systems & Technology student at UT Dallas",
  graduation: "Expected graduation: December 2027",
}

export const aegisFeature = {
  title: "Aegis: testing whether a firewall does what its policy says",
  summary:
    "An isolated Linux network lab and firewall policy validation tool. Employee, server, and guest zones sit behind one nftables firewall.",
  tableCaption: "Firewall policy for new TCP/443 connections",
  tableNote:
    "The table describes new forwarded TCP connections to destination port 443, not independently verified HTTPS application traffic.",
  returnTraffic:
    "Established and related return traffic is also permitted.",
  results: [
    {
      value: "31/31",
      label: "runtime scenarios passed in final recorded VM runs.",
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
    ...projects.find((project) => project.id === "client-analytics"),
    statements: [
      "I combined two incompatible data schemas into one weekly engagement report and prepared daily individual-level records for propensity-score matching.",
    ],
  },
  {
    ...projects.find((project) => project.id === "quasar"),
    statements: [
      "Isaac Berg and I built a flood-risk prototype for Okaloosa County during the IBM Z Datathon.",
      "I checked terrain units and wrote a scoring function for IBM LinuxONE using Python’s standard library.",
    ],
  },
]

export const homeExperience = [
  {
    role: "Data Science Consultant",
    meta: "TWSS Gaming LLC · May 2026 — Present",
    summary:
      "Turn client questions into reproducible Python pipelines and present analytics findings to client leadership.",
  },
  {
    role: "Director of Infrastructure, AAIR Labs",
    meta: "UT Dallas · Nov 2026 — Present",
    summary:
      "Designing the lab portal, CI/CD, and access-control model. This work is still in progress.",
  },
  {
    role: "Chief Financial Officer, JANA Café",
    meta: "McKinney, Texas · Nov 2025 — Present",
    summary:
      "Negotiated funding and supply terms, using financial models to cut ingredient costs by 15%.",
  },
]

export const pageMeta = {
  "/": "Ayaan Masarrat — Data Engineering, Analytics & Security",
  "/about": "About — Ayaan Masarrat",
  "/experience": "Experience — Ayaan Masarrat",
  "/projects": "Projects — Ayaan Masarrat",
  "/projects/aegis": "Aegis Case Study — Ayaan Masarrat",
  "/projects/client-analytics": "Client Analytics Pipelines — Ayaan Masarrat",
  "/contact": "Contact — Ayaan Masarrat",
}
