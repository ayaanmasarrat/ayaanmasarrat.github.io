const repo = "https://github.com/ayaanmasarrat/aegis-network-security"
const revision = "9e90fc4822a81971f5b4660bc4692724a2e97c17"
const blob = `${repo}/blob/${revision}`

export const aegisCaseStudy = {
  path: "/projects/aegis",
  title: "Aegis",
  headline: "Testing whether a firewall does what its policy says.",
  kicker: "Engineering case study",
  intro:
    "I built Aegis to see what working in cybersecurity might feel like. In an isolated Ubuntu lab, I put three networks behind one nftables firewall and tested which connections got through. Then I wrote a Python analyzer to check which rule made each decision.",
  setup:
    "I was new to VirtualBox, and my first challenge was getting Ubuntu to start. I had to work through the virtual machine settings before I could even begin testing the firewall.",
  takeaway:
    "The most rewarding part was getting past those setbacks and finishing the lab on time. I learned to narrow down one problem at a time and keep track of what I could verify. That mattered when a probe timed out and I couldn’t establish why.",
  ownershipLead:
    "I built this independently, set the requirements, ran the isolated Ubuntu tests, and checked the recorded results. AI tools assisted with implementation and review.",
  repo,
  resultsNote:
    "The first VM run had 30 passes and one probe error. All 31 scenarios passed in each of the next two runs.",
  primaryResults: [
    {
      value: "31/31",
      label: "runtime scenarios passed in the final recorded runs.",
    },
    {
      value: "68/68",
      label: "analyzer unit tests passed.",
    },
  ],
  supportingResults: [
    {
      value: "28/28",
      label: "eligible static flows matched.",
    },
    {
      value: "2/2",
      label: "representative TCP replies matched.",
    },
  ],
  topologyIntro: "Each endpoint namespace connects only to the shared firewall.",
  zones: [
    {
      role: "Employee",
      namespace: "aeg-emp",
      endpointIf: "eth0",
      endpointAddr: "10.10.10.10/24",
      firewallIf: "fw-emp",
      firewallAddr: "10.10.10.1/24",
    },
    {
      role: "Server",
      namespace: "aeg-srv",
      endpointIf: "eth0",
      endpointAddr: "10.10.20.10/24",
      firewallIf: "fw-srv",
      firewallAddr: "10.10.20.1/24",
    },
    {
      role: "Guest",
      namespace: "aeg-gst",
      endpointIf: "eth0",
      endpointAddr: "10.10.30.10/24",
      firewallIf: "fw-gst",
      firewallAddr: "10.10.30.1/24",
    },
  ],
  policyCaption: "New inter-zone TCP/443 connections after the firewall is loaded",
  policy: [
    { from: "Employee", to: "Server", verdict: "Allow" },
    { from: "Employee", to: "Guest", verdict: "Deny" },
    { from: "Guest", to: "Server", verdict: "Deny" },
    { from: "Guest", to: "Employee", verdict: "Deny" },
    { from: "Server", to: "Employee", verdict: "Deny" },
    { from: "Server", to: "Guest", verdict: "Deny" },
  ],
  policyNotes: [
    "Employee-to-server TCP/443 is allowed only as a new connection with an initiating SYN. Other new forwarded traffic is denied.",
    "Established and related return traffic is accepted after IPv6 and invalid-state drops.",
    "These rows describe TCP connections to port 443. The lab listeners are not TLS servers, so a TCP/443 result does not independently establish HTTPS application behavior.",
  ],
  analyzerIntro:
    "The offline analyzer reads exported nftables JSON and expected flows. It does not load the firewall or send packets. An allow result means the exported policy permits that packet.",
  mutation: {
    summary:
      "The approved rule drops IPv4 packets arriving from the employee zone unless their source is 10.10.10.10. In a copied configuration, that exception was widened to 10.10.10.0/24. A test packet from the unused address 10.10.10.99 was still denied, but by the final default drop rather than the intended anti-spoofing rule. The analyzer identified a structural weakness. This was an offline test; no traffic was sent.",
    approved: "Approved exception: 10.10.10.10; spoofed test packet denied by spoof-deny-emp",
    weakened: "Weakened exception: 10.10.10.0/24; same test packet denied by fwd-default-drop",
  },
  spoofScope:
    "Runtime spoof probes originated only from the employee zone. Server and guest anti-spoofing controls received static structural checks.",
  validationIntro:
    "I checked the running firewall, the exported policy, and the analyzer itself separately. Each test answered a different question.",
  scenarioBreakdown:
    "The 31 runtime scenarios are 28 traffic probes, two policy snapshot comparisons, and one IPv6 forwarding configuration check.",
  firstRun:
    "The first run recorded 30 passes and one error. The employee-to-server UDP/443 probe exceeded its deadline. The exact cause was not confirmed. The next two runs each recorded 31 passes, with no policy changes.",
  structural:
    "The later offline analyzer run recorded 28/28 eligible flows, 2/2 representative replies, eight informational structural findings, and no violations, weaknesses, or unknowns.",
  methodology:
    "Installed rules must match a reviewed snapshot before and after testing. Deny tests use a listener where a service applies. A missing response is not treated as a drop. IPv6 forwarding was checked by configuration inspection.",
  limitations: [
    "The firewall currently accepts traffic that the firewall host itself sends. That OUTPUT default-accept setting is an intentional lab limitation.",
    "The analyzer covers a documented nftables subset. A clean report does not prove universal firewall security.",
    "Live-connection anti-spoofing and weakened-policy runtime experiments remain unimplemented. The mutation example above changed a copied configuration offline.",
  ],
  ownership:
    "I defined the requirements, directed the architecture, ran the isolated tests, reviewed analyzer results, and approved the published repository.",
  aiWorkflow:
    "ChatGPT provided technical mentorship, architectural guidance, and review. Cursor assisted with implementation and documentation. Claude performed independent review. I ran the VM tests and retained responsibility for decisions and acceptance.",
  resources: [
    { href: repo, label: "Repository" },
    { href: `${blob}/docs/architecture.md`, label: "Architecture" },
    { href: `${blob}/docs/validation.md`, label: "Validation" },
    { href: `${blob}/docs/analyzer.md`, label: "Analyzer" },
    { href: `${blob}/firewall/aegis.nft`, label: "Firewall policy" },
    { href: `${blob}/docs/ai-contributions.md`, label: "Ownership and AI usage" },
  ],
}
