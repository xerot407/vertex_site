export const services = [
  {
    slug: "product-engineering",
    figure: "pipeline",
    title: "Product engineering",
    home: "A senior product team, design through back-end, that plugs into yours and ships working software every week.",
    summary:
      "A senior product team that plugs into yours and ships working software every week — without putting the roadmap on hold.",
    meta: [
      { label: "Typical engagement", value: "8–16 weeks" },
      { label: "Team", value: "2–4 senior people" },
      { label: "Starts with", value: "A 30-minute intro call" },
    ],
    includes: ["Discovery sprints", "Design and build", "Handover to your team"],
    deliverables: [
      {
        title: "A discovery sprint that earns its keep",
        body: "One week to map the product, the users, and the riskiest assumptions. You leave with a plan and a first slice you can hold us to.",
      },
      {
        title: "Design and build in the same room",
        body: "A product designer and engineers working in your weekly rhythm, shipping to production every week instead of demoing slides.",
      },
      {
        title: "A handover that sticks",
        body: "Architecture notes, a recorded walkthrough, and a pairing week so your team owns the product with confidence when we step back.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Listen",
        body: "We sit with the people who use and run the product. No workshop theatre — just questions, data, and a long look at the code.",
      },
      {
        step: "02",
        title: "Slice",
        body: "We cut the work into releases small enough to ship and safe enough to learn from. You see the slicing before we start.",
      },
      {
        step: "03",
        title: "Build",
        body: "Design and engineering run together in weekly increments. Working software every Friday, a short written note alongside it.",
      },
      {
        step: "04",
        title: "Hand over",
        body: "We leave the docs, the habits, and the confidence for your team to keep shipping without us. Or we stay on for support.",
      },
    ],
    faq: [
      {
        q: "Do you work alongside our existing team?",
        a: "Almost always. We join your stand-ups, your board, and your codebase. If you have no team yet, we can start alone and help you hire.",
      },
      {
        q: "What does a typical week look like?",
        a: "Monday planning, a weekly demo, and a short written update every Friday: shipped, next, blocked. Nothing more ceremonial than that.",
      },
      {
        q: "Who owns the code?",
        a: "You do, from day one. We commit to your repository and your accounts.",
      },
      {
        q: "How does pricing work?",
        a: "A fixed price for the discovery sprint, then a weekly rate per person. No lock-in and no change-order games.",
      },
    ],
    relatedWork: ["noordwijk-zorg", "lumen-retail"],
  },
  {
    slug: "platform-modernisation",
    figure: "grid",
    title: "Platform modernisation",
    home: "We untangle legacy systems in slices small enough to ship and safe enough to run in production.",
    summary:
      "We untangle legacy systems in slices small enough to ship and safe enough to run in production — without pausing the business.",
    meta: [
      { label: "Typical engagement", value: "3–9 months" },
      { label: "Team", value: "2–3 senior people" },
      { label: "Starts with", value: "An architecture review" },
    ],
    includes: ["Architecture review", "Incremental migration", "Performance fixes"],
    deliverables: [
      {
        title: "An architecture review you can act on",
        body: "Two weeks reading code and talking to the people who maintain it, ending in a map of the seams, the risks, and the first three things to move.",
      },
      {
        title: "Migration in production slices",
        body: "A façade in front of the old system, feature flags around every change, and a slice shipped to real users at the end of each increment.",
      },
      {
        title: "The old system retired, not just decorated",
        body: "We keep a live scoreboard of what still runs where, and we don’t call it done until the legacy pieces are switched off.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Map",
        body: "We trace the data flows, the dependencies, and the workarounds. Everything that changes finds its way onto one page.",
      },
      {
        step: "02",
        title: "Strangle",
        body: "A thin façade puts the old system behind an interface, so new modules can go live beside it instead of inside it.",
      },
      {
        step: "03",
        title: "Migrate",
        body: "One slice at a time, behind flags, with parity checks. Dispatchers, drivers, and finance never see a big-bang cutover.",
      },
      {
        step: "04",
        title: "Retire",
        body: "Old modules are switched off and deleted. We finish by measuring what got faster, cheaper, and calmer.",
      },
    ],
    faq: [
      {
        q: "Do we have to stop the business to migrate?",
        a: "No. Every slice runs alongside the old system until it has earned trust. If something is wrong, the flag goes off and the old path handles it.",
      },
      {
        q: "Will you rewrite everything from scratch?",
        a: "Rarely. A big rewrite is the riskiest option on the table. We move what hurts most first and leave working parts alone.",
      },
      {
        q: "How do you know when to stop?",
        a: "The engagement has a defined end: the critical slices live, the old pieces off, and your team briefed. We agree the finish line before we start.",
      },
      {
        q: "What about our existing vendors?",
        a: "We work inside your contracts and accounts. Where a vendor needs to be involved, we prepare the conversation and join the call.",
      },
    ],
    relatedWork: ["kade-logistics"],
  },
  {
    slug: "cloud-reliability",
    figure: "pulse",
    title: "Cloud and reliability",
    home: "Infrastructure and on-call habits that hold up on your quietest night and your loudest launch.",
    summary:
      "Infrastructure and on-call habits that hold up on your quietest night and your loudest launch — built with the people who carry the pager.",
    meta: [
      { label: "Typical engagement", value: "4–10 weeks" },
      { label: "Team", value: "1–2 senior people" },
      { label: "Starts with", value: "A reliability assessment" },
    ],
    includes: ["Cloud setup", "Monitoring and alerts", "Incident playbooks"],
    deliverables: [
      {
        title: "Foundations that fit your team",
        body: "Infrastructure as code, sensible environments, and a deployment pipeline simple enough that everyone on the team can read it.",
      },
      {
        title: "Alerts that mean something",
        body: "We cut noisy alerts, watch what users actually feel, and tune thresholds until the pager only rings when a person is needed.",
      },
      {
        title: "Playbooks rehearsed, not printed",
        body: "We run incident drills with the real on-call rota, write down what broke, and fix the gaps before the next release.",
      },
    ],
    phases: [
      {
        step: "01",
        title: "Assess",
        body: "A short review of architecture, deploys, alerts, and the last few incidents. You get the findings even if we never work together again.",
      },
      {
        step: "02",
        title: "Harden",
        body: "We fix the sharp edges first: deploys, backups, access, and the single points of failure that keep the team up at night.",
      },
      {
        step: "03",
        title: "Observe",
        body: "Dashboards and alerts tied to user journeys, plus a shared definition of what normal looks like.",
      },
      {
        step: "04",
        title: "Rehearse",
        body: "We practise failures on purpose with your on-call team, then update the playbooks with what we learned.",
      },
    ],
    faq: [
      {
        q: "Which cloud providers do you work with?",
        a: "AWS, Azure, and Google Cloud, plus most managed platforms. The habits matter more than the logo.",
      },
      {
        q: "We already have an SRE team. Can you still help?",
        a: "Yes. We usually join as an extra pair of hands on the sharpest project — a migration, an on-call reset, or a launch looming on the horizon.",
      },
      {
        q: "What does the assessment include?",
        a: "A two-week review with a written summary, a prioritised list of fixes, and a walkthrough session with your team.",
      },
      {
        q: "Can you be on call?",
        a: "For a fixed period while you hire or stabilise, yes — always in your rota, never as a mystery escalation path.",
      },
    ],
    relatedWork: ["delta-energie", "lumen-retail"],
  },
];

export function getService(slug) {
  return services.find((service) => service.slug === slug);
}
