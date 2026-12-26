import Link from "next/link";
import PageHero from "../../components/PageHero";
import ContactBand from "../../components/ContactBand";

export const metadata = {
  title: "About",
  description:
    "Vertex is a team of eleven senior product people in Rotterdam. We modernise the software your business runs on and leave your teams stronger than we found them.",
};

const stats = [
  { value: "2019", label: "Founded in Rotterdam" },
  { value: "11", label: "Senior people, no juniors on your project" },
  { value: "38", label: "Products shipped and handed over" },
  { value: "82%", label: "Clients who come back for a second project" },
];

const principles = [
  {
    title: "Senior people do the work.",
    body: "The people on your first call write the code and sit with your team. Nobody hands your project to a delivery layer.",
  },
  {
    title: "Ship weekly, talk plainly.",
    body: "Working software every week beats a status deck every month. Our updates are short and honest: shipped, next, blocked.",
  },
  {
    title: "Leave the team stronger.",
    body: "Every engagement ends with your people owning the result, the docs, and the habits. We measure ourselves by what keeps working after we leave.",
  },
  {
    title: "Small on purpose.",
    body: "We stay small so you work directly with the people doing the work. When a project needs more hands, we bring in people we trust and stay accountable.",
  },
];

const team = [
  {
    initials: "MJ",
    name: "Mara Jansen",
    role: "Founder & product lead",
    tone: "cobalt",
    bio: "Ten years leading products in logistics and healthcare before starting Vertex. Still runs every discovery sprint.",
  },
  {
    initials: "TV",
    name: "Tobias Vermeer",
    role: "Principal engineer",
    tone: "orange",
    bio: "Turns gnarly legacy platforms into systems teams enjoy working on, and writes the architecture notes nobody else will.",
  },
  {
    initials: "PN",
    name: "Priya Nair",
    role: "Platform & reliability",
    tone: "ink",
    bio: "Keeps clouds calm and on-call rotas humane. She believes every incident has a runbook hiding inside it.",
  },
  {
    initials: "DB",
    name: "Daan Bakker",
    role: "Design lead",
    tone: "paper",
    bio: "Designs unglamorous tools people actually use on their feet: mostly on phones, often in the rain.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Vertex"
        title={
          <>
            Small on purpose.
            <br />
            Senior by default.
          </>
        }
        lede="Vertex is eleven senior product people in Rotterdam. We help established companies modernise the software their business runs on, and leave their teams stronger than we found them."
      />

      <section className="section section--ink section--tight" aria-label="Vertex in numbers">
        <div className="wrap">
          <div className="stats">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <p className="stat__value">{stat.value}</p>
                <p className="stat__label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <div className="split">
            <div className="split__aside">
              <p className="band-kicker band-kicker--ink">Our story</p>
              <h2 className="split__title">Started at a turning point of our own.</h2>
            </div>
            <div className="case-prose">
              <p>
                After a decade inside large product teams, we kept seeing the
                same pattern: the companies with the most to gain from good
                software were stuck with the software they already had.
                Rewrites stalled. Roadmaps waited for “the migration”.
              </p>
              <p>
                So in 2019 we started Vertex on a different bet: a small team
                of senior people can change a product’s direction faster by
                moving one slice at a time, in production, alongside the people
                who run it.
              </p>
              <p>
                Seven years later that is still the whole idea. We take on a
                handful of clients at a time, we stay hands-on, and we measure
                ourselves by what keeps working after we leave.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cobalt">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="band-kicker">How we work</p>
              <h2 className="section__title">
                Four things we won’t compromise on.
              </h2>
            </div>
            <p className="section__intro">
              They decide who we hire, how we plan a week, and what a finished
              project looks like.
            </p>
          </div>

          <div className="rows">
            {principles.map((principle, index) => (
              <div className="row" key={principle.title}>
                <span className="row__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="row__title">{principle.title}</h3>
                  <p className="row__text">{principle.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <div className="section__head">
            <div>
              <p className="band-kicker band-kicker--ink">The team</p>
              <h2 className="section__title">
                The people you’ll actually work with.
              </h2>
            </div>
            <p className="section__intro">
              Whoever is on your kick-off call is in your repository the
              following Monday. We keep the team small so that stays true.
            </p>
          </div>

          <ul className="team">
            {team.map((member) => (
              <li className="member" key={member.name}>
                <span
                  className={`member__badge member__badge--${member.tone}`}
                  aria-hidden="true"
                >
                  {member.initials}
                </span>
                <h3 className="member__name">{member.name}</h3>
                <p className="member__role">{member.role}</p>
                <p className="member__bio">{member.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--paper section--tight">
        <div className="wrap">
          <p className="next-up next-up--first">
            <span>Want to see it in practice?</span>
            <Link href="/work">
              See the work <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <ContactBand
        title="Like the sound of how we work?"
        copy="The first step is a 30-minute call. Tell us what’s stuck and we’ll tell you where we’d start."
      />
    </>
  );
}
