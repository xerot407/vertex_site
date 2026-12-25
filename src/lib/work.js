export const caseStudies = [
  {
    slug: "kade-logistics",
    client: "Kade Logistics",
    sector: "Freight & port services",
    year: "2025",
    services: ["Platform modernisation"],
    title: "From monthly releases to daily deploys.",
    summary:
      "A fourteen-year-old transport management system, untangled one slice at a time — without pausing the freight.",
    headline: { value: "Daily", label: "releases, up from monthly" },
    results: [
      { value: "6×", label: "faster release cycle" },
      { value: "0", label: "missed delivery windows during migration" },
      { value: "−42%", label: "infrastructure cost" },
    ],
    tags: [
      { label: "Platform modernisation", href: "/services/platform-modernisation" },
    ],
    challenge: [
      "Kade’s dispatch platform ran on a codebase nobody wanted to touch. Releases happened once a month, on a Saturday, with the whole team on a call waiting for something to break.",
      "Every new customer request became another workaround inside the same monolith. Dispatchers kept their own spreadsheets on the side because the system could not be trusted on a busy morning.",
    ],
    approach: [
      {
        title: "Map the seams",
        body: "Two weeks reading code and shadowing dispatchers to find the three modules that changed most and hurt most: dispatching, route planning, and customer updates.",
      },
      {
        title: "Strangle, don’t rewrite",
        body: "We put a thin façade in front of the monolith and moved dispatching first, behind feature flags, one route at a time.",
      },
      {
        title: "Ship every week",
        body: "Automated tests and a Friday release cadence replaced the monthly big-bang. The old system stayed live until the new one had earned trust.",
      },
    ],
    quote: {
      text: "They didn’t ask us to stop the business while they fixed it. Dispatchers barely noticed the change — until they realised releases were happening every day.",
      author: "Sanne de Boer",
      role: "COO, Kade Logistics",
    },
  },
  {
    slug: "noordwijk-zorg",
    client: "Noordwijk Zorg",
    sector: "Home care",
    year: "2025",
    services: ["Product engineering"],
    title: "A rostering app their nurses actually open.",
    summary:
      "Nine weeks from first workshop to a scheduling tool used by 240 nurses every day — designed with the people who work the late shifts.",
    headline: { value: "9 weeks", label: "from kick-off to first release" },
    results: [
      { value: "−38%", label: "time spent on rosters each week" },
      { value: "240", label: "nurses onboarded in month one" },
      { value: "4.8/5", label: "average in-app rating" },
    ],
    tags: [{ label: "Product engineering", href: "/services/product-engineering" }],
    challenge: [
      "Noordwijk Zorg planned the routes and shifts of 240 district nurses in spreadsheets. Every sick call meant a chain of phone calls, and the planners spent most of Friday rebuilding next week’s roster by hand.",
      "Two earlier attempts at a rostering tool had been abandoned: one too rigid for real life, one too complicated for a phone on a bike.",
    ],
    approach: [
      {
        title: "Start on the bike",
        body: "Our designer and engineer spent the first week riding along with nurses and sitting beside the planners. The first prototype was a paper sketch tested the same week.",
      },
      {
        title: "Ship the Friday problem first",
        body: "Instead of a full workforce suite we built one thing brilliantly: a roster that updates itself when someone calls in sick. It went live in week seven.",
      },
      {
        title: "Train the trainers",
        body: "Twelve nurses became in-house champions. They onboarded their colleagues team by team, and the old spreadsheets were retired without a mandate.",
      },
    ],
    quote: {
      text: "The planners got their Fridays back. But the thing people mention at coffee is simpler: it works on a phone, in the rain, in a hurry.",
      author: "Marieke van Dijk",
      role: "Director of Care, Noordwijk Zorg",
    },
  },
  {
    slug: "delta-energie",
    client: "Delta Energie",
    sector: "Energy",
    year: "2024",
    services: ["Cloud and reliability"],
    title: "A grid platform that holds through winter peak.",
    summary:
      "We rebuilt monitoring and on-call practice for a grid operator’s forecasting platform before the busiest week of the year.",
    headline: { value: "99.98%", label: "uptime through winter peak" },
    results: [
      { value: "4 min", label: "median time to detect an incident, down from 40" },
      { value: "−60%", label: "false alerts" },
      { value: "11", label: "runbooks rehearsed with the on-call team" },
    ],
    tags: [{ label: "Cloud and reliability", href: "/services/cloud-reliability" }],
    challenge: [
      "Delta Energie forecasts demand on the regional grid. Every winter the platform hits its busiest week, and for three years in a row it had faltered right when the control room needed it most.",
      "The on-call rota was exhausted: a pager that rang fifteen times a night for reasons nobody could act on, and real outages found by customers rather than by the team.",
    ],
    approach: [
      {
        title: "Quiet the pager first",
        body: "We deleted or retuned two thirds of the alerts in the first week, until every remaining page had a clear action attached to it.",
      },
      {
        title: "Watch the journeys",
        body: "Dashboards were rebuilt around the five things the control room actually depends on: forecast freshness, dispatch latency, API health, queue depth, and data ingest.",
      },
      {
        title: "Rehearse in October",
        body: "We ran eleven incident drills with the real on-call rota before the winter — then fixed the gaps each drill exposed, from runbooks to failover scripts.",
      },
    ],
    quote: {
      text: "By December the pager had gone quiet. Not because nothing happened, but because when something did, we already knew what to do.",
      author: "Joost Hendriks",
      role: "Head of Platform, Delta Energie",
    },
  },
  {
    slug: "lumen-retail",
    client: "Lumen Retail",
    sector: "Specialty retail",
    year: "2024",
    services: ["Product engineering", "Cloud and reliability"],
    title: "A checkout that stopped losing baskets.",
    summary:
      "An eight-week rebuild of checkout and payments for a retailer with three million orders a year — measured in conversion, not clicks.",
    headline: { value: "+18%", label: "checkout conversion" },
    results: [
      { value: "+18%", label: "checkout conversion" },
      { value: "1.1 s", label: "median checkout load, down from 4.2 s" },
      { value: "+9 pts", label: "mobile completion rate" },
    ],
    tags: [
      { label: "Product engineering", href: "/services/product-engineering" },
      { label: "Cloud and reliability", href: "/services/cloud-reliability" },
    ],
    challenge: [
      "Lumen’s checkout had grown one campaign at a time: eleven steps, four third-party scripts, and a payment page that loaded in over four seconds on a phone. Nearly two thirds of baskets were abandoned.",
      "The team knew what was wrong but could not touch checkout during trading hours — and trading hours, for an online retailer, are all the hours.",
    ],
    approach: [
      {
        title: "Find the leaks",
        body: "We instrumented every step, then watched ten real customers check out. Within a week the leaks were obvious: address lookup, guest login, and the payment redirect.",
      },
      {
        title: "Build behind the curtain",
        body: "A new three-step checkout was built beside the old one and tested with real traffic in slices, starting with one category and one payment method.",
      },
      {
        title: "Make it boring to run",
        body: "We moved the payment flow behind a small set of well-monitored services, cut third-party scripts from four to one, and wrote the runbook for peak days.",
      },
    ],
    quote: {
      text: "The number that matters is simple: fewer people give up. The second thing we noticed was how little drama there was the weekend we switched over.",
      author: "Eva Mulder",
      role: "Digital Director, Lumen Retail",
    },
  },
];

export function getWork(slug) {
  return caseStudies.find((item) => item.slug === slug);
}

export function getWorkByService(serviceTitle) {
  return caseStudies.filter((item) => item.services.includes(serviceTitle));
}
