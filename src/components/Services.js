import Link from "next/link";
import BookCallButton from "./BookCallButton";
import ServiceFigure from "./ServiceFigure";
import { services } from "../lib/services";

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="wrap">
        <div className="services__head">
          <h2 className="services__title">What we do</h2>
          <div className="services__intro-wrap">
            <p className="services__intro">
              Three ways we help. Most clients start with one and stay for the
              others.
            </p>
            <p className="services__more">
              <Link className="link-on-cobalt" href="/services">
                Compare all services <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>

        <div className="services__list">
          {services.map((service) => (
            <article key={service.slug} className="service">
              <ServiceFigure kind={service.figure} />

              <div>
                <h3 className="service__title">
                  <Link href={`/services/${service.slug}`}>
                    {service.title}
                  </Link>
                </h3>
                <p className="service__desc">{service.home}</p>
                <BookCallButton className="service__cta" topic={service.title}>
                  Talk about this{" "}
                  <span className="service__arrow" aria-hidden="true">
                    →
                  </span>
                </BookCallButton>
              </div>

              <div className="service__includes">
                <p className="service__label">Includes</p>
                <ul className="service__items">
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
  );
}
