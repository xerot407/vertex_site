"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import BookCallButton from "./BookCallButton";
import ServiceFigure from "./ServiceFigure";
import { services } from "../lib/services";

export default function Services() {
  const [activeSlug, setActiveSlug] = useState(services[0].slug);
  const tabRefs = useRef([]);
  const active =
    services.find((service) => service.slug === activeSlug) || services[0];

  function onTabKeyDown(event, index) {
    let next = null;
    if (event.key === "ArrowRight") next = (index + 1) % services.length;
    if (event.key === "ArrowLeft")
      next = (index - 1 + services.length) % services.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = services.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActiveSlug(services[next].slug);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="services" className="services">
      <div className="wrap">
        <div className="services__head">
          <h2 className="services__title">What we do.</h2>
          <p className="services__intro">
            Three services, each starting with a short, clearly scoped first
            step.
          </p>
        </div>

        <div
          className="svc-tabs"
          role="tablist"
          aria-label="Vertex services"
        >
          {services.map((service, index) => {
            const selected = service.slug === active.slug;
            return (
              <button
                key={service.slug}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`svc-tab-${service.slug}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="svc-panel"
                tabIndex={selected ? 0 : -1}
                className={`svc-tab${selected ? " is-active" : ""}`}
                onClick={() => setActiveSlug(service.slug)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <ServiceFigure
                  kind={service.figure}
                  className="svc-tab__icon"
                />
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>

        <div
          className="svc-panel"
          id="svc-panel"
          role="tabpanel"
          aria-labelledby={`svc-tab-${active.slug}`}
          key={active.slug}
        >
          <div className="svc-panel__art">
            <ServiceFigure
              kind={active.figure}
              className="svc-panel__figure"
            />
          </div>

          <div className="svc-panel__copy">
            <h3 className="svc-panel__title">{active.title}</h3>
            <p className="svc-panel__lead">{active.home}</p>
            <BookCallButton
              className="btn btn--ink"
              topic={active.title}
            >
              Talk about this
            </BookCallButton>
          </div>

          <div className="svc-panel__side">
            <p className="svc-panel__label">What&rsquo;s included</p>
            <ul className="svc-panel__list">
              {active.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link
              className="link-underline svc-panel__more"
              href={`/services/${active.slug}`}
            >
              Read the full scope
            </Link>
          </div>
        </div>

        <p className="services__more">
          <Link className="link-underline" href="/services">
            Compare all services
          </Link>
        </p>
      </div>
    </section>
  );
}
