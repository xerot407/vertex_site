export const services = [
  {
    slug: "product-engineering",
    figure: "pipeline",
    title: "Product engineering",
    home: "A senior product team that joins yours, takes the next slice of your roadmap, and ships it to production every week.",
    summary:
      "A senior product team that joins yours and ships working software every week while the rest of your roadmap keeps moving.",
    meta: [
      { label: "Typical engagement", value: "8–16 weeks" },
      { label: "Team", value: "2–4 senior people" },
      { label: "Starts with", value: "A 30-minute intro call" },
    ],
    includes: ["Discovery sprints", "Design and build", "Handover to your team"],
    deliverables: [
      {
        title: "A discovery sprint that earns its keep",
        body: "One week to map the product, the users, and the riskiest assumptions. You leave with a plan and a first slice we commit to shipping.",
      },
      {
        title: "Design and build in your rhythm",
        body: "A product designer and engineers join your stand-ups and your board. They ship to production every week, so the demo is the product itself.",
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
        body: "We sit with the people who use the product and the people who run it. We ask questions, read the data, and read the code.",
      },
      {
        step: "02",
        title: "Slice",
        body: "We cut the work into releases small enough to ship and safe enough to learn from. You see the slicing before we start.",
      },
      {
        step: "03",
        title: "Build",
        body: "Design and engineering run together in weekly increments. Working software every Friday, with a short written note alongside it.",
      },
      {
        step: "04",
        title: "Hand over",
        body: "We leave the documentation, the habits, and the confidence your team needs to keep shipping. If you want us to stay on for support, we can.",
      },
    ],
    faq: [
      {
        q: "Do you work alongside our existing team?",
        a: "Almost always. We join your stand-ups, your board, and your codebase. If you have no team yet, we can start alone and help you hire.",
      },
      {
        q: "What does a typical week look like?",
        a: "Monday planning, a demo when there is something to show, and a short written note every Friday: shipped, next, blocked.",
      },
      {
        q: "Who owns the code?",
        a: "You do, from day one. We commit to your repository and your accounts.",
      },
      {
        q: "How does pricing work?",
        a: "A fixed price for the discovery sprint, then a weekly rate per person.",
      },
    ],
    relatedWork: ["noordwijk-zorg", "lumen-retail"],
  },
  {
    slug: "platform-modernisation",
    figure: "grid",
    title: "Platform modernisation",
    home: "We modernise legacy systems one slice at a time, with every change shipped to production while the old system keeps running.",
    summary:
      "We modernise legacy systems one slice at a time while the old system keeps running. Every slice goes to production behind a feature flag, so the business never stops.",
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
        title: "The old system switched off",
        body: "We keep a live scoreboard of what still runs where, and we don’t call it done until the legacy pieces are gone.",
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
        title: "Wrap",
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
        body: "Old modules are switched off and deleted. Before we leave, we measure what got faster and cheaper, and ask your team whether the week feels calmer.",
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
        a: "We agree the finish line before we start: the critical slices live, the old pieces off, and your team briefed.",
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
    home: "Infrastructure, monitoring, and on-call habits that hold up through your busiest week of the year.",
    summary:
      "We make your infrastructure, monitoring, and on-call rotas hold up through your busiest week, working with the people who carry the pager.",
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
        title: "Playbooks your team has rehearsed",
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
        a: "Yes. Most often we join as an extra pair of hands on the sharpest project: a migration, an on-call reset, or a launch with a fixed date.",
      },
      {
        q: "What does the assessment include?",
        a: "A two-week review with a written summary, a prioritised list of fixes, and a walkthrough session with your team.",
      },
      {
        q: "Can you be on call?",
        a: "Yes, for a fixed period while you hire or stabilise. We take shifts in your rota and follow the same escalation path as your own engineers.",
      },
    ],
    relatedWork: ["delta-energie", "lumen-retail"],
  },
];

export function getService(slug) {
  return services.find((service) => service.slug === slug);
}
