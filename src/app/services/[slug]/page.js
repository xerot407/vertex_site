import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "../../../components/PageHero";
import ServiceFigure from "../../../components/ServiceFigure";
import BookCallButton from "../../../components/BookCallButton";
import Faq from "../../../components/Faq";
import ContactBand from "../../../components/ContactBand";
import { services, getService } from "../../../lib/services";
import { getWork } from "../../../lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.summary };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((item) => item.slug === service.slug);
  const next = services[(index + 1) % services.length];
  const related = service.relatedWork
    .map((workSlug) => getWork(workSlug))
    .filter(Boolean);

  return (
    <>
      <PageHero
        kicker={`Service ${String(index + 1).padStart(2, "0")} of 03`}
        title={service.title}
        lede={service.summary}
      >
        <div className="page-hero__actions">
          <BookCallButton className="btn btn--ink" topic={service.title}>
            Talk about this service
          </BookCallButton>
          <a className="link-underline" href="#deliverables">
            What you get
          </a>
        </div>
      </PageHero>

      <div className="meta-strip">
        <div className="meta-strip__inner wrap">
          {service.meta.map((item) => (
            <div className="meta-strip__item" key={item.label}>
              <span className="meta-strip__label">{item.label}</span>
              <span className="meta-strip__value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section section--paper" id="deliverables">
        <div className="wrap">
          <div className="split">
            <div className="split__aside">
              <p className="band-kicker band-kicker--ink">What you get</p>
              <h2 className="split__title">Deliverables, not decks.</h2>
              <p className="split__note">
                Every engagement is shaped around your team. These are the
                pieces you can count on.
              </p>
            </div>

            <div className="rows">
              {service.deliverables.map((item, i) => (
                <div className="row" key={item.title}>
                  <span className="row__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="row__title">{item.title}</h3>
                    <p className="row__text">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cobalt">
        <div className="wrap">
          <div className="split">
            <div className="split__aside">
              <p className="band-kicker">How it runs</p>
              <h2 className="split__title">Four moves, no drama.</h2>
              <p className="split__note">
                The shape changes per client; the rhythm doesn’t. You always
                know what happens this week and what comes next.
              </p>
              <ServiceFigure
                kind={service.figure}
                className="split__figure"
              />
            </div>

            <div className="rows">
              {service.phases.map((phase) => (
                <div className="row" key={phase.step}>
                  <span className="row__num" aria-hidden="true">
                    {phase.step}
                  </span>
                  <div>
                    <h3 className="row__title">{phase.title}</h3>
                    <p className="row__text">{phase.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper section--tight">
        <div className="wrap">
          <div className="split">
            <div className="split__aside">
              <p className="band-kicker band-kicker--ink">Related work</p>
              <h2 className="split__title">Seen in the wild.</h2>
            </div>

            <ul className="related">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/work/${item.slug}`} className="related__link">
                    <span className="related__client">{item.client}</span>
                    <span className="related__title">{item.title}</span>
                    <span className="related__metric">
                      {item.headline.value}{" "}
                      <span>{item.headline.label}</span>
                    </span>
                    <span className="related__arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--paper section--tight section--ruled">
        <div className="wrap">
          <div className="split">
            <div className="split__aside">
              <p className="band-kicker band-kicker--ink">Good to know</p>
              <h2 className="split__title">Questions we hear a lot.</h2>
            </div>
            <Faq items={service.faq} label={`${service.title} questions`} />
          </div>

          <p className="next-up">
            <span>Next service</span>
            <Link href={`/services/${next.slug}`}>
              {next.title} <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <ContactBand
        topic={service.title}
        title="Let’s talk about this."
        copy={`Tell us what’s stuck. We’ll reply with honest thoughts and a time to talk — even if the answer is that you don’t need us yet.`}
      />
    </>
  );
}
