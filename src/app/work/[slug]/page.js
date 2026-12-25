import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "../../../components/PageHero";
import ContactBand from "../../../components/ContactBand";
import { caseStudies, getWork } from "../../../lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) return {};
  return {
    title: `${item.client} — ${item.title}`,
    description: item.summary,
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) notFound();

  const index = caseStudies.findIndex((entry) => entry.slug === item.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <PageHero
        kicker={`${item.client} · ${item.sector} · ${item.year}`}
        title={item.title}
        lede={item.summary}
      >
        <ul className="case-tags" aria-label="Services in this project">
          {item.tags.map((tag) => (
            <li key={tag.href}>
              <Link href={tag.href}>{tag.label}</Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <section
        className="section section--ink section--tight"
        aria-label="Results"
      >
        <div className="wrap">
          <div className="case-metrics">
            {item.results.map((result) => (
              <div className="case-metric" key={result.label}>
                <p className="case-metric__value">{result.value}</p>
                <p className="case-metric__label">{result.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <div className="split">
            <div className="split__aside">
              <p className="band-kicker band-kicker--ink">The challenge</p>
              <h2 className="split__title">What was stuck.</h2>
            </div>
            <div className="case-prose">
              {item.challenge.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="split case-approach">
            <div className="split__aside">
              <p className="band-kicker band-kicker--ink">The move</p>
              <h2 className="split__title">What we did.</h2>
            </div>
            <div className="rows">
              {item.approach.map((step, i) => (
                <div className="row" key={step.title}>
                  <span className="row__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="row__title">{step.title}</h3>
                    <p className="row__text">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <figure className="case-quote">
            <blockquote>
              <p>{item.quote.text}</p>
            </blockquote>
            <figcaption>
              <span className="case-quote__author">{item.quote.author}</span>
              <span className="case-quote__role">{item.quote.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--paper section--tight section--ruled">
        <div className="wrap">
          <Link href={`/work/${next.slug}`} className="case-next">
            <div>
              <p className="case-next__label">Next case · {next.client}</p>
              <p className="case-next__title">{next.title}</p>
            </div>
            <span className="case-next__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>

      <ContactBand
        title="Got a version of this problem?"
        copy="Tell us what’s stuck. We’ll reply with honest thoughts and a time to talk — even if the answer is that you don’t need us yet."
      />
    </>
  );
}
