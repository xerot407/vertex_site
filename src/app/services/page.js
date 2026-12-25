import Link from "next/link";
import PageHero from "../../components/PageHero";
import ServiceFigure from "../../components/ServiceFigure";
import TurningPointFinder from "../../components/TurningPointFinder";
import ContactBand from "../../components/ContactBand";
import { services } from "../../lib/services";

export const metadata = {
  title: "Services",
  description:
    "Product engineering, platform modernisation, and cloud reliability for established companies. Three ways Vertex helps you turn the corner.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title={
          <>
            Three ways to get unstuck.
          </>
        }
        lede="Most clients arrive with one problem and stay for the next. Start with what hurts most — every engagement is shaped to leave your team stronger than we found it."
      />

      <section className="section section--paper">
        <div className="wrap">
          <div className="svc-index">
            {services.map((service, index) => (
              <article key={service.slug} className="svc-row">
                <ServiceFigure
                  kind={service.figure}
                  className="svc-row__figure"
                />

                <div>
                  <p className="svc-row__num">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="svc-row__title">
                    <Link href={`/services/${service.slug}`}>
                      {service.title}
                    </Link>
                  </h2>
                  <p className="svc-row__desc">{service.summary}</p>
                  <Link
                    className="svc-row__link"
                    href={`/services/${service.slug}`}
                  >
                    Explore {service.title.toLowerCase()}{" "}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <div>
                  <p className="svc-row__label">Includes</p>
                  <ul className="svc-row__list">
                    {service.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TurningPointFinder />
      <ContactBand />
    </>
  );
}
